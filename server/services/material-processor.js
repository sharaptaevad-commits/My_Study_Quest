import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFile as execFileCallback } from 'node:child_process';
import { promisify } from 'node:util';
import { StringDecoder } from 'node:string_decoder';
import { Transform } from 'node:stream';
import yauzl from 'yauzl';
import { db } from '../db.js';
import { embedTexts, insertMaterialChunks } from './material-search.js';

const execFile = promisify(execFileCallback);
const MAX_CHUNK_CHARS = 3600;
const EMBEDDING_BATCH_SIZE = 24;
const MAX_TEXT_BYTES = Number(process.env.MAX_EXTRACTED_TEXT_BYTES || 5 * 1024 ** 3);

function commandPath(environmentKey, fallback) {
  return process.env[environmentKey] || fallback;
}

function runCommand(binary, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(binary, args, { stdio: ['ignore', 'ignore', 'pipe'], ...options });
    let stderr = '';
    child.stderr.on('data', (chunk) => { stderr = (stderr + chunk.toString()).slice(-4000); });
    child.on('error', (error) => reject(Object.assign(new Error(`Қажетті бағдарлама іске қосылмады: ${binary}`), { code: 'PROCESSOR_DEPENDENCY_MISSING', cause: error })));
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(Object.assign(new Error(stderr || `${binary} аяқталмады.`), { code: 'MATERIAL_PROCESSING_FAILED' }));
    });
  });
}

function cleanExtractedText(text) {
  return text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, value) => String.fromCodePoint(Number(value)))
    .replace(/&#x([0-9a-f]+);/gi, (_, value) => String.fromCodePoint(Number.parseInt(value, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function textTransform() {
  const decoder = new StringDecoder('utf8');
  let carry = '';
  return new Transform({
    transform(chunk, _encoding, callback) {
      const combined = carry + decoder.write(chunk);
      const splitAt = Math.max(0, combined.length - 512);
      const boundary = combined.lastIndexOf('>', splitAt);
      if (boundary < 0) {
        carry = combined;
        callback();
        return;
      }
      carry = combined.slice(boundary + 1);
      callback(null, Buffer.from(cleanExtractedText(combined.slice(0, boundary + 1))));
    },
    flush(callback) {
      const remaining = carry + decoder.end();
      if (remaining) this.push(Buffer.from(cleanExtractedText(remaining)));
      callback();
    },
  });
}

async function* zipEntries(zipPath, predicate) {
  const zip = await new Promise((resolve, reject) => {
    yauzl.open(zipPath, { lazyEntries: true, autoClose: false, decodeStrings: true }, (error, archive) => {
      if (error) reject(error);
      else resolve(archive);
    });
  });
  try {
    const queue = [];
    let ended = false;
    let failure = null;
    let wake;
    const notify = () => { if (wake) { const current = wake; wake = null; current(); } };
    zip.on('entry', (entry) => {
      if (!predicate(entry.fileName)) {
        zip.readEntry();
        return;
      }
      zip.openReadStream(entry, (error, stream) => {
        if (error) {
          failure = error;
          ended = true;
          notify();
          return;
        }
        queue.push({ name: entry.fileName, stream });
        stream.once('end', () => zip.readEntry());
        notify();
      });
    });
    zip.on('end', () => { ended = true; notify(); });
    zip.on('error', (error) => { failure = error; ended = true; notify(); });
    zip.readEntry();
    while (!ended || queue.length) {
      if (queue.length) {
        yield queue.shift();
        continue;
      }
      await new Promise((resolve) => { wake = resolve; });
      if (failure) throw failure;
    }
    if (failure) throw failure;
  } finally {
    zip.close();
  }
}

async function storeChunkBatch(file, pending, setStage) {
  if (!pending.length) return;
  setStage('embedding');
  const embeddings = await embedTexts(pending.map((item) => item.content));
  insertMaterialChunks(file, pending, embeddings);
}

