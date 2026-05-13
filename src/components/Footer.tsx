import Link from "next/link";

const toolLinks = [
  { name: "JSON Formatter", href: "/tools/json-formatter" },
  { name: "Base64 Encoder/Decoder", href: "/tools/base64" },
  { name: "URL Encoder/Decoder", href: "/tools/url-encoder" },
  { name: "JWT Decoder", href: "/tools/jwt-decoder" },
  { name: "Hash Generator", href: "/tools/hash-generator" },
  { name: "UUID Generator", href: "/tools/uuid-generator" },
  { name: "Timestamp Converter", href: "/tools/timestamp" },
  { name: "Color Converter", href: "/tools/color-converter" },
  { name: "Regex Tester", href: "/tools/regex-tester" },
  { name: "Markdown Preview", href: "/tools/markdown-preview" },
];

export default function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <span>⚡</span>
              <span className="gradient-text">DevToolBox</span>
            </div>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Free online developer tools. Fast, private, and works entirely in your browser. No data is ever sent to any server.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>Tools</h3>
            <ul className="space-y-2">
              {toolLinks.slice(0, 5).map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} className="text-sm transition-colors hover:underline" style={{ color: "var(--text-secondary)" }}>
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>More Tools</h3>
            <ul className="space-y-2">
              {toolLinks.slice(5).map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} className="text-sm transition-colors hover:underline" style={{ color: "var(--text-secondary)" }}>
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          <p>&copy; {new Date().getFullYear()} DevToolBox. All tools run client-side. Your data never leaves your browser.</p>
        </div>
      </div>
    </footer>
  );
}
