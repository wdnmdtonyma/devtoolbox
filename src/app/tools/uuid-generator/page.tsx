"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);

  const generate = () => {
    const newUuids: string[] = [];
    for (let i = 0; i < count; i++) {
      let uuid = crypto.randomUUID();
      if (noDashes) uuid = uuid.replace(/-/g, "");
      if (uppercase) uuid = uuid.toUpperCase();
      newUuids.push(uuid);
    }
    setUuids(newUuids);
  };

  const allText = uuids.join("\n");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>UUID Generator</h1>
        <p style={{ color: "var(--text-secondary)" }}>Generate random UUID v4 identifiers in bulk. Uses crypto.randomUUID() for true randomness.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm" style={{ color: "var(--text-secondary)" }}>Count:</label>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.min(100, Math.max(1, Number(e.target.value))))}
            className="tool-input w-20 py-1 text-center"
          />
        </div>

        <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--text-secondary)" }}>
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[var(--accent)]" />
          Uppercase
        </label>

        <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--text-secondary)" }}>
          <input type="checkbox" checked={noDashes} onChange={(e) => setNoDashes(e.target.checked)} className="accent-[var(--accent)]" />
          No dashes
        </label>

        <button onClick={generate} className="btn-primary">Generate</button>
        {uuids.length > 0 && <CopyButton text={allText} />}
      </div>

      {uuids.length > 0 && (
        <div className="space-y-2">
          {uuids.map((uuid, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-2 rounded-lg" style={{ background: "var(--bg-card)" }}>
              <span className="text-xs w-8" style={{ color: "var(--text-secondary)" }}>{i + 1}.</span>
              <code className="text-sm flex-1 font-mono" style={{ color: "var(--text-primary)" }}>{uuid}</code>
              <CopyButton text={uuid} />
            </div>
          ))}
        </div>
      )}

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
