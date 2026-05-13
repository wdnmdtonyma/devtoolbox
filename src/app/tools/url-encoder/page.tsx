"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [encodeType, setEncodeType] = useState<"component" | "full">("component");

  const process = () => {
    try {
      if (mode === "encode") {
        setOutput(encodeType === "component" ? encodeURIComponent(input) : encodeURI(input));
      } else {
        setOutput(encodeType === "component" ? decodeURIComponent(input) : decodeURI(input));
      }
    } catch {
      setOutput("Error: Invalid input");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>URL Encoder / Decoder</h1>
        <p style={{ color: "var(--text-secondary)" }}>Encode and decode URLs and URI components instantly.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <button onClick={() => setMode("encode")} className={mode === "encode" ? "btn-primary" : "btn-secondary"}>Encode</button>
        <button onClick={() => setMode("decode")} className={mode === "decode" ? "btn-primary" : "btn-secondary"}>Decode</button>
        <div className="h-6 w-px mx-2" style={{ background: "var(--border)" }} />
        <select
          className="tool-input py-1 px-3 w-auto"
          value={encodeType}
          onChange={(e) => setEncodeType(e.target.value as "component" | "full")}
        >
          <option value="component">URI Component</option>
          <option value="full">Full URI</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>Input</label>
          <textarea
            className="tool-input min-h-[300px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "https://example.com/path?q=hello world&lang=中文" : "https%3A%2F%2Fexample.com"}
            spellCheck={false}
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Output</label>
            {output && <CopyButton text={output} />}
          </div>
          <textarea className="tool-input min-h-[300px]" value={output} readOnly />
        </div>
      </div>

      <div className="mt-4">
        <button onClick={process} className="btn-primary">{mode === "encode" ? "Encode →" : "Decode →"}</button>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
