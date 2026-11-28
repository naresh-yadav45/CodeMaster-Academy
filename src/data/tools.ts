export interface ToolMeta { id: string; name: string; desc: string; keywords: string }
export const tools: ToolMeta[] = [
  { id: 'code-formatter', name: 'Code Formatter', desc: 'Re-indent brace-style code (C, C++, Java, JavaScript, TypeScript) and normalize whitespace.', keywords: 'format indent beautify prettify' },
  { id: 'json-formatter', name: 'JSON Formatter', desc: 'Pretty-print or minify JSON.', keywords: 'json pretty minify format' },
  { id: 'json-validator', name: 'JSON Validator', desc: 'Check JSON and see the exact error position.', keywords: 'json validate syntax error' },
  { id: 'base64', name: 'Base64 Encoder / Decoder', desc: 'Encode and decode UTF-8 text as Base64.', keywords: 'base64 encode decode' },
  { id: 'url', name: 'URL Encoder / Decoder', desc: 'Percent-encode or decode URL components.', keywords: 'url encode decode percent' },
  { id: 'regex', name: 'Regex Tester', desc: 'Test JavaScript regular expressions with live match highlighting.', keywords: 'regex regular expression match test' },
  { id: 'diff', name: 'Text Diff Checker', desc: 'Compare two texts line by line.', keywords: 'diff compare text lines' },
  { id: 'char-counter', name: 'Character Counter', desc: 'Count characters with and without spaces, and lines.', keywords: 'count characters length' },
  { id: 'word-counter', name: 'Word Counter', desc: 'Count words, sentences and estimated reading time.', keywords: 'count words reading time' },
  { id: 'timestamp', name: 'Timestamp Converter', desc: 'Convert Unix timestamps and dates both ways.', keywords: 'unix epoch timestamp date time' },
  { id: 'number-system', name: 'Number System Converter', desc: 'Convert between binary, octal, decimal and hexadecimal.', keywords: 'binary decimal octal hexadecimal base convert' },
  { id: 'color', name: 'Color Converter', desc: 'Convert HEX, RGB and HSL colors.', keywords: 'color hex rgb hsl' },
  { id: 'html-entities', name: 'HTML Entity Converter', desc: 'Escape and unescape HTML special characters.', keywords: 'html entity escape unescape' },
  { id: 'markdown', name: 'Markdown Previewer', desc: 'Write Markdown and see a safe live preview.', keywords: 'markdown preview md' },
];
