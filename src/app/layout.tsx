import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CursorGlow from "../components/CursorGlow";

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
    <html lang="en" className={`scroll-smooth ${inter.variable} antialiased`} style={{ scrollBehavior: "smooth" }}>
      <body
        className="min-h-screen font-sans flex flex-col"
        style={{
          background: "#1a1a2e",
          color: "#E8E8F0",
        }}
      >
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
