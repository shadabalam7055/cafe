"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

// Animation configs
const revealVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function About() {
  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative min-h-[40vh] pt-16 pb-12 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hungerlandcafe.com/images/bg_4.jpg')`
        }}
      >
        <div className="absolute inset-0 bg-espresso-cream/88 dark:bg-black/88 backdrop-blur-[1px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-widest uppercase text-xs font-bold"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal"
          >
            About Us
          </motion.h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl flex flex-col items-center gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col gap-6 text-center"
          >
            <motion.span variants={revealVariants} className="text-gold font-bold tracking-widest uppercase text-xs">
              Good Food..Good Mood <span className="text-lg">😊</span>
            </motion.span>
            
            <motion.h2 variants={revealVariants} className="font-playfair text-3xl sm:text-4xl font-bold text-espresso-charcoal leading-tight">
              Taste the finest of the cuisines!
            </motion.h2>
            
            <motion.div variants={revealVariants} className="w-20 h-[3px] bg-gold mx-auto rounded-full shadow-[0_0_8px_#b88e4f]" />

            <motion.div 
              variants={revealVariants}
              className="flex flex-col gap-6 text-espresso-charcoal/80 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto mt-4 text-justify sm:text-center font-medium"
            >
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
            </motion.div>

            <motion.div variants={revealVariants} className="flex justify-center mt-6">
              <Link
                href="/preorder"
                className="px-8 py-4 bg-gold text-white font-semibold rounded-full border border-gold hover:bg-transparent hover:text-gold transition-all duration-300 shadow-md shadow-gold/25"
              >
                Pre-Order Now
              </Link>
            </motion.div>
          </motion.div>

          {/* YouTube Video Frame Embed */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[640px] aspect-video sm:aspect-[4/5] sm:max-w-[480px] lg:max-w-[560px] glass-card p-3 rounded-3xl border border-gold/20 shadow-2xl relative"
          >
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
          </motion.div>
        </div>
      </section>
    </div>
  );
}
