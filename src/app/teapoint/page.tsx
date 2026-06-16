"use client";

import Image from "next/image";
import { Phone, MessageCircle, Coffee } from "lucide-react";
import { teapointGalleryData } from "@/data/gallery";
import { motion } from "framer-motion";

export default function TeaPoint() {
  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative h-[40vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url('https://hungerlandcafe.com/images/teapoint_coffee.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-black/30 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <span className="text-gold tracking-widest uppercase text-xs font-semibold">
            HLC's Chai Ni Ketli
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-white">
            Tea Point
          </h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl text-center flex flex-col items-center gap-6">
          <span className="text-gold font-medium tracking-widest uppercase text-xs flex items-center gap-1.5">
            <Coffee className="w-4 h-4 text-gold-light" /> Tea and Coffee
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white tracking-wide">
            We know you love Tea.
          </h2>
          <div className="w-20 h-[3px] bg-gold mx-auto rounded-full shadow-[0_0_8px_#cfa86b]" />

          <div className="flex flex-col gap-5 text-foreground/80 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto mt-4">
            <p>
              Chai, it’s not just a beverage but an energy booster. It is the simplest way to strike a conversation, even with strangers.
            </p>
            <p className="font-semibold text-gold-light">
              We serve delicious tea at HLC'S CHAI NI KETLI.
            </p>
            <p>
              Indulge in deep conversations with your loved ones while having a cup of tea.
            </p>
          </div>
        </div>
      </section>

      {/* Tea Point Image Gallery */}
      <section className="py-16 bg-espresso-black/30 border-y border-gold/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teapointGalleryData.map((img, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={img.src}
                className="aspect-square relative rounded-2xl overflow-hidden border border-gold/10 bg-espresso-card/50 shadow-lg hover:border-gold/30 hover:shadow-gold/5 transition-all duration-300 group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact button for Laxmikant Ji Dave */}
      <section className="py-20 bg-transparent flex flex-col items-center justify-center gap-6">
        <div className="flex flex-col items-center text-center gap-2 max-w-md px-6">
          <h3 className="font-playfair text-xl font-bold text-white tracking-wide">
            Want to Host a Tea Event?
          </h3>
          <p className="text-sm text-foreground/60 leading-relaxed">
            Reach out directly to Laxmikant Ji Dave for special tea point catering, group bookings, or inquiries:
          </p>
        </div>
        <a
          href="tel:+916355402216"
          className="px-8 py-4 bg-gold text-black font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-widest shadow-md shadow-gold/15 flex items-center gap-2.5"
        >
          <Phone className="w-4 h-4" /> Laxmikant Ji Dave : +91-6355402216
        </a>
      </section>
    </div>
  );
}
