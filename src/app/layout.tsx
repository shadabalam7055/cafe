import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingIngredients from "@/components/FloatingIngredients";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "HungerLand Cafe - A Junction For Junkies",
  description: "Experience premium dining, milkshakes, pizza, burgers, mocktails, and traditional tea brewing in Banswara. Pre-order online to save time and enjoy our great vibes!",
  icons: {
    icon: "https://hungerlandcafe.com/images/HungerLand%20Logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-espresso-black text-foreground relative selection:bg-gold selection:text-black antialiased">
        {/* Floating 3D Background */}
        <FloatingIngredients />

        {/* Smooth Scrolling Wrapper */}
        <SmoothScroll>
          <div className="min-h-screen flex flex-col relative z-10">
            {/* sticky header */}
            <Header />

            {/* main page layout content wrapper */}
            <main className="flex-grow flex flex-col">
              {children}
            </main>

            {/* footer element */}
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
