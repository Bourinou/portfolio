import type { Metadata } from "next";
import { Poppins, Press_Start_2P } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageLoadEffects from "@/components/PageLoadEffects";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: {
    template: 'PAPE Dimitri - %s',
    default: 'PAPE Dimitri - Portfolio',
  },
  description: "Portfolio de PAPE Dimitri.",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const pixel = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-pixel",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${poppins.className} ${pixel.variable}`}>
      <body>
        <Navbar />
        <PageLoadEffects />
        <main> {children} </main>
        <Footer />
        <Chat />
        <SpeedInsights />
      </body>
    </html>

  );
}
