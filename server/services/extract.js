import JSZip from 'jszip';
import { XMLParser } from 'fast-xml-parser';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

const xmlParser = new XMLParser({ ignoreAttributes: false, removeNSPrefix: true });
const ALLOWED_EXTENSIONS = new Set(['pdf', 'docx', 'pptx', 'txt']);

export function getDocumentType(filename, buffer) {
  const extension = filename.split('.').pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(extension)) {
    throw Object.assign(new Error('Unsupported file type.'), { code: 'UNSUPPORTED_FILE_TYPE', status: 415 });
  }
  if (extension === 'pdf' && buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw Object.assign(new Error('The uploaded file is not a readable PDF.'), { code: 'INVALID_FILE_CONTENT', status: 400 });
  }
  if (['docx', 'pptx'].includes(extension) && buffer.subarray(0, 2).toString('ascii') !== 'PK') {
    throw Object.assign(new Error('The uploaded file is not a valid Office document.'), { code: 'INVALID_FILE_CONTENT', status: 400 });
  }
  return extension;
}

function collectTextNodes(value, output) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectTextNodes(item, output));
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (key === 't' && typeof child === 'string') output.push(child);
    else collectTextNodes(child, output);
  }
}

async function extractPptx(buffer) {
  const archive = await JSZip.loadAsync(buffer);
  const slides = Object.keys(archive.files)
    .map((name) => ({ name, match: name.match(/^ppt\/slides\/slide(\d+)\.xml$/) }))
    .filter((entry) => entry.match)
    .sort((left, right) => Number(left.match[1]) - Number(right.match[1]));
  const paragraphs = [];
  for (const slide of slides) {
    const xml = await archive.file(slide.name).async('string');
    const nodes = [];
    collectTextNodes(xmlParser.parse(xml), nodes);
    if (nodes.length) paragraphs.push(nodes.join(' '));
  }
  return paragraphs.join('\n\n');
}

export async function extractDocumentText(extension, buffer) {
  let text;
  if (extension === 'pdf') {
    const result = await pdfParse(buffer);
    text = result.text;
  } else if (extension === 'docx') {
    const result = await mammoth.extractRawText({ buffer });
    text = result.value;
  } else if (extension === 'pptx') {
    text = await extractPptx(buffer);
  } else {
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    } catch {
      throw Object.assign(new Error('The text file is not valid UTF-8.'), { code: 'INVALID_FILE_CONTENT', status: 400 });
    }
  }

  const normalized = String(text || '').replace(/\u0000/g, '').replace(/\r\n?/g, '\n').trim();
  if (normalized.length < 40) {
    throw Object.assign(
      new Error(extension === 'pdf' ? 'No selectable text was found in the PDF.' : 'The document contains too little readable text.'),
      { code: extension === 'pdf' ? 'PDF_NO_TEXT' : 'DOCUMENT_NO_TEXT', status: 422 },
    );
  }
  return normalized;
}
