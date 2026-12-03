/**
 * A deliberately small, SAFE Markdown subset for milestone descriptions. It parses text into a plain AST and never produces HTML:
 * the renderer (components/markdown/SafeMarkdown.tsx) turns the AST into React elements, so there is no dangerouslySetInnerHTML
 * and nothing the author types can become markup. Raw HTML is simply text. Links are limited to http, https and mailto.
 *
 * Supported: # / ## / ### headings, paragraphs, **bold**, *italic* / _italic_, `code`, fenced code blocks, - / * bullet lists,
 * 1. numbered lists, - [ ] / - [x] task items (display only), > quotes, [text](url).
 */
export type Inline =
  | { t: "text"; v: string }
  | { t: "b"; c: Inline[] }
  | { t: "i"; c: Inline[] }
  | { t: "code"; v: string }
  | { t: "a"; href: string; c: Inline[] };
export type ListItem = { checked: boolean | null; c: Inline[] };
export type Block =
  | { t: "h"; level: 1 | 2 | 3; c: Inline[] }
  | { t: "p"; c: Inline[] }
  | { t: "ul"; items: ListItem[] }
  | { t: "ol"; items: ListItem[] }
  | { t: "code"; v: string }
  | { t: "quote"; c: Inline[] };

const MAX_DEPTH = 4;
const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/** The href when raw is an absolute http(s) / mailto link, otherwise null (javascript:, data:, relative and malformed values are all null). */
export function safeHref(raw: string): string | null {
  const v = raw.trim();
  if (!v || /[\s<>"]/.test(v)) return null;
  try {
    const u = new URL(v);
    return SAFE_PROTOCOLS.has(u.protocol) ? u.toString() : null;
  } catch { return null; }
}

const CODE = /`([^`\n]+)`/y;
const BOLD = /\*\*(?=\S)([^\n]+?)(?<=\S)\*\*/y;
const ITALIC_STAR = /\*(?=[^\s*])([^*\n]+?)(?<=\S)\*/y;
const ITALIC_UNDER = /_(?=[^\s_])([^_\n]+?)(?<=\S)_/y;
const LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/y;

function match(re: RegExp, s: string, i: number): RegExpExecArray | null { re.lastIndex = i; return re.exec(s); }

export function parseInline(s: string, depth = 0): Inline[] {
  const out: Inline[] = [];
  let text = "";
  const flush = () => { if (text) { out.push({ t: "text", v: text }); text = ""; } };
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\" && i + 1 < s.length && /[\\`*_[\]()#>-]/.test(s[i + 1])) { text += s[i + 1]; i += 2; continue; }
    let m: RegExpExecArray | null = null;
    if (ch === "`" && (m = match(CODE, s, i))) { flush(); out.push({ t: "code", v: m[1] }); i += m[0].length; continue; }
    if (depth < MAX_DEPTH) {
      if (ch === "*" && (m = match(BOLD, s, i))) { flush(); out.push({ t: "b", c: parseInline(m[1], depth + 1) }); i += m[0].length; continue; }
      if (ch === "*" && (m = match(ITALIC_STAR, s, i))) { flush(); out.push({ t: "i", c: parseInline(m[1], depth + 1) }); i += m[0].length; continue; }
      if (ch === "_" && (i === 0 || /\W/.test(s[i - 1])) && (m = match(ITALIC_UNDER, s, i))) { flush(); out.push({ t: "i", c: parseInline(m[1], depth + 1) }); i += m[0].length; continue; }
      if (ch === "[" && (m = match(LINK, s, i))) {
        const href = safeHref(m[2]);
        if (href) { flush(); out.push({ t: "a", href, c: parseInline(m[1], depth + 1) }); i += m[0].length; continue; }
      }
    }
    text += ch; i++;
  }
  flush();
  return out;
}

const HEADING = /^(#{1,3})\s+(.+?)\s*#*\s*$/;
const BULLET = /^\s{0,3}[-*+]\s+(.*)$/;
const NUMBERED = /^\s{0,3}\d{1,3}[.)]\s+(.*)$/;
const TASK = /^\[( |x|X)\]\s+(.*)$/;
const QUOTE = /^\s{0,3}>\s?(.*)$/;
const FENCE = /^\s{0,3}```/;

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (FENCE.test(line)) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !FENCE.test(lines[i])) body.push(lines[i++]);
      i++;
      blocks.push({ t: "code", v: body.join("\n") });
      continue;
    }
    const h = HEADING.exec(line);
    if (h) { blocks.push({ t: "h", level: h[1].length as 1 | 2 | 3, c: parseInline(h[2]) }); i++; continue; }
    if (BULLET.test(line) || NUMBERED.test(line)) {
      const ordered = !BULLET.test(line);
      const items: ListItem[] = [];
      while (i < lines.length) {
        const m = (ordered ? NUMBERED : BULLET).exec(lines[i]);
        if (!m) break;
        const task = ordered ? null : TASK.exec(m[1]);
        items.push(task ? { checked: task[1] !== " ", c: parseInline(task[2]) } : { checked: null, c: parseInline(m[1]) });
        i++;
      }
      blocks.push({ t: ordered ? "ol" : "ul", items });
      continue;
    }
    if (QUOTE.test(line)) {
      const parts: string[] = [];
      while (i < lines.length && QUOTE.test(lines[i])) parts.push(QUOTE.exec(lines[i++])![1]);
      blocks.push({ t: "quote", c: parseInline(parts.join(" ")) });
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !FENCE.test(lines[i]) && !HEADING.test(lines[i]) && !BULLET.test(lines[i]) && !NUMBERED.test(lines[i]) && !QUOTE.test(lines[i])) para.push(lines[i++].trim());
    blocks.push({ t: "p", c: parseInline(para.join(" ")) });
  }
  return blocks;
}
