import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020202",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Kelpinn Portfolio — Web & Mobile Developer",
  description:
    "Personal developer portfolio of Kelpinn showcasing featured web and mobile projects, core technologies, and certifications.",
  keywords: [
    "Kelpinn",
    "Portfolio",
    "Web Developer",
    "Mobile Developer",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "Kelpinn Portfolio — Web & Mobile Developer",
    description:
      "Personal developer portfolio of Kelpinn showcasing featured web and mobile projects, core technologies, and certifications.",
    type: "website",
    locale: "id_ID",
    siteName: "Kelpinn Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kelpinn Portfolio — Web & Mobile Developer",
    description:
      "Personal developer portfolio of Kelpinn showcasing featured web and mobile projects, core technologies, and certifications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
