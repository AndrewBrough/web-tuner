import type { Metadata, Viewport } from "next";
import { Averia_Serif_Libre } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const averiaSerif = Averia_Serif_Libre({
  variable: "--font-averia",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Web Tuner",
  description: "A simple, mobile-first tuner for your guitar.",
  // Stops iOS Safari turning numbers (e.g. Hz readings) into phone links,
  // which changes the HTML before React hydrates.
  formatDetection: { telephone: false },
};

// "cover" makes iOS report the space under the browser's bars as
// env(safe-area-inset-*). iOS 26 browsers built on WKWebView (Brave, Chrome,
// Firefox) start the page under their top bar, so the tuner pads by it.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The head script may set data-theme before React hydrates.
    <html lang="en" className={averiaSerif.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
