"use client";
import { useState, useMemo } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

function parseMarkdown(md: string): string {
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/`(.+?)`/g, '<code style="background:var(--bg-input);padding:2px 6px;border-radius:4px;font-size:0.85em">$1</code>');
  html = html.replace(/~~(.+?)~~/g, "<del>$1</del>");

  html = html.replace(/^\- (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul style="list-style:disc;padding-left:1.5em;margin:0.5em 0">${m}</ul>`);

  html = html.replace(/^\d+\. (.+)$/gm, "<li>$1</li>");

  html = html.replace(/^---$/gm, '<hr style="border-color:var(--border);margin:1em 0">');

  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent);text-decoration:underline">$1</a>');

  html = html.replace(/^&gt; (.+)$/gm, '<blockquote style="border-left:3px solid var(--accent);padding-left:1em;color:var(--text-secondary);margin:0.5em 0">$1</blockquote>');

  html = html.replace(/\n\n/g, "</p><p>");
  html = `<p>${html}</p>`;
  html = html.replace(/<p><(h[1-3]|ul|ol|hr|blockquote)/g, "<$1");
  html = html.replace(/<\/(h[1-3]|ul|ol|hr|blockquote)><\/p>/g, "</$1>");

  return html;
}

const sampleMd = `# Hello World

This is a **Markdown** preview tool. It supports *italic*, **bold**, ~~strikethrough~~, and \`inline code\`.

## Features

- Real-time preview
- Client-side rendering
- No libraries needed

## Example

> This is a blockquote

---

Check out [DevToolBox](/) for more tools!`;

export default function MarkdownPreview() {
  const [input, setInput] = useState(sampleMd);
  const html = useMemo(() => parseMarkdown(input), [input]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Markdown Preview</h1>
        <p style={{ color: "var(--text-secondary)" }}>Write Markdown and see the rendered preview in real time.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Markdown</label>
            <button onClick={() => setInput("")} className="btn-secondary text-xs">Clear</button>
          </div>
          <textarea
            className="tool-input min-h-[500px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write your Markdown here..."
            spellCheck={false}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Preview</label>
            <CopyButton text={html} />
          </div>
          <div
            className="tool-input min-h-[500px] prose prose-invert max-w-none overflow-auto"
            style={{ lineHeight: 1.7 }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
