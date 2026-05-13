"use client";
import { useState, useMemo } from "react";
import AdSlot from "@/components/AdSlot";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("");

  const result = useMemo(() => {
    if (!pattern) return { matches: [], error: "" };
    try {
      const regex = new RegExp(pattern, flags);
      const matches: { text: string; index: number; groups?: Record<string, string> }[] = [];
      let match;
      if (flags.includes("g")) {
        while ((match = regex.exec(testString)) !== null) {
          matches.push({ text: match[0], index: match.index, groups: match.groups });
          if (!match[0]) regex.lastIndex++;
        }
      } else {
        match = regex.exec(testString);
        if (match) matches.push({ text: match[0], index: match.index, groups: match.groups });
      }
      return { matches, error: "" };
    } catch (e) {
      return { matches: [], error: (e as Error).message };
    }
  }, [pattern, flags, testString]);

  const highlighted = useMemo(() => {
    if (!pattern || result.error || result.matches.length === 0) return testString;
    try {
      const regex = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      let lastIndex = 0;
      const parts: string[] = [];
      let m;
      while ((m = regex.exec(testString)) !== null) {
        if (m.index > lastIndex) parts.push(testString.slice(lastIndex, m.index));
        parts.push(`<mark style="background:rgba(99,102,241,0.3);color:var(--text-primary);padding:1px 2px;border-radius:2px">${m[0]}</mark>`);
        lastIndex = m.index + m[0].length;
        if (!m[0]) { regex.lastIndex++; lastIndex++; }
      }
      if (lastIndex < testString.length) parts.push(testString.slice(lastIndex));
      return parts.join("");
    } catch {
      return testString;
    }
  }, [pattern, flags, testString, result]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Regex Tester</h1>
        <p style={{ color: "var(--text-secondary)" }}>Test regular expressions with real-time matching and highlighting.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="mb-4">
        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>Regular Expression</label>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center tool-input py-0">
            <span style={{ color: "var(--text-secondary)" }}>/</span>
            <input
              className="flex-1 bg-transparent border-none outline-none px-1 py-2 font-mono text-sm"
              style={{ color: "var(--text-primary)" }}
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="[a-z]+"
              spellCheck={false}
            />
            <span style={{ color: "var(--text-secondary)" }}>/</span>
          </div>
          <input
            className="tool-input w-20 text-center"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="gim"
            spellCheck={false}
          />
        </div>
        {result.error && (
          <div className="text-sm mt-2" style={{ color: "var(--error)" }}>{result.error}</div>
        )}
      </div>

      <div className="mb-4">
        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>Test String</label>
        <textarea
          className="tool-input min-h-[150px]"
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Enter text to test against the regex..."
          spellCheck={false}
        />
      </div>

      {testString && pattern && !result.error && (
        <div className="mb-4">
          <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>
            Highlighted Matches ({result.matches.length} found)
          </label>
          <div
            className="tool-input min-h-[100px] whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </div>
      )}

      {result.matches.length > 0 && (
        <div>
          <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>
            Match Details
          </label>
          <div className="space-y-2">
            {result.matches.map((m, i) => (
              <div key={i} className="card py-2 px-4 flex items-center gap-4 text-sm">
                <span className="w-8" style={{ color: "var(--text-secondary)" }}>#{i + 1}</span>
                <code className="font-mono" style={{ color: "var(--accent)" }}>&quot;{m.text}&quot;</code>
                <span style={{ color: "var(--text-secondary)" }}>at index {m.index}</span>
                {m.groups && Object.keys(m.groups).length > 0 && (
                  <span style={{ color: "var(--text-secondary)" }}>
                    groups: {JSON.stringify(m.groups)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
