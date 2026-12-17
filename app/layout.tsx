import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap", preload: false });

const siteUrl = "https://richu-antony-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Richu Antony | Full Stack Software Engineer",
    template: "%s | Richu Antony",
  },
  description:
    "Explore the portfolio of Richu Antony, a software engineer with 3+ years of experience building web applications, mobile products, REST APIs and enterprise systems.",
  applicationName: "Richu Antony Portfolio",
  authors: [{ name: "Richu Antony", url: siteUrl }],
  creator: "Richu Antony",
  publisher: "Richu Antony",
  alternates: { canonical: "/" },
  keywords: [
    "Richu Antony",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "PHP",
    "Flutter",
    "TypeScript",
    "Kerala",
    "India",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Richu Antony Portfolio",
    title: "Richu Antony | Full Stack, Mobile & Systems Software Engineer",
    description:
      "Software engineer building web applications, cross-platform mobile products, APIs and enterprise systems.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Richu Antony | Software Engineer",
    description:
      "Full Stack, Mobile & Systems Software Engineer based in Kerala, India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Richu Antony",
      url: siteUrl,
      jobTitle: "Full Stack, Mobile & Systems Software Engineer",
      email: "mailto:richuantony38@gmail.com",
      telephone: "+91 9188793094",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Full-stack web development",
        "React",
        "Next.js",
        "Node.js",
        "PHP",
        "TypeScript",
        "Flutter",
        "Mobile application development",
        "REST APIs",
        "Database design",
      ],
      sameAs: ["https://github.com/Richu-Antony"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Richu Antony Portfolio",
      description:
        "Portfolio of Richu Antony, Full Stack, Mobile & Systems Software Engineer.",
      inLanguage: "en-IN",
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
