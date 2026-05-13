"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState(2);

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  const validate = () => {
    try {
      JSON.parse(input);
      setError("");
      setOutput("✓ Valid JSON");
    } catch (e) {
      setError((e as Error).message);
      setOutput("");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>JSON Formatter & Validator</h1>
        <p style={{ color: "var(--text-secondary)" }}>Format, validate, and minify JSON data instantly. Everything runs in your browser.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Input JSON</label>
            <button onClick={() => setInput("")} className="btn-secondary text-xs">Clear</button>
          </div>
          <textarea
            className="tool-input min-h-[400px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"key": "value", "array": [1, 2, 3]}'
            spellCheck={false}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>Output</label>
            {output && <CopyButton text={output} />}
          </div>
          <textarea
            className="tool-input min-h-[400px]"
            value={error ? `Error: ${error}` : output}
            readOnly
            style={error ? { borderColor: "var(--error)", color: "var(--error)" } : {}}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button onClick={format} className="btn-primary">Format</button>
        <button onClick={minify} className="btn-primary">Minify</button>
        <button onClick={validate} className="btn-primary">Validate</button>
        <div className="flex items-center gap-2 ml-auto">
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>Indent:</label>
          <select
            className="tool-input py-1 px-2 w-20"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
            <option value={1}>1 tab</option>
          </select>
        </div>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
