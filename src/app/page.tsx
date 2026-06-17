"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Utensils,
  Award,
  Users,
  Calendar,
  Quote,
  ArrowRight,
  ExternalLink,
  PenSquare,
  Sparkle
} from "lucide-react";

// Banners static list
const banners = [
  {
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/banner/06eeca9517cac87f274fe8cec6e28e9f.jpeg",
    title: "Good Food, Great Vibes, Unforgettable Moments!",
    btnText: "Book A Pre-Order",
    btnLink: "/preorder",
    thumbs: [
      { name: "Special", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/f2eb0cb49505d1956e3b0688fd35f636.jpg" },
      { name: "Burger", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/722dbcff7648657f799e501dbef4e77e.jpg" },
      { name: "Momos", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/49c8583608de42288fff89b4d69e05b6.png" }
    ]
  },
  {
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/banner/121439bccff63d431e243bb15b01232d.jpeg",
    title: "Taste the finest of cuisines..!",
    btnText: "Contact Us",
    btnLink: "/contact",
    thumbs: [
      { name: "Indian", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/eb99a4c35280f81f366909505bdd1dea.jpg" },
      { name: "Chinese Special & Rolls", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/996daa4a8aca5f6007adeb4dfa637704.jpg" },
      { name: "Burger", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/722dbcff7648657f799e501dbef4e77e.jpg" }
    ]
  },
  {
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/banner/5e00307f13911ec18de59afda8c706b8.jpeg",
    title: "A feast for your taste buds and your Instagram Feed.",
    btnText: "Book A Pre-Order",
    btnLink: "/preorder",
    thumbs: [
      { name: "Premium Shakes", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e4b63ffeb961482f7f7063b7505aef0f.jpg" },
      { name: "Shakes", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/6cfa168a5c6f739512e29f63c64bd2c3.png" },
      { name: "South Indian", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/dfbceda1feb763535598c3082ca6809c.jpg" }
    ]
  },
  {
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/banner/f37d47025fa3cff2bd89e6b63228fa14.jpeg",
    title: "Art on the walls, magic on your plate",
    btnText: "Contact Us",
    btnLink: "/contact",
    thumbs: [
      { name: "South Indian", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/dfbceda1feb763535598c3082ca6809c.jpg" },
      { name: "Premium Shakes", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e4b63ffeb961482f7f7063b7505aef0f.jpg" },
      { name: "Pizza", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e6850d8a3e7c1026c82e1d56b6cb1156.jpg" }
    ]
  },
  {
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/banner/a9785fe5cb2b9571e100f5b5393c6bbe.jpeg",
    title: "Because every bite deserves a picture-perfect setting",
    btnText: "Book A Pre-Order",
    btnLink: "/preorder",
    thumbs: [
      { name: "Desserts", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/f3f1ed8f5965ae5cc42c67ec172c0b6d.png" },
      { name: "Pizza", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e6850d8a3e7c1026c82e1d56b6cb1156.jpg" },
      { name: "Sandwich", src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/6df9e297e03e8ce35649a71555066d5c.jpg" }
    ]
  }
];

// Stats list
const stats = [
  { icon: Award, value: 3, suffix: "+", label: "Years of Experience" },
  { icon: Users, value: 10000, suffix: "+", label: "Happy Customers" },
  { icon: Utensils, value: 150, suffix: "+", label: "Dishes Served" },
  { icon: Calendar, value: 1000, suffix: "+", label: "Working Days" }
];

// Testimonials
const reviews = [
  {
    name: "Gourav Gandhi",
    role: "Happy Customer",
    text: "The Hunger Land Cafe is, according to me, the best café in Banswara and its surrounding area. I have been here 5 to 6 times. The quality of the food here is excellent. The location and seating area of ​​the café is also good. Rates are also perfect according to the taste. By the way, all the food is good here but (HLC SPECIAL PIZZA) should definitely try once."
  },
  {
    name: "Pavitra Doshi",
    role: "Local Guide",
    text: "Best cafe in the locality. Quality of food is great and the place is actually very nice and trendy."
  },
  {
    name: "Himank Dave",
    role: "Happy Customer",
    text: "Good Place Visit With Your Family And Enjoy Food With Coffee And Shake's."
  },
  {
    name: "Anant Panchal",
    role: "Food Critic",
    text: "I have not eaten any pizza in this budget price with this taste, sweetcorn pizza is truely delicious and yumm. The cold coffe taste and fragrance is amazing. This cafe is best in the area."
  },
  {
    name: "Vidit Solanki",
    role: "Regular Visitor",
    text: "Good place to come with friends and family to have fast food and beverages."
  }
];

// Highlight menu item categories
const featuredMenu = [
  {
    category: "Quick Bites",
    items: [
      { name: "Simply French Fries", price: "Rs 80" },
      { name: "Peri Peri French Fries", price: "Rs 100" },
      { name: "Cheesy French Fries", price: "Rs 120" }
    ]
  },
  {
    category: "Burger",
    items: [
      { name: "Spinach Aloo Tikki Burger", price: "Rs 90" },
      { name: "Veggies Burger", price: "Rs 120" },
      { name: "Spicy Tandoori Burger", price: "Rs 140" }
    ]
  },
  {
    category: "Special",
    items: [
      { name: "Spicy Tadka Maggi", price: "Rs 80" },
      { name: "Firangi Maggi", price: "Rs 120" },
      { name: "Creamy & Mix Sauce Pasta", price: "Rs 140" }
    ]
  }
];

// Scroll animation variants
const textRevealVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  }
};

const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-mono text-4xl lg:text-5xl font-extrabold text-gold text-gold-gradient">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeReview, setActiveReview] = useState(0);

  // Auto rotate hero slide
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 7000);
    return () => clearInterval(slideTimer);
  }, []);

  // Auto rotate reviews
  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(reviewTimer);
  }, []);

  return (
    <div className="relative z-10 w-full overflow-hidden">
      
      {/* SECTION 1: HERO SLIDER WITH DYNAMIC IMAGE BACKGROUND */}
      <section className="relative min-h-[calc(100vh-88px)] flex items-center justify-center pt-8 pb-16 lg:pt-12 lg:pb-16">
        
        {/* Dynamic Image Background with Frosted Overlay */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={banners[activeSlide].image}
                alt="Banner Backdrop"
                fill
                className="object-cover"
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-espresso-white/88 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column Text with Scroll Reveal transform */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainerVariants}
            className="lg:col-span-7 flex flex-col items-start gap-6"
          >
            <motion.span 
              variants={textRevealVariants}
              className="text-gold font-bold tracking-widest uppercase text-xs border-l-2 border-gold pl-3"
            >
              A Junction For Junkies
            </motion.span>
            
            <motion.h1 
              variants={textRevealVariants}
              className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-espresso-charcoal"
            >
              {banners[activeSlide].title}
            </motion.h1>
            
            <motion.p 
              variants={textRevealVariants}
              className="text-espresso-charcoal/80 text-lg max-w-lg font-medium"
            >
              Experience Banswara's finest culinary junction, redesigned exactly for premium vibes and light visual comfort.
            </motion.p>

            <motion.div
              variants={textRevealVariants}
              className="flex flex-wrap items-center gap-4 mt-2"
            >
              <Link
                href={banners[activeSlide].btnLink}
                className="px-8 py-4 bg-gold text-white font-semibold rounded-full border border-gold hover:bg-transparent hover:text-gold transition-all duration-300 shadow-md shadow-gold/25"
              >
                {banners[activeSlide].btnText}
              </Link>
              <Link
                href="/menu"
                className="px-8 py-4 bg-transparent text-espresso-charcoal font-semibold rounded-full border border-espresso-charcoal/30 hover:border-gold hover:text-gold transition-all duration-300"
              >
                Explore Menu
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Slide card display */}
          <div className="lg:col-span-5 relative w-full h-[380px] sm:h-[450px] flex items-center justify-center">
            {/* Background glowing rings */}
            <div className="absolute w-[300px] h-[300px] rounded-full border border-gold/10 animate-pulse z-0" />
            <div className="absolute w-[400px] h-[400px] rounded-full border border-gold/5 z-0" />

            <div className="relative z-10 w-full max-w-[400px] h-full glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col">
              <div className="relative w-full h-[65%] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={banners[activeSlide].image}
                      alt="Slider Food Banner"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-cream/90 via-transparent to-transparent opacity-80" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider thumbs */}
              <div className="p-5 flex-grow flex flex-col justify-between bg-espresso-card/95">
                <div className="flex items-center gap-3 justify-center">
                  {banners[activeSlide].thumbs.map((thumb) => (
                    <div
                      key={thumb.name}
                      className="flex flex-col items-center gap-1.5 flex-1"
                    >
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/20 shadow-sm bg-espresso-cream">
                        <Image
                          src={thumb.src}
                          alt={thumb.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-espresso-charcoal/75 font-semibold text-center truncate w-full">
                        {thumb.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Slides navigation dots */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  <button
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length)
                    }
                    className="p-1 rounded-full border border-gold/20 text-gold hover:bg-gold hover:text-white transition-all"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {banners.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeSlide === index ? "w-6 bg-gold" : "w-1.5 bg-espresso-charcoal/20"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveSlide((prev) => (prev + 1) % banners.length)}
                    className="p-1 rounded-full border border-gold/20 text-gold hover:bg-gold hover:text-white transition-all"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WELCOME ABOUT WITH FULL ABOUT IMAGE BACKGROUND */}
      <section className="py-28 relative z-10">
        
        {/* Full Image Backdrop with light frosted glass panel overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hungerlandcafe.com/images/hardik_final.jpg"
            alt="About Background Backdrop"
            fill
            className="object-cover opacity-10 filter blur-[1px]"
            unoptimized
          />
          <div className="absolute inset-0 bg-espresso-white/90" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Image with Parallax Depth frame */}
            <div className="relative w-full h-[500px] flex items-center justify-center">
              <div className="absolute inset-4 rounded-3xl border border-gold/30 translate-x-3 translate-y-3 z-0" />
              <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-gold/15 bg-espresso-cream">
                <Image
                  src="https://hungerlandcafe.com/images/hardik_final.jpg"
                  alt="Welcome to HungerLand Cafe"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  unoptimized
                />
              </div>
            </div>

            {/* Right content with scroll reveal transform */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainerVariants}
              className="flex flex-col gap-8"
            >
              <motion.div variants={textRevealVariants} className="flex flex-col gap-2">
                <span className="text-gold font-bold tracking-widest uppercase text-xs">
                  Est. 3 Years Ago
                </span>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-espresso-charcoal">
                  Welcome to HungerLand Cafe
                </h2>
                <div className="w-20 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#b88e4f]" />
              </motion.div>

              {/* Vision & Mission Cards */}
              <div className="flex flex-col gap-6">
                <motion.div variants={textRevealVariants} className="glass-card p-6 rounded-2xl flex gap-4 border border-gold/15 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-gold/5 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Sparkle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-espresso-charcoal">Our Vision</h3>
                    <p className="text-sm leading-relaxed text-espresso-charcoal/85 mt-1">
                      Turned our dreams into our mission and our vision into our reality our Cafe@Hunger Land Cafe.
                    </p>
                    <p className="text-xs italic text-gold font-semibold mt-1.5 flex items-center gap-1">
                      #Dreamcometrue. Leaving a bit of sparkle wherever we go ⭐
                    </p>
                  </div>
                </motion.div>

                <motion.div variants={textRevealVariants} className="glass-card p-6 rounded-2xl flex gap-4 border border-gold/15 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-gold/5 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-espresso-charcoal">Our Mission</h3>
                    <p className="text-sm leading-relaxed text-espresso-charcoal/85 mt-1">
                      We believe in quality and deliver the same.
                    </p>
                    <p className="text-xs italic text-gold font-semibold mt-1.5">
                      OUR MISSION is to serve everyone better than anyone else.
                    </p>
                  </div>
                </motion.div>
              </div>

              <motion.div variants={textRevealVariants}>
                <Link
                  href="/about"
                  className="inline-flex px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-full items-center gap-2 font-semibold uppercase text-xs tracking-wider"
                >
                  Read Our Full Story <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 3: STAT COUNTERS WITH BG_4 IMAGE BACKGROUND */}
      <section className="relative py-24 z-10">
        
        {/* Full Parallax Image backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hungerlandcafe.com/images/bg_4.jpg"
            alt="Stats Section Backdrop"
            fill
            className="object-cover"
            unoptimized
          />
          {/* Champagne Glass overlay */}
          <div className="absolute inset-0 bg-espresso-cream/85 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 max-w-5xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainerVariants}
            className="glass-panel py-12 px-6 md:px-12 rounded-3xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center shadow-xl border border-gold/15"
          >
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div variants={textRevealVariants} key={idx} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-espresso-card border border-gold/30 flex items-center justify-center text-gold mb-2 shadow-sm">
                    <IconComp className="w-6 h-6 text-gold" />
                  </div>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                  <span className="text-xs uppercase tracking-widest text-espresso-charcoal/70 mt-1 font-bold">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: OUR SPECIALITIES WITH BG_4 DUST/FOOD BACKGROUND */}
      <section className="py-28 relative z-10">
        
        {/* Full Image Backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hungerlandcafe.com/images/bg_4.jpg"
            alt="Menu Backdrop"
            fill
            className="object-cover opacity-65"
            unoptimized
          />
          <div className="absolute inset-0 bg-espresso-white/90 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainerVariants}
            className="flex flex-col items-center gap-2 text-center mb-16"
          >
            <motion.span variants={textRevealVariants} className="text-gold font-bold tracking-widest uppercase text-xs">
              Specialities
            </motion.span>
            <motion.h2 variants={textRevealVariants} className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-espresso-charcoal">
              Our Menu Highlight
            </motion.h2>
            <motion.div variants={textRevealVariants} className="w-24 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#b88e4f]" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredMenu.map((cat, idx) => {
              const catImages = [
                "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/2dec28ee5e71d6596961e94f27d7ea86.jpg",
                "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/722dbcff7648657f799e501dbef4e77e.jpg",
                "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/f2eb0cb49505d1956e3b0688fd35f636.jpg"
              ];
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, delay: idx * 0.15 }}
                  key={idx} 
                  className="glass-card rounded-2xl overflow-hidden flex flex-col h-full border border-gold/15 shadow-md"
                >
                  <div className="relative w-full h-[180px] overflow-hidden">
                    <Image
                      src={catImages[idx]}
                      alt={cat.category}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso-white via-espresso-white/80 to-transparent" />
                    <h3 className="absolute bottom-4 left-6 font-playfair text-2xl font-bold text-espresso-charcoal tracking-wide">
                      {cat.category}
                    </h3>
                  </div>
                  <div className="p-6 flex-grow flex flex-col gap-4 bg-espresso-card/50">
                    {cat.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex justify-between items-center border-b border-gold/5 pb-2">
                        <span className="font-semibold text-sm text-espresso-charcoal/85">{item.name}</span>
                        <span className="font-mono text-gold text-sm font-bold">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Link
              href="/menu"
              className="px-8 py-3.5 bg-transparent border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-full font-bold uppercase text-xs tracking-widest shadow-sm"
            >
              View Full Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: CUSTOMER REVIEWS WITH BG_5 IMAGE BACKGROUND */}
      <section className="relative py-28 z-10 border-t border-gold/10">
        
        {/* Full Image Background Backdrop */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hungerlandcafe.com/images/bg_5.jpg"
            alt="Testimonials Backdrop"
            fill
            className="object-cover opacity-65"
            unoptimized
          />
          {/* Frosted Champagne overlay */}
          <div className="absolute inset-0 bg-espresso-cream/88 backdrop-blur-[1px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainerVariants}
            className="flex flex-col items-center gap-2 text-center mb-12"
          >
            <motion.span variants={textRevealVariants} className="text-gold font-bold tracking-widest uppercase text-xs">
              Happy Moments
            </motion.span>
            <motion.h2 variants={textRevealVariants} className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-espresso-charcoal">
              Our Customers Love Us
            </motion.h2>
            <motion.div variants={textRevealVariants} className="w-24 h-[3px] bg-gold rounded-full shadow-[0_0_8px_#b88e4f]" />
          </motion.div>

          <div className="max-w-3xl mx-auto glass-card p-8 md:p-12 rounded-3xl relative border border-gold/20 shadow-xl">
            <div className="absolute top-6 left-6 text-gold/10">
              <Quote className="w-16 h-16 shrink-0" />
            </div>

            <div className="relative z-10 min-h-[160px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-4 text-center"
                >
                  <p className="text-espresso-charcoal/85 text-base md:text-lg italic leading-relaxed">
                    "{reviews[activeReview].text}"
                  </p>
                  <div>
                    <h4 className="font-playfair font-bold text-lg text-gold">
                      - {reviews[activeReview].name}
                    </h4>
                    <span className="text-xs uppercase tracking-widest text-espresso-charcoal/50 font-semibold">
                      {reviews[activeReview].role}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Review Buttons Links */}
              <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-gold/10 flex-wrap">
                <a
                  href="https://g.page/hunger-land-cafe/review?gm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
                >
                  <PenSquare className="w-4 h-4" /> Write Review
                </a>
                <a
                  href="https://www.google.com/search?q=hungerland+cafe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> Read More
                </a>
              </div>

              {/* Slider indicators */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveReview(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeReview === index ? "w-6 bg-gold" : "w-1.5 bg-espresso-charcoal/20"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
