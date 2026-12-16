import { Fragment } from "react";
import type { ReactNode } from "react";

export const SAFE_MARKDOWN_LRU_CAP = 60;

export type MarkdownInlineNode =
  | { readonly kind: "text"; readonly value: string }
  | { readonly kind: "strong"; readonly value: string }
  | { readonly kind: "em"; readonly value: string }
  | { readonly kind: "code"; readonly value: string }
  | { readonly kind: "link"; readonly label: string; readonly href: string };

export type MarkdownBlockNode =
  | {
      readonly kind: "heading";
      readonly level: 1 | 2 | 3;
      readonly inlines: readonly MarkdownInlineNode[];
    }
  | { readonly kind: "paragraph"; readonly lines: readonly (readonly MarkdownInlineNode[])[] }
  | { readonly kind: "blockquote"; readonly lines: readonly (readonly MarkdownInlineNode[])[] }
  | {
      readonly kind: "list";
      readonly ordered: boolean;
      readonly items: readonly (readonly MarkdownInlineNode[])[];
    }
  | { readonly kind: "code_block"; readonly lang: string; readonly code: string };

/**
 * External URL validator per GEMINI.md §4.3:
 * Strictly single-argument `new URL(raw)` (never pass second `base` arg),
 * allowing only `http:` and `https:`.
 */
export function isSafeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseInlineMarkdown(line: string): readonly MarkdownInlineNode[] {
  const nodes: MarkdownInlineNode[] = [];
  let cursor = 0;

  const pushText = (chunk: string) => {
    if (!chunk) return;
    const prev = nodes[nodes.length - 1];
    if (prev && prev.kind === "text") {
      nodes[nodes.length - 1] = { kind: "text", value: prev.value + chunk };
    } else {
      nodes.push({ kind: "text", value: chunk });
    }
  };

  while (cursor < line.length) {
    const ch = line.charAt(cursor);

    // Inline code: `...`
    if (ch === "`") {
      const end = line.indexOf("`", cursor + 1);
      if (end > cursor + 1) {
        nodes.push({ kind: "code", value: line.slice(cursor + 1, end) });
        cursor = end + 1;
        continue;
      }
    }

    // Bold: **...**
    if (ch === "*" && line.charAt(cursor + 1) === "*") {
      const end = line.indexOf("**", cursor + 2);
      if (end > cursor + 2) {
        nodes.push({ kind: "strong", value: line.slice(cursor + 2, end) });
        cursor = end + 2;
        continue;
      }
    }

    // Italic: *...*
    if (ch === "*") {
      const end = line.indexOf("*", cursor + 1);
      if (end > cursor + 1) {
        nodes.push({ kind: "em", value: line.slice(cursor + 1, end) });
        cursor = end + 1;
        continue;
      }
    }

    // Link: [label](url)
    if (ch === "[") {
      const closeBracket = line.indexOf("]", cursor + 1);
      if (closeBracket > cursor + 1 && line.charAt(closeBracket + 1) === "(") {
        const closeParen = line.indexOf(")", closeBracket + 2);
        if (closeParen > closeBracket + 2) {
          const label = line.slice(cursor + 1, closeBracket);
          const rawUrl = line.slice(closeBracket + 2, closeParen);
          const safeHref = isSafeExternalUrl(rawUrl);
          if (safeHref) {
            nodes.push({ kind: "link", label, href: safeHref });
          } else {
            pushText(label);
          }
          cursor = closeParen + 1;
          continue;
        }
      }
    }

    pushText(ch);
    cursor++;
  }

  return nodes;
}

export function parseSafeMarkdown(source: string): readonly MarkdownBlockNode[] {
  const normalized = source.replace(/\r\n?/g, "\n");
  const rawLines = normalized.split("\n");
  const blocks: MarkdownBlockNode[] = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i] ?? "";
    const trimmed = line.trim();

    if (trimmed.length === 0) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim().slice(0, 24);
      const codeLines: string[] = [];
      i++;
      while (i < rawLines.length) {
        const inner = rawLines[i] ?? "";
        if (inner.trim().startsWith("```")) {
          i++;
          break;
        }
        codeLines.push(inner);
        i++;
      }
      blocks.push({ kind: "code_block", lang, code: codeLines.join("\n") });
      continue;
    }

    // Heading (#, ##, ###)
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const hashes = headingMatch[1]?.length ?? 1;
      const level: 1 | 2 | 3 = hashes === 1 ? 1 : hashes === 2 ? 2 : 3;
      blocks.push({
        kind: "heading",
        level,
        inlines: parseInlineMarkdown(headingMatch[2] ?? ""),
      });
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: (readonly MarkdownInlineNode[])[] = [];
      while (i < rawLines.length) {
        const cur = (rawLines[i] ?? "").trim();
        if (!cur.startsWith(">")) break;
        quoteLines.push(parseInlineMarkdown(cur.replace(/^>\s?/, "")));
        i++;
      }
      blocks.push({ kind: "blockquote", lines: quoteLines });
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: (readonly MarkdownInlineNode[])[] = [];
      while (i < rawLines.length) {
        const cur = (rawLines[i] ?? "").trim();
        if (!/^[-*+]\s+/.test(cur)) break;
        items.push(parseInlineMarkdown(cur.replace(/^[-*+]\s+/, "")));
        i++;
      }
      blocks.push({ kind: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: (readonly MarkdownInlineNode[])[] = [];
      while (i < rawLines.length) {
        const cur = (rawLines[i] ?? "").trim();
        if (!/^\d+\.\s+/.test(cur)) break;
        items.push(parseInlineMarkdown(cur.replace(/^\d+\.\s+/, "")));
        i++;
      }
      blocks.push({ kind: "list", ordered: true, items });
      continue;
    }

    // Paragraph (consecutive non-empty plain lines)
    const paraLines: (readonly MarkdownInlineNode[])[] = [];
    while (i < rawLines.length) {
      const cur = rawLines[i] ?? "";
      const curTrim = cur.trim();
      if (
        curTrim.length === 0 ||
        curTrim.startsWith("```") ||
        curTrim.startsWith(">") ||
        /^(#{1,3})\s+/.test(curTrim) ||
        /^[-*+]\s+/.test(curTrim) ||
        /^\d+\.\s+/.test(curTrim)
      ) {
        break;
      }
      paraLines.push(parseInlineMarkdown(cur));
      i++;
    }
    blocks.push({ kind: "paragraph", lines: paraLines });
  }

  return blocks;
}