async function consumeTextStream(file, readable, sourceRef, counters, setStage) {
  const decoder = new StringDecoder('utf8');
  let pendingText = '';
  let batch = [];
  let extractedBytes = 0;
  const flushChunk = async (text) => {
    setStage('chunking');
    const content = text.replace(/\s+/g, ' ').trim();
    if (!content) return;
    batch.push({ index: counters.chunkIndex++, content, sourceRef: { ...sourceRef, chunk: counters.chunkIndex - 1 } });
    if (batch.length >= EMBEDDING_BATCH_SIZE) {
      await storeChunkBatch(file, batch, setStage);
      batch = [];
    }
  };
  for await (const buffer of readable) {
    extractedBytes += buffer.length;
    if (extractedBytes > MAX_TEXT_BYTES) {
      throw Object.assign(new Error('Файлдан шығарылған мәтін өңдеу шегінен асты.'), { code: 'EXTRACTED_TEXT_TOO_LARGE' });
    }
    pendingText += decoder.write(buffer);
    while (pendingText.length >= MAX_CHUNK_CHARS) {
      const boundary = pendingText.lastIndexOf(' ', MAX_CHUNK_CHARS);
      const length = boundary > MAX_CHUNK_CHARS * 0.6 ? boundary : MAX_CHUNK_CHARS;
      await flushChunk(pendingText.slice(0, length));
      pendingText = pendingText.slice(length);
    }
  }
  pendingText += decoder.end();
  if (pendingText.trim()) await flushChunk(pendingText);
  if (batch.length) await storeChunkBatch(file, batch, setStage);
}

async function consumeZipContent(file, storagePath, expression, counters, setStage, transform = false) {
  for await (const entry of zipEntries(storagePath, (name) => expression.test(name))) {
    const readable = transform ? entry.stream.pipe(textTransform()) : entry.stream;
    await consumeTextStream(file, readable, { entry: entry.name }, counters, setStage);
  }
}

async function extractOffice(file, extension, counters, setStage) {
  if (extension === 'docx') {
    await consumeZipContent(file, file.storage_path, /^(word\/(document|header\d*|footer\d*)\.xml)$/i, counters, setStage, true);
  } else if (extension === 'pptx') {
    await consumeZipContent(file, file.storage_path, /^ppt\/slides\/slide\d+\.xml$/i, counters, setStage, true);
  } else if (extension === 'epub') {
    await consumeZipContent(file, file.storage_path, /^.+\.(xhtml|html|htm)$/i, counters, setStage, true);
  }
}

async function extractPdf(file, counters, setStage) {
  setStage('text_extraction');
  const pdftotext = commandPath('PDFTOTEXT_PATH', 'pdftotext');
  const child = spawn(pdftotext, ['-layout', file.storage_path, '-'], { stdio: ['ignore', 'pipe', 'pipe'] });
  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr = (stderr + chunk.toString()).slice(-4000); });
  try {
    await consumeTextStream(file, child.stdout, { method: 'pdftotext' }, counters, setStage);
    const code = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('close', resolve);
    });
    if (code !== 0) throw new Error(stderr || 'PDF мәтінін оқу мүмкін болмады.');
    const chunks = db.prepare('SELECT COUNT(*) AS count FROM material_chunks WHERE file_id=?').get(file.id).count;
    if (chunks) return;
  } catch (error) {
    if (error.code === 'PROCESSOR_DEPENDENCY_MISSING') throw error;
  }
  await runPdfOcr(file, counters, setStage);
}

async function runPdfOcr(file, counters, setStage) {
  setStage('text_extraction');
  const tempDirectory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mystudyquest-ocr-'));
  try {
    const info = await execFile(commandPath('PDFINFO_PATH', 'pdfinfo'), [file.storage_path], { maxBuffer: 1024 * 1024 });
    const pageCount = Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1]);
    if (!pageCount || pageCount > Number(process.env.MAX_OCR_PAGES || 500)) {
      throw Object.assign(new Error('PDF OCR бет саны өңдеу шегінен асты.'), { code: 'OCR_PAGE_LIMIT' });
    }
    for (let page = 1; page <= pageCount; page += 1) {
      const prefix = path.join(tempDirectory, `page-${page}`);
      await runCommand(commandPath('PDFTOPPM_PATH', 'pdftoppm'), [
        '-f', String(page), '-l', String(page), '-r', '160', '-png', '-singlefile', file.storage_path, prefix,
      ]);
      const imagePath = `${prefix}.png`;
      const child = spawn(commandPath('TESSERACT_PATH', 'tesseract'), [imagePath, 'stdout', '-l', process.env.TESSERACT_LANG || 'kaz+eng'], { stdio: ['ignore', 'pipe', 'pipe'] });
      await consumeTextStream(file, child.stdout, { page, method: 'tesseract' }, counters, setStage);
      const code = await new Promise((resolve, reject) => {
        child.once('error', reject);
        child.once('close', resolve);
      });
      if (code !== 0) throw Object.assign(new Error('Сканерленген PDF үшін Tesseract OCR қолжетімсіз.'), { code: 'OCR_DEPENDENCY_MISSING' });
      await fsp.unlink(imagePath).catch(() => {});
    }
  } finally {
    await fsp.rm(tempDirectory, { recursive: true, force: true });
  }
}

