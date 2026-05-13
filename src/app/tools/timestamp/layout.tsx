import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Unix Timestamp Converter - DevToolBox",
  description: "Convert between Unix timestamps and human-readable dates. Supports seconds and milliseconds. Free and private.",
  keywords: "Unix timestamp converter, epoch converter, timestamp to date, date to timestamp, Unix time, epoch time",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
