import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IoT Smart Electric Pole Safety System | 3D Simulation",
  description:
    "Interactive 3D web simulation for IoT-based smart electric pole safety and accident prevention using ESP32, sensors, GSM, and relay control. College mini project simulation.",
  keywords: [
    "IoT electric pole safety",
    "smart pole simulation",
    "ESP32 sensor system",
    "accident prevention IoT",
    "electric pole monitoring",
    "3D simulation",
  ],
  authors: [{ name: "IoT Smart Safety Project" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#080d14] text-white overflow-hidden`}>
        {children}
      </body>
    </html>
  );
}
