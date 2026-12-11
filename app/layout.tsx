import type { Metadata, Viewport } from "next";
import "./globals.css";
import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import { StoreProvider } from "@/lib/store";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: {
    default: "CYBERSENKI HQ — Creative Developer & AI Agent Developer",
    template: "%s — CYBERSENKI HQ",
  },
  description:
    "Code Beyond Reality. Design Beyond Limits. The portfolio and command deck of CYBERSENKI: creative developer, AI agent developer and graphic designer.",
  keywords: [
    "CYBERSENKI",
    "creative developer",
    "AI agent developer",
    "graphic designer",
    "portfolio",
    "automation",
  ],
  openGraph: {
    title: "CYBERSENKI HQ",
    description: "Code Beyond Reality. Design Beyond Limits.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080B0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          <ToastProvider>
            <Background />
            <ScrollProgress />
            <Navbar />
            {children}
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