export interface SafeMarkdownCache {
  parse(source: string): readonly MarkdownBlockNode[];
  size(): number;
  clear(): void;
}

/**
 * Bounded LRU cache (default cap 60 per GEMINI.md §1) for parsed Markdown ASTs.
 */
export function createSafeMarkdownCache(
  maxEntries: number = SAFE_MARKDOWN_LRU_CAP,
): SafeMarkdownCache {
  const cap = Math.max(1, maxEntries);
  const store = new Map<string, readonly MarkdownBlockNode[]>();

  return {
    parse(source: string): readonly MarkdownBlockNode[] {
      const hit = store.get(source);
      if (hit) {
        // Refresh recency
        store.delete(source);
        store.set(source, hit);
        return hit;
      }
      const parsed = parseSafeMarkdown(source);
      store.set(source, parsed);
      if (store.size > cap) {
        const oldestKey = store.keys().next().value;
        if (oldestKey !== undefined) {
          store.delete(oldestKey);
        }
      }
      return parsed;
    },
    size(): number {
      return store.size;
    },
    clear(): void {
      store.clear();
    },
  };
}

function renderInlines(inlines: readonly MarkdownInlineNode[], keyPrefix: string): ReactNode {
  return inlines.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.kind) {
      case "text":
        return <Fragment key={key}>{node.value}</Fragment>;
      case "strong":
        return <strong key={key}>{node.value}</strong>;
      case "em":
        return <em key={key}>{node.value}</em>;
      case "code":
        return (
          <code key={key} className="mvu-md-code">
            {node.value}
          </code>
        );
      case "link":
        return (
          <a
            key={key}
            className="mvu-md-link"
            href={node.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {node.label}
          </a>
        );
    }
  });
}

export interface SafeMarkdownProps {
  readonly text: string;
  readonly cache?: SafeMarkdownCache;
}

export function SafeMarkdown(props: SafeMarkdownProps) {
  const blocks = props.cache ? props.cache.parse(props.text) : parseSafeMarkdown(props.text);

  return (
    <div className="mvu-md">
      {blocks.map((block, bIdx) => {
        const key = `b-${bIdx}`;
        switch (block.kind) {
          case "heading":
            if (block.level === 1) {
              return (
                <h3 key={key} className="mvu-md-h1">
                  {renderInlines(block.inlines, key)}
                </h3>
              );
            }
            if (block.level === 2) {
              return (
                <h4 key={key} className="mvu-md-h2">
                  {renderInlines(block.inlines, key)}
                </h4>
              );
            }
            return (
              <h5 key={key} className="mvu-md-h3">
                {renderInlines(block.inlines, key)}
              </h5>
            );
          case "code_block":
            return (
              <pre key={key} className="mvu-md-pre">
                <code>{block.code}</code>
              </pre>
            );
          case "blockquote":
            return (
              <blockquote key={key} className="mvu-md-quote">
                {block.lines.map((ln, lIdx) => (
                  <p key={`${key}-q-${lIdx}`} className="mvu-md-p">
                    {renderInlines(ln, `${key}-q-${lIdx}`)}
                  </p>
                ))}
              </blockquote>
            );
          case "list":
            if (block.ordered) {
              return (
                <ol key={key} className="mvu-md-list">
                  {block.items.map((item, iIdx) => (
                    <li key={`${key}-li-${iIdx}`}>{renderInlines(item, `${key}-li-${iIdx}`)}</li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={key} className="mvu-md-list">
                {block.items.map((item, iIdx) => (
                  <li key={`${key}-li-${iIdx}`}>{renderInlines(item, `${key}-li-${iIdx}`)}</li>
                ))}
              </ul>
            );
          case "paragraph":
            return (
              <p key={key} className="mvu-md-p">
                {block.lines.map((ln, lIdx) => (
                  <Fragment key={`${key}-l-${lIdx}`}>
                    {lIdx > 0 ? <br /> : null}
                    {renderInlines(ln, `${key}-l-${lIdx}`)}
                  </Fragment>
                ))}
              </p>
            );
        }
      })}
    </div>
  );
}
