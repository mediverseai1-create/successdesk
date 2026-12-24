import "./globals.css";
import type { Metadata } from "next";
import { Inter, Unbounded } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Unbounded({ subsets: ["latin"], variable: "--font-display", weight: ["300", "400", "700"] });
export const metadata: Metadata = {
  title: { default: "SuccessDesk | AI-native revenue retention platform", template: "%s | SuccessDesk" },
  description: "Sage analyzes your customer portfolio, predicts churn risk, decides the next action and automates follow-through for B2B teams.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${inter.variable} ${display.variable}`}><body>{children}</body></html>);
}
