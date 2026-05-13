import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Color Converter (HEX, RGB, HSL) - DevToolBox",
  description: "Convert colors between HEX, RGB, and HSL formats. Visual color picker included. Free and private.",
  keywords: "color converter, HEX to RGB, RGB to HSL, HSL to HEX, color picker, color format converter",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
