"use client";

import Link from "next/link";
import { ArrowUp, Phone, Mail, Clock, ShieldCheck, Heart } from "lucide-react";
import { useEffect, useState } from "react";

const socialLinks = [
  { icon: "fa-brands fa-whatsapp", href: "https://api.whatsapp.com/send?phone=+918209008626", label: "WhatsApp" },
  { icon: "fa-brands fa-facebook", href: "https://www.facebook.com/HLC29/", label: "Facebook" },
  { icon: "fa-brands fa-instagram", href: "https://www.instagram.com/hunger_land_cafe_/", label: "Instagram" },
  { icon: "fa-brands fa-youtube", href: "https://www.youtube.com/channel/UCaMCToXC90yglQAaZL2cTFA", label: "YouTube" }
];

const openHours = [
  { day: "Monday", time: "11:00 am - 10:30 pm" },
  { day: "Tuesday", time: "11:00 am - 10:30 pm" },
  { day: "Wednesday", time: "11:00 am - 10:30 pm" },
  { day: "Thursday", time: "11:00 am - 10:30 pm" },
  { day: "Friday", time: "11:00 am - 10:30 pm" },
  { day: "Saturday", time: "11:00 am - 11:00 pm" },
  { day: "Sunday", time: "11:00 am - 11:00 pm" }
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-espresso-cream border-t border-gold/15 pt-16 pb-24 lg:pb-12 text-foreground/85">
      {/* FontAwesome script for social icons (safe to add inside footer context) */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="flex flex-col gap-4">
          <h2 className="font-playfair text-2xl font-bold tracking-widest text-gold text-gold-gradient">
            HungerLand Cafe
          </h2>
          <p className="text-sm leading-relaxed text-foreground/70">
            Looking for some quick bites and authentic recipes in your town, HungerLand Cafe is your place.
          </p>
          <div className="flex items-center gap-4 mt-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-foreground/80 hover:text-black hover:bg-gold hover:border-gold transition-all duration-300 shadow-sm"
                aria-label={social.label}
              >
                <i className={`${social.icon} text-lg`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Open Hours */}
        <div className="flex flex-col gap-4">
          <h3 className="font-playfair text-xl font-bold tracking-wider text-gold flex items-center gap-2">
            <Clock className="w-5 h-5 text-gold-light" /> Open Hours
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-foreground/75">
            {openHours.map((hours) => (
              <li key={hours.day} className="flex justify-between border-b border-espresso-light pb-1">
                <span className="font-medium">{hours.day}</span>
                <span className="text-gold-light font-mono">{hours.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="font-playfair text-xl font-bold tracking-wider text-gold flex items-center gap-2">
            <Phone className="w-5 h-5 text-gold-light" /> Contact Us
          </h3>
          <div className="flex flex-col gap-2 text-sm text-foreground/75">
            <p className="flex justify-between items-center">
              <span>HLC:</span>
              <a href="tel:+918209008626" className="font-mono text-gold hover:underline">
                +91-8209008626
              </a>
            </p>
            <p className="flex justify-between items-center">
              <span>Sunny:</span>
              <a href="tel:+918440979633" className="font-mono text-gold hover:underline">
                +91-8440979633
              </a>
            </p>
            <p className="flex justify-between items-center">
              <span>Happy:</span>
              <a href="tel:+918890466988" className="font-mono text-gold hover:underline">
                +91-8890466988
              </a>
            </p>
            <p className="flex justify-between items-center mt-2 border-t border-espresso-light pt-2">
              <span className="flex items-center gap-1"><Mail className="w-4 h-4 text-gold-light" /> Email:</span>
              <a href="mailto:hello@hungerlandcafe.com" className="text-gold hover:underline text-xs">
                hello@hungerlandcafe.com
              </a>
            </p>
          </div>
        </div>

        {/* Support & Careers */}
        <div className="flex flex-col gap-4">
          <h3 className="font-playfair text-xl font-bold tracking-wider text-gold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold-light" /> Work & Support
          </h3>
          <p className="text-sm leading-relaxed text-foreground/70">
            For business collaborations, catering queries, work queries, or special reservations:
          </p>
          <a
            href="mailto:himank.dave@hungerlandcafe.com"
            className="text-sm text-gold hover:underline break-all"
          >
            himank.dave@hungerlandcafe.com
          </a>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gold/15 flex flex-col items-center gap-4 text-center">
        <p className="font-playfair italic text-gold-light text-lg tracking-widest">
          Thank you for Stopping By..
        </p>
        <p className="text-xs text-foreground/50 flex items-center gap-1 flex-wrap justify-center">
          <span>Copyright &copy; {currentYear} HungerLand Cafe. All rights reserved.</span>
          <span className="hidden md:inline">|</span>
          <span className="flex items-center gap-1">
            Created with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by
            <a
              href="https://www.maancreatix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline ml-1"
            >
              Maan Creatix
            </a>
          </span>
        </p>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-20 right-6 lg:bottom-8 lg:right-8 z-40 p-3 rounded-full border border-gold/40 bg-espresso-card/85 backdrop-blur-sm text-gold hover:bg-gold hover:text-espresso-white transition-all duration-300 shadow-md ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Mobile Bottom Bar (Fixed) */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full h-16 bg-espresso-cream/95 backdrop-blur-md border-t border-gold/20 grid grid-cols-3 z-40 shadow-lg">
        <a
          href="mailto:hungerlandcafe@gmail.com"
          className="flex flex-col items-center justify-center gap-1 text-xs text-foreground/75 hover:text-gold transition-colors"
        >
          <Mail className="w-5 h-5" />
          <span>Email</span>
        </a>
        <a
          href="tel:+918209008626"
          className="flex flex-col items-center justify-center gap-1 text-xs text-gold font-bold hover:text-gold-light transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-gold text-black flex items-center justify-center -mt-6 shadow-[0_0_15px_rgba(207,168,107,0.4)] transition-transform duration-300 hover:scale-105">
            <Phone className="w-5 h-5" />
          </div>
          <span>Call</span>
        </a>
        <a
          href="https://www.google.com/maps?saddr=My+Location&daddr=hunger-land-cafe"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-xs text-foreground/75 hover:text-gold transition-colors"
        >
          {/* Map marker / navigation */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>Map</span>
        </a>
      </div>
    </footer>
  );
}
