const MAX_TOPIC_TOKENS = 1500;
const OVERLAP_TOKENS = 120;
const CHARACTERS_PER_TOKEN = 4;

function approximateTokens(text) {
  return Math.ceil(text.length / CHARACTERS_PER_TOKEN);
}

function chunkText(text) {
  const maxCharacters = MAX_TOPIC_TOKENS * CHARACTERS_PER_TOKEN;
  const overlapCharacters = OVERLAP_TOKENS * CHARACTERS_PER_TOKEN;
  const paragraphs = text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  const topics = [];
  let current = '';

  for (const paragraph of paragraphs) {
    if (approximateTokens(paragraph) > MAX_TOPIC_TOKENS) {
      if (current) topics.push(current);
      current = '';
      for (let offset = 0; offset < paragraph.length; offset += maxCharacters - overlapCharacters) {
        const chunk = paragraph.slice(offset, offset + maxCharacters).trim();
        if (chunk) topics.push(chunk);
        if (offset + maxCharacters >= paragraph.length) break;
      }
      continue;
    }

    if (current && current.length + paragraph.length + 2 > maxCharacters) {
      topics.push(current);
      const overlap = current.slice(-overlapCharacters);
      current = `${overlap}\n\n${paragraph}`.trim();
    } else {
      current = current ? `${current}\n\n${paragraph}` : paragraph;
    }
  }
  if (current) topics.push(current);
  return topics;
}

export function splitIntoTopics(text) {
  const lines = text.split('\n');
  const headings = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    const isHeading = /^#{1,6}\s+\S/.test(line)
      || /^(?:\d+(?:\.\d+)*[.)]?\s+)[A-ZА-ЯӘІҢҒҮҰҚӨҺ][^\n]{2,100}$/.test(line)
      || (line.length >= 4 && line.length <= 90 && line === line.toLocaleUpperCase() && /[A-ZА-ЯӘІҢҒҮҰҚӨҺ]/.test(line));
    if (isHeading) headings.push({ index, title: line.replace(/^#{1,6}\s+/, '').trim() });
  }

  if (headings.length >= 2) {
    const introduction = lines.slice(0, headings[0].index).join('\n').trim();
    const sections = headings.map((heading, headingIndex) => {
      const end = headings[headingIndex + 1]?.index ?? lines.length;
      const body = lines.slice(heading.index + 1, end).join('\n').trim();
      const sourceText = headingIndex === 0 && introduction ? `${introduction}\n\n${body}`.trim() : body;
      return sourceText ? { title: heading.title, sourceText } : null;
    }).filter(Boolean);
    if (sections.length >= 2) return sections;
  }

  return chunkText(text).map((sourceText, index) => ({
    title: `Topic ${index + 1}`,
    sourceText,
  }));
}
