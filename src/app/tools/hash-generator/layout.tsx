import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hash Generator (SHA-1, SHA-256, SHA-512) - DevToolBox",
  description: "Generate SHA-1, SHA-256, SHA-384, SHA-512 hashes online. Uses the Web Crypto API. Free and private — runs in your browser.",
  keywords: "hash generator, SHA-256 hash, SHA-1 hash, SHA-512 hash, online hash generator, crypto hash",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
