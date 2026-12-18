import type { Metadata } from "next";
import { Fraunces, Outfit, Caveat } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransitionWrapper from "@/components/PageTransitionWrapper";
import GSAPAnimations from "@/components/GSAPAnimations";
import MessengerChat from "@/components/MessengerChat";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK"], variable: "--f-display" });
const body = Outfit({ subsets: ["latin"], variable: "--f-body" });
const hand = Caveat({ subsets: ["latin"], variable: "--f-hand" });

export const metadata: Metadata = {
  title: "Jada's Greens — Hydroponically Grown Lettuce · Cabuyao, Laguna",
  description: "Fresh, pesticide-free hydroponic lettuce grown in Cabuyao, Laguna. Free delivery within Gran Seville Subdivision. ₱40/pc or 3 for ₱100.",
  icons: {
    icon: "/assets/logo-circle.png",
    apple: "/assets/logo-circle.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <SmoothScroll />
        <GSAPAnimations />
        <Cursor />
        <PageTransitionWrapper />
        {children}
        <MessengerChat />
      </body>
    </html>
  );
}
