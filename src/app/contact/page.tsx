"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Compass, Send, CheckCircle2, User } from "lucide-react";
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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative min-h-[40vh] pt-16 pb-12 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hungerlandcafe.com/images/bg_4.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-cream/60 dark:bg-black/60 backdrop-blur-[0.5px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-widest uppercase text-xs font-bold"
          >
            Visit & Connect
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal"
          >
            Contact Us
          </motion.h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            
            {/* Left Contact Information Cards & Map */}
            <div className="flex flex-col gap-8">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="flex flex-col gap-6"
              >
                <motion.div variants={revealVariants} className="flex flex-col gap-1.5 mb-2">
                  <span className="text-gold font-bold tracking-widest uppercase text-xs">
                    Location & Queries
                  </span>
                  <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-espresso-charcoal">
                    Contact Information
                  </h2>
                  <div className="w-16 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#b88e4f]" />
                </motion.div>

                {/* Card 1: Address */}
                <motion.div
                  variants={revealVariants}
                  className="glass-card p-6 rounded-2xl flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-gold">Address</h3>
                    <p className="text-sm leading-relaxed text-espresso-charcoal/80 mt-1 font-semibold">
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
                      <span className="font-bold text-gold mt-1.5 inline-block">Pin Code :- 327025</span>
                    </p>
                  </div>
                </motion.div>

                {/* Card 2: Phone */}
                <motion.div
                  variants={revealVariants}
                  className="glass-card p-6 rounded-2xl flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-playfair text-lg font-bold text-gold">Phone Numbers</h3>
                    <div className="flex flex-col gap-1.5 mt-2 text-sm text-espresso-charcoal/80 font-semibold">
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
                    </div>
                  </div>
                </motion.div>

                {/* Card 3: Email */}
                <motion.div
                  variants={revealVariants}
                  className="glass-card p-6 rounded-2xl flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-gold">Emails</h3>
                    <div className="flex flex-col gap-2 mt-2 text-sm text-espresso-charcoal/80 font-semibold">
                      <p>
                        General:{" "}
                        <a href="mailto:hello@hungerlandcafe.com" className="text-gold hover:underline">
                          hello@hungerlandcafe.com
                        </a>
                      </p>
                      <p>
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
              </motion.div>

              {/* Map block */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full h-[320px] relative glass-card p-2.5 rounded-3xl border border-gold/15 shadow-xl flex flex-col justify-between"
              >
                <div className="flex-grow w-full h-[80%] rounded-2xl overflow-hidden bg-espresso-cream border border-gold/10 relative shadow-inner">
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
                <div className="p-2 flex items-center justify-between gap-4 flex-wrap">
                  <p className="text-[10px] text-espresso-charcoal/60 flex items-center gap-1.5 font-bold">
                    <Compass className="w-3.5 h-3.5 text-gold" /> RICCO, Main Road, Partapur-Banswara
                  </p>
                  <a
                    href="https://www.google.com/maps?saddr=My+Location&daddr=hunger-land-cafe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 bg-gold text-white rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 font-extrabold uppercase text-[9px] tracking-wider shadow-md shadow-gold/25"
                  >
                    Get Route
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Contact Form Card */}
            <div className="flex flex-col justify-start">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel p-10 md:p-12 rounded-3xl border border-gold/25 text-center flex flex-col items-center gap-6 shadow-xl bg-espresso-card/75"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold shadow-lg shadow-gold/10">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-espresso-charcoal tracking-wide">
                    Message Sent!
                  </h3>
                  <p className="text-espresso-charcoal/80 text-sm max-w-sm font-semibold">
                    Thank you for writing to us, <strong className="text-gold">{formData.name}</strong>. We have received your query and our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="px-6 py-3 bg-gold text-white font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-wider"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="glass-panel p-8 md:p-10 rounded-3xl border border-gold/15 shadow-xl relative bg-espresso-card/75 flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-gold font-bold tracking-widest uppercase text-xs">
                      Drop A Line
                    </span>
                    <h2 className="font-playfair text-2xl font-bold text-espresso-charcoal tracking-wide">
                      Send A Message
                    </h2>
                    <div className="w-12 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#b88e4f]" />
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                        <User className="w-4 h-4 text-gold" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-gold" /> Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your email address"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        placeholder="Query subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                        Message Description
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Detail your request or queries here..."
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-2xl border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-semibold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gold text-white font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-widest shadow-md shadow-gold/25 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                </motion.div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
