import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Markdown Preview - DevToolBox",
  description: "Write Markdown and preview rendered HTML in real time. Supports headings, lists, links, code, and more. Free and private.",
  keywords: "Markdown preview, Markdown editor, Markdown renderer, preview Markdown online, Markdown to HTML",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
