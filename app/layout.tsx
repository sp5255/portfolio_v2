import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const siteUrl = "https://portfolio-v2-sachin-pundir-beryl.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Sachin Pundir | Frontend Engineer",

  // SEO description
  description:
    "Frontend Engineer with 4.5 years of experience building performant interfaces, scalable React systems and AI-enabled workflows.",

  openGraph: {
    title: "Sachin Pundir | Frontend Engineer",
    description:
      "Frontend Engineer with 4.5 years of experience building performant interfaces, scalable React systems and AI-enabled workflows.",
    url: siteUrl,
    siteName: "Sachin Pundir Portfolio",
    images: [
      {
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Sachin Pundir - Frontend Engineer",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sachin Pundir | Frontend Engineer",
    description:
      "Frontend Engineer with 4.5 years of experience building performant interfaces, scalable React systems and AI-enabled workflows.",
    images: ["/portfolio-preview.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
