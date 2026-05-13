"use client";
import { useState } from "react";

export default function SponsorPage() {
  const [copied, setCopied] = useState("");

  const copyAddress = (label: string, address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          <span className="gradient-text">Support DevToolBox</span>
        </h1>
        <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
          DevToolBox is free and open source. If these tools save you time,
          consider supporting the project to keep it running and growing.
        </p>
      </div>

      <div className="space-y-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">⭐</span>
            <h2 className="text-xl font-semibold">Star on GitHub</h2>
          </div>
          <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
            The easiest way to support us — give us a star on GitHub!
          </p>
          <a
            href="https://github.com/wdnmdtonyma/devtoolbox"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            Star on GitHub
          </a>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">💝</span>
            <h2 className="text-xl font-semibold">GitHub Sponsors</h2>
          </div>
          <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
            Support us through GitHub Sponsors for recurring or one-time donations.
          </p>
          <a
            href="https://github.com/sponsors/wdnmdtonyma"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            Sponsor on GitHub
          </a>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">☕</span>
            <h2 className="text-xl font-semibold">Buy Me a Coffee</h2>
          </div>
          <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
            Send a one-time tip to show your appreciation.
          </p>
          <a
            href="https://buymeacoffee.com/devtoolbox"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            Buy Me a Coffee
          </a>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🔗</span>
            <h2 className="text-xl font-semibold">Share</h2>
          </div>
          <p style={{ color: "var(--text-secondary)" }}>
            Share DevToolBox with your developer friends and on social media.
            More users means more motivation to build more tools!
          </p>
        </div>
      </div>
    </div>
  );
}
