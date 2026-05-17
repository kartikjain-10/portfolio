import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kartik-pm.vercel.app"),
  title: "Kartik Jain | Enterprise SaaS Product Leader",
  description:
    "Principal Product Manager focused on enterprise SaaS, institutional workflows, operational systems, academic infrastructure, examination operations, timetable automation, and AI-enabled workflow systems.",
  keywords: [
    "Kartik Jain",
    "Principal Product Manager",
    "Enterprise SaaS",
    "Higher Education SaaS",
    "Workflow Automation",
    "Enterprise UX",
    "Product Operations",
    "AI Operational Systems"
  ],
  openGraph: {
    title: "Kartik Jain | Enterprise SaaS Product Leader",
    description:
      "Building scalable institutional systems for higher education operations, workflow automation, and enterprise execution.",
    url: "https://kartik-pm.vercel.app",
    siteName: "Kartik Jain",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#05070A",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
