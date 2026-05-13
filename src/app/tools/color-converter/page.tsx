"use client";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import AdSlot from "@/components/AdSlot";

function hexToRgb(hex: string): [number, number, number] | null {
  const m = hex.replace("#", "").match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360; s /= 100; l /= 100;
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1; if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [Math.round(hue2rgb(p, q, h + 1 / 3) * 255), Math.round(hue2rgb(p, q, h) * 255), Math.round(hue2rgb(p, q, h - 1 / 3) * 255)];
}

export default function ColorConverter() {
  const [hex, setHex] = useState("#6366f1");
  const [r, setR] = useState(99);
  const [g, setG] = useState(102);
  const [b, setB] = useState(241);
  const [h, setH] = useState(239);
  const [s, setS] = useState(84);
  const [l, setL] = useState(67);

  const fromHex = (value: string) => {
    setHex(value);
    const rgb = hexToRgb(value);
    if (rgb) {
      setR(rgb[0]); setG(rgb[1]); setB(rgb[2]);
      const hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
      setH(hsl[0]); setS(hsl[1]); setL(hsl[2]);
    }
  };

  const fromRgb = (nr: number, ng: number, nb: number) => {
    setR(nr); setG(ng); setB(nb);
    setHex(rgbToHex(nr, ng, nb));
    const hsl = rgbToHsl(nr, ng, nb);
    setH(hsl[0]); setS(hsl[1]); setL(hsl[2]);
  };

  const fromHsl = (nh: number, ns: number, nl: number) => {
    setH(nh); setS(ns); setL(nl);
    const rgb = hslToRgb(nh, ns, nl);
    setR(rgb[0]); setG(rgb[1]); setB(rgb[2]);
    setHex(rgbToHex(rgb[0], rgb[1], rgb[2]));
  };

  const hexStr = hex;
  const rgbStr = `rgb(${r}, ${g}, ${b})`;
  const hslStr = `hsl(${h}, ${s}%, ${l}%)`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Color Converter</h1>
        <p style={{ color: "var(--text-secondary)" }}>Convert colors between HEX, RGB, and HSL formats.</p>
      </div>

      <AdSlot format="leaderboard" className="mb-6" />

      <div className="flex flex-col items-center gap-6">
        <div className="w-full max-w-md">
          <div className="w-full h-32 rounded-xl border mb-4" style={{ background: hex, borderColor: "var(--border)" }} />
          <input
            type="color"
            value={hex}
            onChange={(e) => fromHex(e.target.value)}
            className="w-full h-10 rounded cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold" style={{ color: "var(--accent)" }}>HEX</span>
              <CopyButton text={hexStr} />
            </div>
            <input
              className="tool-input"
              value={hex}
              onChange={(e) => fromHex(e.target.value)}
              placeholder="#000000"
            />
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold" style={{ color: "var(--accent)" }}>RGB</span>
              <CopyButton text={rgbStr} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input className="tool-input text-center" type="number" min={0} max={255} value={r} onChange={(e) => fromRgb(+e.target.value, g, b)} />
              <input className="tool-input text-center" type="number" min={0} max={255} value={g} onChange={(e) => fromRgb(r, +e.target.value, b)} />
              <input className="tool-input text-center" type="number" min={0} max={255} value={b} onChange={(e) => fromRgb(r, g, +e.target.value)} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-1 text-center text-xs" style={{ color: "var(--text-secondary)" }}>
              <span>R</span><span>G</span><span>B</span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold" style={{ color: "var(--accent)" }}>HSL</span>
              <CopyButton text={hslStr} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input className="tool-input text-center" type="number" min={0} max={360} value={h} onChange={(e) => fromHsl(+e.target.value, s, l)} />
              <input className="tool-input text-center" type="number" min={0} max={100} value={s} onChange={(e) => fromHsl(h, +e.target.value, l)} />
              <input className="tool-input text-center" type="number" min={0} max={100} value={l} onChange={(e) => fromHsl(h, s, +e.target.value)} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-1 text-center text-xs" style={{ color: "var(--text-secondary)" }}>
              <span>H°</span><span>S%</span><span>L%</span>
            </div>
          </div>
        </div>
      </div>

      <AdSlot format="rectangle" className="mt-8" />
    </div>
  );
}
