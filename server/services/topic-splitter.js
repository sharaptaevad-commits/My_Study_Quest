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

function syllabusHeading(line) {
  const value = line.trim();
  const week = value.match(/^(?:(?:week|апта|неделя|недели)\s*(\d{1,2})|(\d{1,2})\s*(?:week|апта|неделя))\s*[:.)\-–—]?\s*(.*)$/i);
  if (week) {
    const number = week[1] || week[2];
    return {
      weekLabel: `Week ${number}`,
      title: week[3].trim() || `Week ${number}`,
    };
  }
  const date = value.match(/^(\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[./-]\d{1,2}(?:[./-]\d{2,4})?)\s*[:\-–—]\s*(.+)$/);
  if (date) return { weekLabel: date[1], title: date[2].trim() || date[1] };
  return null;
}

export function splitSyllabusIntoWeeks(text) {
  const lines = text.split('\n');
  const headings = [];
  for (let index = 0; index < lines.length; index += 1) {
    const heading = syllabusHeading(lines[index]);
    if (heading) headings.push({ index, ...heading });
  }
  // A topic is "generated from its title" only when there is no real body text to
  // draw from: the body is very short AND not a full sentence (no ending
  // punctuation). A short but complete sentence is genuine content, not a title.
  const looksTitleOnly = (content) => {
    const words = (content.match(/\S+/g) || []).length;
    return words <= 12 && !/[.!?:]$/.test(content.trim());
  };
  if (!headings.length) {
    return splitIntoTopics(text).map((topic) => ({
      ...topic,
      weekLabel: null,
      generatedFromTitle: looksTitleOnly(topic.sourceText),
    }));
  }

  const introduction = lines.slice(0, headings[0].index).join('\n').trim();
  return headings.map((heading, headingIndex) => {
    const end = headings[headingIndex + 1]?.index ?? lines.length;
    const body = lines.slice(heading.index + 1, end).join('\n').trim();
    const sourceText = headingIndex === 0 && introduction ? `${introduction}\n\n${body}`.trim() : body;
    const content = sourceText || heading.title;
    return {
      title: heading.title,
      sourceText: content,
      weekLabel: heading.weekLabel,
      generatedFromTitle: looksTitleOnly(content),
    };
  });
}
