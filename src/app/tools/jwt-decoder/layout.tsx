import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "JWT Decoder - DevToolBox",
  description: "Decode and inspect JSON Web Tokens online. View header, payload, and expiration status. Free and private — no server-side processing.",
  keywords: "JWT decoder, decode JWT online, JSON Web Token decoder, JWT parser, JWT inspector, JWT debugger",
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
