import type { Metadata, Viewport } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://promptvault-one.vercel.app"
  ),
  title: {
    default: "Prompt Vault — 5,200+ AI Prompts",
    template: "%s | Prompt Vault",
  },
  description:
    "Discover, save, and use 5,200+ high-quality AI prompts for GPT-4, Claude, Gemini and more. Organized by category with powerful search.",
  keywords: [
    "AI prompts",
    "ChatGPT prompts",
    "Claude prompts",
    "prompt engineering",
    "prompt library",
  ],
  authors: [{ name: "Prompt Vault Team" }],
  robots: "index, follow",
  openGraph: {
    title: "Prompt Vault — 5,200+ AI Prompts",
    description: "The ultimate AI prompt library for developers, writers, and creators.",
    type: "website",
    siteName: "Prompt Vault",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0f13",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-surface text-white font-sans antialiased">
        <QueryProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {children}
            </main>
            <footer className="border-t border-surface-border py-6 text-center text-xs text-slate-600">
              Prompt Vault &mdash; 5,200+ prompts for every use case
            </footer>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
