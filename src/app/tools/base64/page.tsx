"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = () => {
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
      setError("");
    } catch {
      setError("Invalid input for " + mode + " operation");
      setOutput("");
    }
  };

  const swap = () => {
    setInput(output);
    setOutput("");
    setMode(mode === "encode" ? "decode" : "encode");
    setError("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Base64 Encoder / Decoder</h1>
        <p style={{ color: "var(--text-secondary)" }}>Encode and decode Base64 strings. Supports UTF-8 characters.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setMode("encode")}
          className={mode === "encode" ? "btn-primary" : "btn-secondary"}
        >
          Encode
        </button>
        <button
          onClick={() => setMode("decode")}
          className={mode === "decode" ? "btn-primary" : "btn-secondary"}
        >
          Decode
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
              {mode === "encode" ? "Plain Text" : "Base64 String"}
            </label>
            <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="btn-secondary text-xs">Clear</button>
          </div>
          <textarea
            className="tool-input min-h-[300px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 string to decode..."}
            spellCheck={false}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
              {mode === "encode" ? "Base64 Output" : "Decoded Text"}
            </label>
            <div className="flex gap-2">
              <button onClick={swap} className="btn-secondary text-xs">↕ Swap</button>
              {output && <CopyButton text={output} />}
            </div>
          </div>
          <textarea
            className="tool-input min-h-[300px]"
            value={error || output}
            readOnly
            style={error ? { borderColor: "var(--error)", color: "var(--error)" } : {}}
          />
        </div>
      </div>

      <div className="mt-4">
        <button onClick={process} className="btn-primary">
          {mode === "encode" ? "Encode →" : "Decode →"}
        </button>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
