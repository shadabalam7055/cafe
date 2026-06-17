"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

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
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted ? (resolvedTheme || "light") : "light";

  const toggleTheme = () => {
    setTheme(currentTheme === "light" ? "dark" : "light");
  };

  return (
    <header
      className="fixed top-0 left-0 w-full h-[88px] z-50 bg-[var(--glass-bg-heavy)] backdrop-blur-md border-b border-[var(--glass-border-heavy)] shadow-sm flex items-center transition-colors duration-300"
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2 group">
          <Image
            src="https://hungerlandcafe.com/images/HungerLand%20Logo.png"
            alt="HungerLand Cafe Logo"
            width={120}
            height={100}
            className="w-[100px] h-auto object-contain"
            style={{ filter: "brightness(1.05) contrast(1.1) drop-shadow(0 1px 2px rgba(0,0,0,0.08))" }}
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
                className={`relative text-sm font-semibold tracking-widest uppercase transition-all duration-300 ${
                  item.highlight
                    ? "px-4 py-2 rounded-full border border-gold text-gold hover:bg-gold hover:text-espresso-white transition-colors"
                    : isActive
                    ? "text-gold gold-glow"
                    : "text-espresso-charcoal/85 hover:text-gold"
                }`}
              >
                {item.label}
                {!item.highlight && isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gold rounded-full shadow-[0_0_8px_#cfa86b]" />
                )}
              </Link>
            );
          })}

          {/* Desktop Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-gold/20 text-gold hover:border-gold/60 hover:bg-gold/5 transition-all duration-300 cursor-pointer shadow-sm flex items-center justify-center relative overflow-hidden group"
            aria-label="Toggle theme mode"
          >
            <div className="relative w-4 h-4">
              <Sun
                className={`w-4 h-4 absolute inset-0 transition-all duration-500 ease-out transform ${
                  currentTheme === "dark" ? "scale-100 rotate-0" : "scale-0 -rotate-90 opacity-0"
                }`}
              />
              <Moon
                className={`w-4 h-4 absolute inset-0 transition-all duration-500 ease-out transform ${
                  currentTheme === "light" ? "scale-100 rotate-0" : "scale-0 rotate-90 opacity-0"
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Header Controls */}
        <div className="lg:hidden flex items-center gap-4 relative z-50">
          {/* Mobile Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-gold/20 text-gold shadow-sm flex items-center justify-center cursor-pointer relative overflow-hidden group"
            aria-label="Toggle theme mode"
          >
            <div className="relative w-4.5 h-4.5">
              <Sun
                className={`w-4.5 h-4.5 absolute inset-0 transition-all duration-500 ease-out transform ${
                  currentTheme === "dark" ? "scale-100 rotate-0" : "scale-0 -rotate-90 opacity-0"
                }`}
              />
              <Moon
                className={`w-4.5 h-4.5 absolute inset-0 transition-all duration-500 ease-out transform ${
                  currentTheme === "light" ? "scale-100 rotate-0" : "scale-0 rotate-90 opacity-0"
                }`}
              />
            </div>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-espresso-charcoal/80 hover:text-gold transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-0 w-screen h-screen bg-espresso-cream/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 z-40 transition-transform duration-500 lg:hidden ${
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
                      ? "px-6 py-3 rounded-full border border-gold text-gold hover:bg-gold hover:text-espresso-white mt-4"
                      : isActive
                      ? "text-gold gold-glow font-semibold"
                      : "text-espresso-charcoal/80 hover:text-gold"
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
