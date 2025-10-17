import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  display: "swap",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prompt Gallery",
    template: "%s · Prompt Gallery",
  },
  description:
    "Explore a curated collection of AI prompts for various use cases. Find, share, and discover creative prompts for your projects.",
  keywords: ["prompts", "AI", "gallery", "creative", "templates"],
  authors: [{ name: "Prompt Gallery" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} bg-background text-foreground antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <header className="border-b border-border bg-surface-soft backdrop-blur-sm">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
              <span className="text-sm font-medium uppercase tracking-widest text-muted">
                Prompt Gallery
              </span>
              <span className="rounded-full border border-border-subtle px-3 py-1 text-xs text-muted">
                Inspire with AI
              </span>
            </div>
          </header>
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-12">
            {children}
          </main>
          <footer className="border-t border-border bg-surface-soft py-6">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 text-xs text-muted">
              <span>&copy; {new Date().getFullYear()} Prompt Gallery.</span>
              <span>Crafted for creative exploration.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
