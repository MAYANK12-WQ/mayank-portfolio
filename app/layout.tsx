import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mayank Shekhar — AI/ML Engineer",
  description:
    "Portfolio of Mayank Shekhar, AI/ML Engineer specializing in LLMs, RAG systems, AI agents, and deep learning.",
  keywords: ["AI", "ML", "LLM", "RAG", "LangChain", "Mayank Shekhar", "AI Engineer"],
  authors: [{ name: "Mayank Shekhar" }],
  openGraph: {
    title: "Mayank Shekhar — AI/ML Engineer",
    description: "Building intelligent systems with LLMs, RAG, and multi-agent AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
