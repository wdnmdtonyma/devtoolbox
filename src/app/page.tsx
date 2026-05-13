import Link from "next/link";
import AdSlot from "@/components/AdSlot";

const tools = [
  {
    name: "JSON Formatter",
    description: "Format, validate, and minify JSON data with syntax highlighting",
    href: "/tools/json-formatter",
    icon: "{ }",
    color: "#f59e0b",
  },
  {
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings and files instantly",
    href: "/tools/base64",
    icon: "B64",
    color: "#3b82f6",
  },
  {
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs and query parameters",
    href: "/tools/url-encoder",
    icon: "%20",
    color: "#22c55e",
  },
  {
    name: "JWT Decoder",
    description: "Decode and inspect JSON Web Tokens without any library",
    href: "/tools/jwt-decoder",
    icon: "JWT",
    color: "#ef4444",
  },
  {
    name: "Hash Generator",
    description: "Generate SHA-1, SHA-256, SHA-512 hashes from any text",
    href: "/tools/hash-generator",
    icon: "#",
    color: "#8b5cf6",
  },
  {
    name: "UUID Generator",
    description: "Generate random UUIDs (v4) in bulk with one click",
    href: "/tools/uuid-generator",
    icon: "ID",
    color: "#06b6d4",
  },
  {
    name: "Timestamp Converter",
    description: "Convert between Unix timestamps and human-readable dates",
    href: "/tools/timestamp",
    icon: "⏱",
    color: "#ec4899",
  },
  {
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL formats",
    href: "/tools/color-converter",
    icon: "🎨",
    color: "#f97316",
  },
  {
    name: "Regex Tester",
    description: "Test regular expressions with real-time matching and highlighting",
    href: "/tools/regex-tester",
    icon: ".*",
    color: "#14b8a6",
  },
  {
    name: "Markdown Preview",
    description: "Write Markdown and preview the rendered HTML in real time",
    href: "/tools/markdown-preview",
    icon: "MD",
    color: "#a855f7",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <section className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          <span className="gradient-text">Developer Tools</span>
          <br />
          <span style={{ color: "var(--text-primary)" }}>That Respect Your Privacy</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          Fast, free, and 100% client-side. Your data never leaves your browser.
          No sign-up required. No tracking. Just tools that work.
        </p>
      </section>

      <AdSlot format="leaderboard" className="mb-10" />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => (
          <Link key={tool.href} href={tool.href} className="card group block">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-sm"
                style={{ background: `${tool.color}20`, color: tool.color }}
              >
                {tool.icon}
              </div>
              <h2 className="font-semibold text-lg" style={{ color: "var(--text-primary)" }}>
                {tool.name}
              </h2>
            </div>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {tool.description}
            </p>
            <div className="mt-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--accent)" }}>
              Open tool →
            </div>
          </Link>
        ))}
      </section>

      <AdSlot format="leaderboard" className="mt-10" />

      <section className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
          Why DevToolBox?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl" style={{ background: "var(--bg-card)" }}>
            <div className="text-2xl mb-2">🔒</div>
            <h3 className="font-semibold mb-1">100% Private</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              All processing happens in your browser. Your data never touches a server.
            </p>
          </div>
          <div className="p-6 rounded-xl" style={{ background: "var(--bg-card)" }}>
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold mb-1">Lightning Fast</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              No loading spinners. No server round-trips. Results appear instantly.
            </p>
          </div>
          <div className="p-6 rounded-xl" style={{ background: "var(--bg-card)" }}>
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-semibold mb-1">No Sign-up</h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              No accounts. No newsletters. No paywalls. Just open and use.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
