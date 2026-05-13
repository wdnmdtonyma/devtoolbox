import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "JSON Formatter & Validator - DevToolBox",
  description: "Format, validate, and minify JSON data online. Free, fast, and private — runs entirely in your browser. No data sent to servers.",
  keywords: "JSON formatter, JSON validator, JSON beautifier, JSON minifier, format JSON online, pretty print JSON",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
