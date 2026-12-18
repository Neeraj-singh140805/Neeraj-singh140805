import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#030611",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://neeraj-singh140805.vercel.app"),
  title: "Neeraj Singh — The Data Universe | Data Analyst & Aspiring Data Scientist",
  description:
    "Turning Data Into Intelligence. Explore Neeraj Singh's interactive 3D Data Science & Analytics portfolio featuring Tableau BI dashboards, Python exploratory data analysis, NASA Exoplanet research, Zomato logistics analytics, and The Data Lab.",
  keywords: [
    "Neeraj Singh",
    "Data Analyst",
    "Aspiring Data Scientist",
    "Tableau Portfolio",
    "Python Data Analysis",
    "SQL",
    "PostgreSQL",
    "Machine Learning",
    "Newton School of Technology",
    "Rishihood University",
    "The Data Universe",
  ],
  authors: [{ name: "Neeraj Singh", url: "https://github.com/Neeraj-singh140805" }],
  openGraph: {
    type: "website",
    url: "https://neeraj-singh140805.vercel.app/",
    title: "Neeraj Singh — The Data Universe | Turning Data Into Intelligence",
    description:
      "Immersive 3D Data Science & Analytics portfolio showcasing real-world analytical intelligence across Netflix, Zomato, Future of Work 2030, and NASA Exoplanets.",
    siteName: "Neeraj Singh — The Data Universe",
    images: [
      {
        url: "/images/future-work.webp",
        width: 1600,
        height: 888,
        alt: "Neeraj Singh — The Data Universe Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neeraj Singh — Data Analyst | Aspiring Data Scientist",
    description: "Turning complex datasets into meaningful insights and intelligent solutions.",
    images: ["/images/future-work.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-[family-name:var(--font-sans)] text-[#f0f6ff] antialiased selection:bg-sky-400/30">
        {children}
      </body>
    </html>
  );
}
