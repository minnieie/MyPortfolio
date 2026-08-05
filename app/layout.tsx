import type { Metadata } from "next";
import "./globals.css";
import InteractiveShell from "./InteractiveShell";

export const metadata: Metadata = {
  title: "Rui Min — Visual & UI Designer",
  description: "Portfolio of Toh Rui Min, a Visual and UI Designer based in Singapore.",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><InteractiveShell />{children}</body></html>;
}