async function transcribeAudio(file, counters, setStage) {
  setStage('text_extraction');
  const temporaryDirectory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mystudyquest-audio-'));
  try {
    await runCommand(commandPath('FFMPEG_PATH', 'ffmpeg'), [
      '-i', file.storage_path, '-vn', '-ac', '1', '-ar', '16000', '-f', 'segment',
      '-segment_time', '600', '-reset_timestamps', '1', '-c:a', 'libmp3lame', '-b:a', '64k',
      path.join(temporaryDirectory, '%04d.mp3'),
    ]);
    const audioFiles = (await fsp.readdir(temporaryDirectory)).filter((name) => name.endsWith('.mp3')).sort();
    if (!audioFiles.length) throw Object.assign(new Error('Аудио жол табылмады.'), { code: 'AUDIO_TRACK_NOT_FOUND' });
    const apiKey = process.env.LLM_API_KEY;
    if (!apiKey) throw Object.assign(new Error('Транскрипция үшін LLM_API_KEY орнатылмаған.'), { code: 'LLM_NOT_CONFIGURED' });
    for (let index = 0; index < audioFiles.length; index += 1) {
      const audioPath = path.join(temporaryDirectory, audioFiles[index]);
      const audio = await fsp.readFile(audioPath);
      const form = new FormData();
      form.append('model', process.env.WHISPER_MODEL || 'whisper-1');
      form.append('response_format', 'text');
      form.append('file', new Blob([audio], { type: 'audio/mpeg' }), audioFiles[index]);
      setStage('llm');
      const response = await fetch(`${(process.env.LLM_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')}/audio/transcriptions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: form,
      });
      if (!response.ok) throw Object.assign(new Error(`Аудионы мәтінге айналдыру қатесі (${response.status}).`), { code: 'TRANSCRIPTION_FAILED' });
      const transcript = await response.text();
      await consumeTextStream(file, [Buffer.from(transcript)], { segment: index + 1, method: 'whisper' }, counters, setStage);
      await fsp.unlink(audioPath).catch(() => {});
    }
  } finally {
    await fsp.rm(temporaryDirectory, { recursive: true, force: true });
  }
}

async function extractImageText(file, counters, setStage) {
  setStage('text_extraction');
  const child = spawn(commandPath('TESSERACT_PATH', 'tesseract'), [
    file.storage_path, 'stdout', '-l', process.env.TESSERACT_LANG || 'kaz+eng',
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr = (stderr + chunk.toString()).slice(-4000); });
  try {
    await consumeTextStream(file, child.stdout, { method: 'tesseract' }, counters, setStage);
    const code = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('close', resolve);
    });
    if (code !== 0) throw Object.assign(new Error(stderr || 'Суреттен мәтін оқылмады.'), { code: 'OCR_DEPENDENCY_MISSING' });
  } catch (error) {
    if (error.code === 'PROCESSOR_DEPENDENCY_MISSING') throw error;
    throw Object.assign(new Error('Суретті OCR арқылы өңдеу мүмкін болмады. Tesseract орнатылғанын тексеріңіз.'), {
      code: 'OCR_DEPENDENCY_MISSING',
    });
  }
}

export async function processMaterial(file, onStage = () => {}) {
  const extension = file.type;
  const counters = { chunkIndex: 0 };
  const setStage = (stage) => onStage(stage);
  setStage('text_extraction');
  db.prepare('DELETE FROM material_chunks WHERE file_id = ?').run(file.id);
  if (['pdf'].includes(extension)) {
    await extractPdf(file, counters, setStage);
  } else if (['docx', 'pptx', 'epub'].includes(extension)) {
    setStage('text_extraction');
    await extractOffice(file, extension, counters, setStage);
  } else if (['mp3', 'mp4'].includes(extension)) {
    await transcribeAudio(file, counters, setStage);
  } else if (['jpg', 'png'].includes(extension)) {
    await extractImageText(file, counters, setStage);
  } else {
    setStage('text_extraction');
    await consumeTextStream(file, fs.createReadStream(file.storage_path), { file: file.name }, counters, setStage);
  }
  const count = db.prepare('SELECT COUNT(*) AS count FROM material_chunks WHERE file_id = ?').get(file.id).count;
  if (!count) {
    setStage('validation');
    throw Object.assign(new Error('Файлдан оқылатын мәтін табылмады.'), { code: 'MATERIAL_NO_TEXT' });
  }
}
