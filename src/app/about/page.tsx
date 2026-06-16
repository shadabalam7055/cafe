"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative h-[40vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://hungerlandcafe.com/images/bg_4.jpg')`
        }}
      >
        <div className="absolute inset-0 bg-espresso-black/30 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-widest uppercase text-xs font-semibold"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-white"
          >
            About Us
          </motion.h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center gap-16">
          <div className="flex flex-col gap-6 text-center">
            <span className="text-gold font-medium tracking-widest uppercase text-xs">
              Good Food..Good Mood <span className="text-lg">😊</span>
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white leading-tight">
              Taste the finest of the cuisines!
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto rounded-full shadow-[0_0_8px_#cfa86b]" />

            <div className="flex flex-col gap-6 text-foreground/80 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto mt-4 text-justify sm:text-center">
              <p>
                A perfect place for planning to hang out with your friends or family. Our menu offers a wide range of delicious food and hot and cold beverages to choose from. With everything made fresh on-site, we are known for our Milkshakes and Coffee.
              </p>
              <p>
                The interior-able decor of HungerLand Cafe is ideal Place for catching up with your friends and for indulging in a fantastic brunch. You can enjoy our delicious food at your door step. We do home delivery also.
              </p>
              <p>
                We arrange Birthday Party, Surprise Party, Kitty Party, Personal Party, Private Party, Business Meeting, Get Together everything under one roof.
              </p>
              <p>
                Order your cake from us. We have wide variety of Cake & Pastry. We provide cake for birthday, engagement, wedding anniversary, customized cake (Toys, Dolls & Photo Cake).
              </p>
            </div>

            <div className="flex justify-center mt-6">
              <Link
                href="/preorder"
                className="px-8 py-4 bg-gold text-black font-semibold rounded-full border border-gold hover:bg-transparent hover:text-gold transition-all duration-300 shadow-md shadow-gold/20"
              >
                Pre-Order Now
              </Link>
            </div>
          </div>

          {/* YouTube Video Frame Embed */}
          <div className="w-full max-w-[640px] aspect-video sm:aspect-[4/5] sm:max-w-[480px] lg:max-w-[560px] glass-card p-3 rounded-3xl border border-gold/20 shadow-2xl relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold/10 to-amber-600/10 rounded-3xl blur-xl opacity-30 pointer-events-none" />
            <div className="w-full h-full rounded-2xl overflow-hidden bg-black shadow-inner border border-gold/15 relative">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/-BsEdHkJ9go"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full min-h-[400px] sm:min-h-[480px]"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
