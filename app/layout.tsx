import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "GenieCode v3.0 - The AI Collective",
  description: "Autonomous multi-agent system that designs, builds, tests, and deploys complete applications.",
  openGraph: {
    title: "GenieCode v3.0",
    description: "Production-ready AI collective with 12 specialized agents and dynamic AI routing.",
    url: "https://agentic-ee3fcdb3.vercel.app",
    siteName: "GenieCode",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website"
  },
  metadataBase: new URL("https://agentic-ee3fcdb3.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-midnight font-[var(--font-inter)] text-white">
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(145,85,255,0.25),_transparent_60%)]" />
          <div className="pointer-events-none absolute -left-20 top-40 h-96 w-96 rounded-full bg-plasma/30 blur-[120px]" />
          <div className="pointer-events-none absolute -right-10 top-10 h-80 w-80 rounded-full bg-aurora/25 blur-[120px]" />
          <main className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
