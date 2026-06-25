import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GreenGain — High-Protein Vegetarian Recipes",
    template: "%s · GreenGain",
  },
  description:
    "Find high-protein vegetarian recipes by meal type, time, and servings. Save your favorites and plan meals for later.",
  keywords: [
    "vegetarian",
    "high protein",
    "recipes",
    "meal planning",
    "student cooking",
  ],
  openGraph: {
    title: "GreenGain — High-Protein Vegetarian Recipes",
    description:
      "Find high-protein vegetarian recipes by meal type, time, and servings.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
