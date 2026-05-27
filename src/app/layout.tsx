import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RashiApp — Your Celestial Guide & Astrological Birth Chart",
  description: "Explore your cosmic blueprint with RashiApp. Discover daily personalized horoscopes, calculate your natal birth chart, and analyze relationship compatibility.",
  keywords: ["astrology", "horoscope", "natal chart", "zodiac", "scorpio", "compatibility", "synastry", "celestial guide"],
  authors: [{ name: "RashiApp Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col custom-scrollbar text-zinc-100 bg-[#060609]">
        {children}
      </body>
    </html>
  );
}
