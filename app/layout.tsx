import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";

import Footer from "@/components/common/Footer";
import { HapticHandler } from "@/components/common/HapticHandler";
import Navbar from "@/components/common/Navbar";
import Quote from "@/components/common/Quote";
import Reveal from "@/components/common/Revel";
import { ThemeProvider } from "@/components/common/ThemeProvider";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--bricolage-font-family",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kunalkumarsoni.in"),

  icons: {
    icon: "/favicon.ico",
  },
  applicationName: "Kunal Kumar Soni",

  appleWebApp: {
    title: "Kunal Kumar Soni",
  },
  authors: [{ name: "Kunal Kumar Soni", url: "https://kunalkumarsoni.in" }],
  creator: "Kunal Kumar Soni",
  publisher: "Kunal Kumar Soni",
  category: "technology",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Kunal Kumar Soni",
    url: "https://kunalkumarsoni.in",
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kunal Kumar Soni",
    url: "https://kunalkumarsoni.in",
    jobTitle: "Full Stack Developer",
    sameAs: [
      "https://github.com/Kunal-Kumar-Soni",
      "https://www.linkedin.com/in/kunal-kumar-soni",
    ],
    knowsAbout: [
      "Full Stack Development",
      "Web Development",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        id="page-top"
        className={`${bricolage.variable} font-bricolage antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <HapticHandler />
          <Navbar />
          {children}
          <Reveal>
            <Quote />
          </Reveal>
          <Reveal>
            <Footer />
          </Reveal>
        </ThemeProvider>
      </body>
    </html>
  );
}
