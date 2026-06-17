import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingIngredients from "@/components/FloatingIngredients";
import { ThemeProvider } from "@/components/ThemeProvider";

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
      className="h-full scroll-smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-espresso-white text-foreground relative selection:bg-gold selection:text-white antialiased transition-colors duration-300">
        <ThemeProvider>
          {/* Floating 3D Background */}
          <FloatingIngredients />

          {/* Smooth Scrolling Wrapper */}
          <SmoothScroll>
            <div className="min-h-screen flex flex-col relative z-10">
              {/* sticky header */}
              <Header />

              {/* main page layout content wrapper offset for solid header height */}
              <main className="flex-grow flex flex-col pt-[88px]">
                {children}
              </main>

              {/* footer element */}
              <Footer />
            </div>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
