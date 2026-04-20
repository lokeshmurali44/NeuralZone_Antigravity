import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neuralzome — Autonomous Field Intelligence",
  description: "Neuralzome builds autonomous field robots designed to mow, clear, and operate across steep, rugged agricultural environments.",
  keywords: "autonomous robots, agricultural autonomy, Mowack Pro, Mowack Lite, field robotics",
  openGraph: {
    title: "Neuralzome — Autonomous Field Intelligence",
    description: "Rugged autonomous machines that operate where conventional equipment fails.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
