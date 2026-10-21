import type { Metadata } from "next";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Orbit1Lab - AI-powered software for startups",
  description:
    "We build AI-powered software for startups and growing businesses. MVPs, internal tools, and web apps with clear timelines and full code ownership. Pune, India.",
  openGraph: {
    title: "Orbit1Lab - AI-powered software for startups",
    description:
      "Clear process, transparent pricing, and product-grade delivery for startups and growing teams.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('orbit1lab-theme');if(t==='dark'){document.documentElement.classList.remove('light');document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${interTight.variable} ${geistMono.variable} bg-page text-main font-sans antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
