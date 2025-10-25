import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jordan Louis Biokineticist | Professional Movement & Exercise Therapy",
  description: "Professional biokinetics therapy services by Jordan Louis in Cape Town, South Africa. Specialized movement therapy, exercise prescription, and rehabilitation for optimal health and wellness.",
  keywords: "Jordan Louis, biokinetics, Cape Town, South Africa, movement therapy, exercise therapy, rehabilitation, physiotherapy, health, wellness",
  authors: [{ name: "Jordan Louis Biokineticist" }],
  icons: {
    icon: '/logo-transparent.png',
    shortcut: '/logo-transparent.png',
    apple: '/logo-transparent.png',
  },
  openGraph: {
    title: "Jordan Louis Biokineticist",
    description: "Professional biokinetics therapy services in Cape Town, South Africa",
    type: "website",
    locale: "en_ZA",
    images: [
      {
        url: '/logo-white-bg.png',
        width: 1200,
        height: 630,
        alt: 'Jordan Louis Biokineticist Logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
