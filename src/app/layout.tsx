import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Ravi Arusani | Developer Portfolio",
  description: "Portfolio of Ravi Arusani, a CSBS student building web products fast using AI tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} antialiased`} style={{ scrollBehavior: 'smooth' }}>
      <body className="bg-[#0f0f0f] text-white min-h-screen font-sans flex flex-col selection:bg-[#6C63FF] selection:text-white">
        {children}
      </body>
    </html>
  );
}
