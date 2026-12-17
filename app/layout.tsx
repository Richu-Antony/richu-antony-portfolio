import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Richu Antony | Full Stack, Mobile & Systems Software Engineer",
  description: "Portfolio of Richu Antony, a software engineer with 3+ years of experience building web applications, mobile products, REST APIs and enterprise ERP systems.",
  keywords: ["Richu Antony", "Software Engineer", "Full Stack Developer", "React", "Next.js", "Node.js", "PHP", "Flutter", "TypeScript"],
  openGraph: {
    title: "Richu Antony | Software Engineer",
    description: "Full Stack, Mobile & Systems Software Engineer based in Kerala, India.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${geist.variable} ${geistMono.variable}`}><ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</ThemeProvider><Analytics /><SpeedInsights /></body></html>;
}
