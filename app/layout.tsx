
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arun-portfolio-ruddy-nine.vercel.app"),

  title: {
    default: "Arun Kumar Manimaran | ARUN.SEC",
    template: "%s | ARUN.SEC",
  },

  description:
    "Official portfolio of Arun Kumar Manimaran, showcasing cybersecurity, digital forensics, server infrastructure, software development, projects and achievements.",

  applicationName: "ARUN.SEC",

  keywords: [
    "Arun Kumar Manimaran",
    "ARUN.SEC",
    "Cybersecurity",
    "Digital Forensics",
    "Server Infrastructure",
    "Software Development",
    "Computer Science",
    "UTHM",
  ],

  authors: [{ name: "Arun Kumar Manimaran" }],
  creator: "Arun Kumar Manimaran",

  openGraph: {
    title: "Arun Kumar Manimaran | ARUN.SEC",
    description:
      "Exploring, building and securing. Discover my work in cybersecurity, digital forensics and server infrastructure.",
    url: "https://arun-portfolio-ruddy-nine.vercel.app",
    siteName: "ARUN.SEC",
    type: "website",
    locale: "en_MY",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arun Kumar Manimaran | ARUN.SEC Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Arun Kumar Manimaran | ARUN.SEC",
    description:
      "Cybersecurity | Digital Forensics | Server Infrastructure | Software Development",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}