import "./globals.css";
import type { Metadata } from "next";
import { Inter, Unbounded } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Unbounded({ subsets: ["latin"], variable: "--font-display", weight: ["300", "400", "700"] });
export const metadata: Metadata = { title: "SuccessDesk — Customer success, in one place", description: "SuccessDesk brings customer context together so your team can act on it." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${inter.variable} ${display.variable}`}><body>{children}</body></html>);
}
