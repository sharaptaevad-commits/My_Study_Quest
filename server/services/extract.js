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
  const pages = [];
  slides.forEach((slide, slideIndex) => {
    const nodes = [];
    // Text is read lazily below; keep slide number as the page number.
    pages.push({ number: slideIndex + 1, _xml: slide.name });
  });
  // Resolve text (JSZip is async).
  const resolved = [];
  for (const page of pages) {
    const xml = await archive.file(page._xml).async('string');
    const nodes = [];
    collectTextNodes(xmlParser.parse(xml), nodes);
    const text = nodes.join(' ').trim();
    if (text) resolved.push({ number: page.number, text });
  }
  return resolved;
}

export async function extractPdfPages(buffer, parser = pdfParse) {
  const pages = [];
  await parser(buffer, {
    pagerender: async (pageData) => {
      const content = await pageData.getTextContent({
        normalizeWhitespace: false,
        disableCombineTextItems: false,
      });
      let lastY;
      let text = '';
      for (const item of content.items || []) {
        text += lastY === item.transform[5] || !lastY ? item.str : `\n${item.str}`;
        lastY = item.transform[5];
      }
      pages.push({
        number: Number.isInteger(pageData.pageNumber) ? pageData.pageNumber : pages.length + 1,
        text: text.replace(/\u0000/g, '').trim(),
      });
      return text;
    },
  });
  return pages.filter((page) => page.text);
}

async function extractDocxPages(buffer) {
  const result = await mammoth.extractRawText({ buffer });
  const text = String(result.value || '').replace(/\u0000/g, '');
  return text.trim().length ? [{ number: 1, text: text.trim() }] : [];
}

export async function extractDocumentPages(extension, buffer, options = {}) {
  let pages = [];
  if (extension === 'pdf') {
    pages = await extractPdfPages(buffer, options.pdfParser || pdfParse);
  } else if (extension === 'docx') {
    pages = await extractDocxPages(buffer);
  } else if (extension === 'pptx') {
    pages = await extractPptx(buffer);
  } else {
    try {
      const text = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
      const normalized = text.replace(/\u0000/g, '').replace(/\r\n?/g, '\n').trim();
      pages = normalized.length ? [{ number: 1, text: normalized }] : [];
    } catch {
      throw Object.assign(new Error('The text file is not valid UTF-8.'), { code: 'INVALID_FILE_CONTENT', status: 400 });
    }
  }
  if (!pages.length || pages.reduce((sum, page) => sum + page.text.length, 0) < 40) {
    throw Object.assign(
      new Error(extension === 'pdf' ? 'No selectable text was found in the PDF. It may be scanned.' : 'The document contains too little readable text.'),
      { code: extension === 'pdf' ? 'PDF_NO_TEXT' : 'DOCUMENT_NO_TEXT', status: 422 },
    );
  }
  return pages;
}

export function pagesToText(pages) {
  return pages.map((page) => `--- Page ${page.number} ---\n${page.text}`).join('\n\n');
}

export async function extractDocumentText(extension, buffer) {
  const pages = await extractDocumentPages(extension, buffer);
  return pagesToText(pages);
}
