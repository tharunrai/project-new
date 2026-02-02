import type { Metadata } from "next";
import { Inter, Outfit, Permanent_Marker } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const marker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
});




export const metadata: Metadata = {
  title: "Team Challengers | Sahyadri College of Engineering",
  description: "Official Website of Team Challengers - Robotics and Innovation Team at Sahyadri College of Engineering, Adyar, Mangalore",
  keywords: ["Team Challengers", "Sahyadri", "Robotics", "Innovation", "Engineering", "Mangalore"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
       className={`${inter.variable} ${outfit.variable} ${marker.variable} antialiased min-h-screen flex flex-col`}>

        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
