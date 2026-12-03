import type { ReactNode } from "react";
import { parseMarkdown, type Block, type Inline } from "@/lib/markdown";
import styles from "./markdown.module.css";

function inline(nodes: Inline[]): ReactNode[] {
  return nodes.map((n, i) => {
    switch (n.t) {
      case "text": return n.v;
      case "b": return <strong key={i}>{inline(n.c)}</strong>;
      case "i": return <em key={i}>{inline(n.c)}</em>;
      case "code": return <code key={i}>{n.v}</code>;
      case "a": return <a key={i} href={n.href} target="_blank" rel="noopener noreferrer nofollow">{inline(n.c)}</a>;
    }
  });
}

function block(b: Block, i: number): ReactNode {
  switch (b.t) {
    case "h": return b.level === 1 ? <h2 key={i}>{inline(b.c)}</h2> : b.level === 2 ? <h3 key={i}>{inline(b.c)}</h3> : <h4 key={i}>{inline(b.c)}</h4>;
    case "p": return <p key={i}>{inline(b.c)}</p>;
    case "quote": return <blockquote key={i}>{inline(b.c)}</blockquote>;
    case "code": return <pre key={i}><code>{b.v}</code></pre>;
    case "ul":
    case "ol": {
      const Tag = b.t;
      return (
        <Tag key={i} className={b.items.some(x => x.checked !== null) ? styles.tasks : undefined}>
          {b.items.map((it, j) => (
            <li key={j}>
              {it.checked !== null ? <input type="checkbox" checked={it.checked} readOnly disabled aria-label={it.checked ? "Hotovo" : "Otvorené"} /> : null}
              <span>{inline(it.c)}</span>
            </li>
          ))}
        </Tag>
      );
    }
  }
}

/**
 * Renders the safe Markdown subset (lib/markdown.ts) as React elements. The text is parsed, never interpreted as HTML, so the output
 * cannot contain a script, an event handler or a javascript: link regardless of what was typed.
 */
export function SafeMarkdown({ source, empty }: { source: string; empty?: ReactNode }) {
  const blocks = parseMarkdown(source);
  if (blocks.length === 0) return empty ? <>{empty}</> : null;
  return <div className={styles.md}>{blocks.map(block)}</div>;
}
