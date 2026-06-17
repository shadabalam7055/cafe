"use client";

import Image from "next/image";
import { Phone, MessageCircle, Coffee } from "lucide-react";
import { teapointGalleryData } from "@/data/gallery";
import { motion } from "framer-motion";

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

export default function TeaPoint() {
  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative min-h-[40vh] pt-16 pb-12 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hungerlandcafe.com/images/teapoint_coffee.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-cream/60 dark:bg-black/60 backdrop-blur-[0.5px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-widest uppercase text-xs font-bold"
          >
            HLC's Chai Ni Ketli
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal"
          >
            Tea Point
          </motion.h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl text-center flex flex-col items-center gap-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col items-center gap-6"
          >
            <motion.span variants={revealVariants} className="text-gold font-medium tracking-widest uppercase text-xs flex items-center gap-1.5 font-bold">
              <Coffee className="w-4 h-4 text-gold" /> Tea and Coffee
            </motion.span>
            <motion.h2 variants={revealVariants} className="font-playfair text-3xl sm:text-4xl font-bold text-espresso-charcoal tracking-wide">
              We know you love Tea.
            </motion.h2>
            <motion.div variants={revealVariants} className="w-20 h-[3px] bg-gold mx-auto rounded-full shadow-[0_0_8px_#b88e4f]" />

            <motion.div variants={revealVariants} className="flex flex-col gap-5 text-espresso-charcoal/80 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto mt-4 font-medium">
              <p>
                Chai, it’s not just a beverage but an energy booster. It is the simplest way to strike a conversation, even with strangers.
              </p>
              <p className="font-semibold text-gold text-lg">
                We serve delicious tea at HLC'S CHAI NI KETLI.
              </p>
              <p>
                Indulge in deep conversations with your loved ones while having a cup of tea.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tea Point Image Gallery */}
      <section className="py-16 bg-espresso-cream/80 border-y border-gold/10 backdrop-blur-md">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teapointGalleryData.map((img, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={img.src}
                className="aspect-square relative rounded-2xl overflow-hidden border border-gold/15 bg-espresso-card/50 shadow-md hover:border-gold/30 hover:shadow-gold/10 transition-all duration-300 group cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-espresso-card/75 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-espresso-charcoal border border-gold/25 px-4 py-2 rounded-full bg-espresso-card shadow-sm">
                    Chai ni Ketli
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact button for Laxmikant Ji Dave */}
      <section className="py-20 bg-transparent flex flex-col items-center justify-center gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center gap-4 max-w-md px-6"
        >
          <h3 className="font-playfair text-xl sm:text-2xl font-bold text-espresso-charcoal tracking-wide">
            Want to Host a Tea Event?
          </h3>
          <p className="text-sm text-espresso-charcoal/65 leading-relaxed font-medium">
            Reach out directly to Laxmikant Ji Dave for special tea point catering, group bookings, or inquiries:
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="tel:+916355402216"
            className="px-8 py-4 bg-gold text-white font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-widest shadow-md shadow-gold/25 flex items-center gap-2.5"
          >
            <Phone className="w-4 h-4" /> Laxmikant Ji Dave : +91-6355402216
          </a>
        </motion.div>
      </section>
    </div>
  );
}
