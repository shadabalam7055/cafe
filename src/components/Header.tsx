"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Coffee } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Pre-Order", href: "/preorder" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Tea Point", href: "/teapoint", highlight: true }
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-panel-heavy py-3 border-b border-gold/25 shadow-lg"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2 group">
          <Image
            src="https://hungerlandcafe.com/images/HungerLand%20Logo.png"
            alt="HungerLand Cafe Logo"
            width={120}
            height={100}
            className="w-[100px] h-auto object-contain transition-transform duration-500 group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium tracking-widest uppercase transition-all duration-300 ${
                  item.highlight
                    ? "px-4 py-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-black transition-colors"
                    : isActive
                    ? "text-gold gold-glow"
                    : "text-foreground/85 hover:text-gold"
                }`}
              >
                {item.label}
                {!item.highlight && isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gold rounded-full shadow-[0_0_8px_#cfa86b]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative z-50 p-2 text-foreground/80 hover:text-gold transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-0 w-screen h-screen bg-espresso-black/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 z-40 transition-transform duration-500 lg:hidden ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col items-center gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-xl font-medium tracking-widest uppercase transition-all duration-300 ${
                    item.highlight
                      ? "px-6 py-3 rounded-full border border-gold text-gold hover:bg-gold hover:text-black mt-4"
                      : isActive
                      ? "text-gold gold-glow font-semibold"
                      : "text-foreground/80 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
