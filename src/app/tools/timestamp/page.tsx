"use client";
import { useState, useEffect } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

export default function TimestampConverter() {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [timestampInput, setTimestampInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [convertedDate, setConvertedDate] = useState("");
  const [convertedTimestamp, setConvertedTimestamp] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);

  const timestampToDate = () => {
    const ts = Number(timestampInput);
    if (isNaN(ts)) { setConvertedDate("Invalid timestamp"); return; }
    const ms = ts > 1e12 ? ts : ts * 1000;
    const d = new Date(ms);
    setConvertedDate([
      `UTC:   ${d.toUTCString()}`,
      `Local: ${d.toLocaleString()}`,
      `ISO:   ${d.toISOString()}`,
    ].join("\n"));
  };

  const dateToTimestamp = () => {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) { setConvertedTimestamp("Invalid date"); return; }
    setConvertedTimestamp([
      `Seconds:      ${Math.floor(d.getTime() / 1000)}`,
      `Milliseconds: ${d.getTime()}`,
    ].join("\n"));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Timestamp Converter</h1>
        <p style={{ color: "var(--text-secondary)" }}>Convert between Unix timestamps and human-readable dates.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="card mb-6 text-center">
        <div className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>Current Unix Timestamp</div>
        <div className="text-4xl font-mono font-bold gradient-text">{now}</div>
        <div className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{new Date(now * 1000).toUTCString()}</div>
        <CopyButton text={String(now)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Timestamp → Date</h2>
          <input
            className="tool-input mb-3"
            value={timestampInput}
            onChange={(e) => setTimestampInput(e.target.value)}
            placeholder="e.g. 1700000000 or 1700000000000"
          />
          <button onClick={timestampToDate} className="btn-primary mb-3">Convert</button>
          {convertedDate && (
            <div>
              <pre className="tool-input text-sm whitespace-pre-wrap">{convertedDate}</pre>
              <div className="mt-2"><CopyButton text={convertedDate} /></div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Date → Timestamp</h2>
          <input
            type="datetime-local"
            className="tool-input mb-3"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
          />
          <button onClick={dateToTimestamp} className="btn-primary mb-3">Convert</button>
          {convertedTimestamp && (
            <div>
              <pre className="tool-input text-sm whitespace-pre-wrap">{convertedTimestamp}</pre>
              <div className="mt-2"><CopyButton text={convertedTimestamp} /></div>
            </div>
          )}
        </div>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
