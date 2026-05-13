"use client";
import Link from "next/link";
import { useState } from "react";

const tools = [
  { name: "JSON Formatter", href: "/tools/json-formatter" },
  { name: "Base64", href: "/tools/base64" },
  { name: "URL Encoder", href: "/tools/url-encoder" },
  { name: "JWT Decoder", href: "/tools/jwt-decoder" },
  { name: "Hash Generator", href: "/tools/hash-generator" },
  { name: "UUID Generator", href: "/tools/uuid-generator" },
  { name: "Timestamp", href: "/tools/timestamp" },
  { name: "Color Converter", href: "/tools/color-converter" },
  { name: "Regex Tester", href: "/tools/regex-tester" },
  { name: "Markdown Preview", href: "/tools/markdown-preview" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b" style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: "var(--text-primary)" }}>
            <span className="text-2xl">⚡</span>
            <span className="gradient-text">DevToolBox</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {tools.slice(0, 5).map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="px-3 py-2 rounded-lg text-sm transition-colors"
                style={{ color: "var(--text-secondary)" }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = "var(--text-primary)";
                  e.currentTarget.style.background = "var(--bg-card)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {tool.name}
              </Link>
            ))}
            <div className="relative group">
              <button
                className="px-3 py-2 rounded-lg text-sm transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                More ▾
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all"
                style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
                {tools.slice(5).map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="block px-4 py-2 text-sm transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = "var(--text-primary)";
                      e.currentTarget.style.background = "var(--accent-glow)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/sponsor"
              className="px-3 py-2 rounded-lg text-sm font-medium transition-colors ml-2"
              style={{ color: "var(--accent)", border: "1px solid var(--accent)", borderRadius: "0.5rem" }}
            >
              Sponsor
            </Link>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ color: "var(--text-secondary)" }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t px-4 py-4" style={{ borderColor: "var(--border)" }}>
          <div className="grid grid-cols-2 gap-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="px-3 py-2 rounded-lg text-sm"
                style={{ color: "var(--text-secondary)", background: "var(--bg-card)" }}
                onClick={() => setMenuOpen(false)}
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
