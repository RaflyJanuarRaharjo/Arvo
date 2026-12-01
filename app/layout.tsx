import type { Metadata } from "next";
import "@fontsource/42dot-sans/400.css";
import "@fontsource/42dot-sans/500.css";
import "@fontsource/42dot-sans/600.css";
import "@fontsource/42dot-sans/700.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/newsreader";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Arvo — Quotes, invoices and receipts, done right",
  description:
    "Arvo turns a quote into an invoice, and an invoice into a receipt. Send it over WhatsApp, track every payment, and stop chasing clients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
