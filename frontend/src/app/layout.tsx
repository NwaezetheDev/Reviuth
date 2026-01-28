import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reviuth - Trust Verification Platform for Modern Businesses",
  description:
    "Build trust with your users through privacy-first identity verification. No personal data required. Integrate in minutes with our SDK and API.",
  keywords: [
    "trust verification",
    "identity verification",
    "B2B",
    "privacy-first",
    "SDK",
    "API",
    "fraud prevention",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Reviuth - Trust Verification Platform",
    description:
      "Privacy-first trust verification for modern businesses. Build user confidence without compromising privacy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-white">{children}</body>
    </html>
  );
}
