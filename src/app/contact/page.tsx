"use client";

import { MapPin, Phone, Mail, Clock, Compass } from "lucide-react";
import { motion } from "framer-motion";

const openHours = [
  { day: "Monday - Friday", time: "11:00 am - 10:30 pm" },
  { day: "Saturday - Sunday", time: "11:00 am - 11:00 pm" }
];

export default function Contact() {
  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative h-[40vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('https://hungerlandcafe.com/images/bg_4.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-black/35 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <span className="text-gold tracking-widest uppercase text-xs font-semibold">
            Visit & Connect
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-white">
            Contact Us
          </h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Contact Information Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-1.5 mb-2">
                <span className="text-gold font-medium tracking-widest uppercase text-xs">
                  Location & Queries
                </span>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-white">
                  Contact Information
                </h2>
                <div className="w-16 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#cfa86b]" />
              </div>

              {/* Card 1: Address */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-6 rounded-2xl flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-bold text-gold">Address</h3>
                  <p className="text-sm leading-relaxed text-foreground/80 mt-1">
                    Hunger land cafe,
                    <br />
                    Opp. Bharat Gas office,
                    <br />
                    Ricco, Main Road,
                    <br />
                    Partapur-Banswara,
                    <br />
                    Teh. Garhi, Dist. Banswara (Raj.)
                    <br />
                    <span className="font-semibold text-gold-light mt-1.5 inline-block">Pin Code :- 327025</span>
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Phone */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-6 rounded-2xl flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-playfair text-lg font-bold text-gold">Phone Numbers</h3>
                  <div className="flex flex-col gap-1.5 mt-2 text-sm text-foreground/85">
                    <p className="flex justify-between items-center">
                      <span className="font-medium">HLC:</span>
                      <a href="tel:+918209008626" className="font-mono text-gold hover:underline">
                        +91-8209008626
                      </a>
                    </p>
                    <p className="flex justify-between items-center">
                      <span className="font-medium">Sunny:</span>
                      <a href="tel:+918440979633" className="font-mono text-gold hover:underline">
                        +91-8440979633
                      </a>
                    </p>
                    <p className="flex justify-between items-center">
                      <span className="font-medium">Happy:</span>
                      <a href="tel:+918890466988" className="font-mono text-gold hover:underline">
                        +91-8890466988
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Email */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6 rounded-2xl flex gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-bold text-gold">Emails</h3>
                  <div className="flex flex-col gap-2 mt-2 text-sm">
                    <p className="text-foreground/85">
                      General:{" "}
                      <a href="mailto:hello@hungerlandcafe.com" className="text-gold hover:underline">
                        hello@hungerlandcafe.com
                      </a>
                    </p>
                    <p className="text-foreground/85">
                      Careers:{" "}
                      <a
                        href="mailto:himank.dave@hungerlandcafe.com"
                        className="text-gold hover:underline break-all"
                      >
                        himank.dave@hungerlandcafe.com
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Map Wrapper */}
            <div className="lg:col-span-7 w-full min-h-[400px] lg:min-h-auto relative glass-card p-3 rounded-3xl border border-gold/15 shadow-2xl flex flex-col justify-between">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold/5 to-amber-600/5 rounded-3xl blur-xl opacity-20 pointer-events-none" />
              <div className="flex-grow w-full h-[350px] lg:h-[80%] rounded-2xl overflow-hidden bg-black border border-gold/10 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.4735506041697!2d74.18565307525381!3d23.60278619451152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396727c259b31d13%3A0x1eadbad29b61bae4!2shunger-land-cafe!5e0!3m2!1sen!2sin!4v1718556780000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              {/* Map Footer Route link */}
              <div className="p-4 flex items-center justify-between gap-4 mt-2">
                <p className="text-xs text-foreground/60 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-gold" /> Opp. Bharat Gas office, Ricco, Main Road, Partapur-Banswara
                </p>
                <a
                  href="https://www.google.com/maps?saddr=My+Location&daddr=hunger-land-cafe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-gold text-black rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 font-bold uppercase text-[10px] tracking-wider shrink-0 flex items-center gap-1.5"
                >
                  Get Route
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
