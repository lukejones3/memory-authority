import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://memory-authority.ljjones31.chatgpt.site"),
  title: "Memory Authority — Evidence before inference",
  description:
    "An encrypted context compiler that selects, scopes, audits, and fingerprints the evidence supplied to a model.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "Memory Authority",
    description: "Give the model evidence, not a pile of search results.",
    type: "website",
    images: [{ url: "/memory-authority-preview.png", width: 1731, height: 909, alt: "Evidence records passing through an authority boundary into a bounded context packet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Memory Authority",
    description: "Give the model evidence, not a pile of search results.",
    images: ["/memory-authority-preview.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
