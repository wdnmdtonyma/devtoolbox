import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "UUID Generator (v4) - DevToolBox",
  description: "Generate random UUID v4 identifiers in bulk. Uses crypto.randomUUID() for true randomness. Free and private.",
  keywords: "UUID generator, generate UUID online, UUID v4, random UUID, bulk UUID generator, GUID generator",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
