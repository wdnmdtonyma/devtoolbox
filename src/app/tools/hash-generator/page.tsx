"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

async function computeHash(algorithm: string, text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

const algorithms = [
  { name: "SHA-1", value: "SHA-1" },
  { name: "SHA-256", value: "SHA-256" },
  { name: "SHA-384", value: "SHA-384" },
  { name: "SHA-512", value: "SHA-512" },
];

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [uppercase, setUppercase] = useState(false);

  const generate = async () => {
    const results: Record<string, string> = {};
    for (const algo of algorithms) {
      results[algo.value] = await computeHash(algo.value, input);
    }
    setHashes(results);
  };

  const formatHash = (hash: string) => uppercase ? hash.toUpperCase() : hash;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Hash Generator</h1>
        <p style={{ color: "var(--text-secondary)" }}>Generate cryptographic hashes using the Web Crypto API. Runs entirely in your browser.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div>
        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>Input Text</label>
        <textarea
          className="tool-input min-h-[150px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          spellCheck={false}
        />
      </div>

      <div className="flex items-center gap-4 mt-4">
        <button onClick={generate} className="btn-primary">Generate Hashes</button>
        <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--text-secondary)" }}>
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Uppercase
        </label>
      </div>

      {Object.keys(hashes).length > 0 && (
        <div className="mt-6 space-y-4">
          {algorithms.map((algo) => (
            <div key={algo.value} className="card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold" style={{ color: "var(--accent)" }}>{algo.name}</span>
                <CopyButton text={formatHash(hashes[algo.value] || "")} />
              </div>
              <code className="text-sm break-all" style={{ color: "var(--text-secondary)" }}>
                {formatHash(hashes[algo.value] || "")}
              </code>
            </div>
          ))}
        </div>
      )}

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
