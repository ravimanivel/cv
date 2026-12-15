import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ravi M — Full Stack Developer",
  description:
    "Personal engineering portfolio of Ravi M, a Full Stack Developer building scalable web applications, enterprise ERP platforms, and production cloud infrastructure.",
  keywords: [
    "Ravi M",
    "Full Stack Developer",
    "Web Developer",
    "MERN Stack",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "AWS EC2",
    "ERP Systems",
    "Bishop Heber College",
  ],
  authors: [{ name: "Ravi M", url: "https://github.com/ravimanivel" }],
  creator: "Ravi M",
  openGraph: {
    title: "Ravi M — Full Stack Developer",
    description:
      "Full Stack Developer focused on building scalable web applications, enterprise ERP platforms, and reliable production infrastructure.",
    type: "website",
    locale: "en_IN",
    siteName: "Ravi M",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravi M — Full Stack Developer",
    description:
      "Full Stack Developer focused on building scalable web applications, enterprise ERP platforms, and reliable production infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111113] antialiased dark:bg-[#09090b] dark:text-[#f4f4f5]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
