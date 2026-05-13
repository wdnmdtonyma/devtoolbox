"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

function decodeJWTPart(part: string): string {
  try {
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const decoded = atob(padded);
    const json = JSON.parse(decoded);
    return JSON.stringify(json, null, 2);
  } catch {
    return "Invalid";
  }
}

function getExpStatus(payload: string): { text: string; expired: boolean } | null {
  try {
    const parsed = JSON.parse(payload);
    if (parsed.exp) {
      const expDate = new Date(parsed.exp * 1000);
      const now = new Date();
      return {
        text: expDate.toISOString(),
        expired: expDate < now,
      };
    }
  } catch { /* ignore */ }
  return null;
}

export default function JwtDecoder() {
  const [token, setToken] = useState("");

  const parts = token.trim().split(".");
  const header = parts.length >= 2 ? decodeJWTPart(parts[0]) : "";
  const payload = parts.length >= 2 ? decodeJWTPart(parts[1]) : "";
  const signature = parts.length >= 3 ? parts[2] : "";
  const expStatus = payload ? getExpStatus(payload) : null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>JWT Decoder</h1>
        <p style={{ color: "var(--text-secondary)" }}>Decode and inspect JSON Web Tokens. No verification — just decoding.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div>
        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>Paste your JWT token</label>
        <textarea
          className="tool-input min-h-[120px]"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
          spellCheck={false}
        />
      </div>

      {parts.length >= 2 && token.trim() && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium" style={{ color: "#ef4444" }}>Header</label>
              <CopyButton text={header} />
            </div>
            <pre className="tool-input min-h-[150px] whitespace-pre-wrap">{header}</pre>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium" style={{ color: "#a855f7" }}>Payload</label>
              <CopyButton text={payload} />
            </div>
            <pre className="tool-input min-h-[150px] whitespace-pre-wrap">{payload}</pre>
            {expStatus && (
              <div className="mt-2 text-sm px-3 py-2 rounded-lg" style={{
                background: expStatus.expired ? "rgba(239,68,68,0.1)" : "rgba(34,197,94,0.1)",
                color: expStatus.expired ? "var(--error)" : "var(--success)",
              }}>
                {expStatus.expired ? "⚠ Expired" : "✓ Valid"} — Expires: {expStatus.text}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium" style={{ color: "#3b82f6" }}>Signature</label>
              <CopyButton text={signature} />
            </div>
            <div className="tool-input text-xs break-all">{signature || "N/A"}</div>
          </div>
        </div>
      )}

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
