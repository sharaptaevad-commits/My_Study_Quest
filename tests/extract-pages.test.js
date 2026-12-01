import assert from 'node:assert/strict';
import test from 'node:test';
import { extractDocumentPages, extractPdfPages } from '../server/services/extract.js';

function pageData(pageNumber, text) {
  return {
    pageNumber,
    getTextContent: async () => ({
      items: text ? [{ str: text, transform: [0, 0, 0, 0, 0, 10] }] : [],
    }),
  };
}

test('PDF extraction preserves text and original page numbers', async () => {
  const parser = async (_buffer, options) => {
    await options.pagerender(pageData(1, 'First PDF page text'));
    await options.pagerender(pageData(2, ''));
    await options.pagerender(pageData(3, 'Third PDF page text'));
    return { text: 'unused' };
  };

  const pages = await extractPdfPages(Buffer.from('pdf'), parser);
  assert.deepEqual(pages, [
    { number: 1, text: 'First PDF page text' },
    { number: 3, text: 'Third PDF page text' },
  ]);
});

test('scanned PDFs with no selectable text get a specific error', async () => {
  const parser = async (_buffer, options) => {
    await options.pagerender(pageData(1, ''));
    return { text: '' };
  };
  await assert.rejects(
    extractDocumentPages('pdf', Buffer.from('pdf'), { pdfParser: parser }),
    (error) => error.code === 'PDF_NO_TEXT',
  );
});
