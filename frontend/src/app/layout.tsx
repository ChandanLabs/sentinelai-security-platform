import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SentinelAI — Security Monitoring & Anomaly Detection",
  description: "A defensive security monitoring project combining deterministic detection rules, anomaly analysis, explainable risk scoring, alerts, and incident workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-text`}>{children}</body>
    </html>
  );
}
