"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Utensils, Sparkles } from "lucide-react";
import { menuData, MenuCategory, MenuItem } from "@/data/menu";
import { motion, AnimatePresence } from "framer-motion";

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter categories and items based on search query
  const filteredMenu = menuData
    .map((category) => {
      const matchingItems = category.items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...category,
        items: matchingItems,
      };
    })
    .filter(
      (category) =>
        category.items.length > 0 &&
        (selectedCategory === "all" || category.id === selectedCategory)
    );

  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative min-h-[40vh] pt-16 pb-12 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hungerlandcafe.com/images/bg_4.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-cream/88 dark:bg-black/88 backdrop-blur-[1px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <span className="text-gold tracking-widest uppercase text-xs font-bold">
            Freshly Crafted
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal">
            Our Specialties
          </h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Menu Navigation & Search bar */}
      <section className="py-8 bg-espresso-cream border-y border-gold/15 sticky top-[88px] z-30 shadow-md">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row gap-6 items-center justify-between">
          
          {/* Horizontal scrollable category list */}
          <div className="w-full md:w-auto flex items-center gap-2 overflow-x-auto pb-3 md:pb-0 scrollbar-none snap-x mask-gradient-x">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border snap-start ${
                selectedCategory === "all"
                  ? "bg-gold border-gold text-white shadow-md shadow-gold/20"
                  : "bg-transparent border-gold/20 text-espresso-charcoal/85 hover:border-gold hover:text-gold"
              }`}
            >
              All Items
            </button>
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border snap-start whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-gold border-gold text-white shadow-md shadow-gold/20"
                    : "bg-transparent border-gold/20 text-espresso-charcoal/85 hover:border-gold hover:text-gold"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-[300px] shrink-0">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 pl-11 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 text-sm focus:outline-none focus:border-gold transition-colors font-semibold shadow-inner"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-16 bg-transparent min-h-[50vh]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col gap-12">
            <AnimatePresence mode="popLayout">
              {filteredMenu.length > 0 ? (
                filteredMenu.map((category) => (
                  <motion.div
                    layout
                    key={category.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card rounded-3xl overflow-hidden border border-gold/15 shadow-md bg-espresso-card/70"
                  >
                    {/* Category Header */}
                    <div className="relative w-full h-[180px] sm:h-[220px] overflow-hidden">
                      <Image
                        src={category.image}
                        alt={category.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso-white via-espresso-white/40 to-transparent" />
                      <div className="absolute bottom-6 left-8 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shadow-sm bg-espresso-white">
                          <Utensils className="w-5 h-5" />
                        </div>
                        <h2 className="font-playfair text-3xl font-bold tracking-wide text-espresso-charcoal">
                          {category.title}
                        </h2>
                      </div>
                    </div>

                    {/* Category Items List */}
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 bg-espresso-cream/45">
                      {category.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex justify-between items-center group py-2 border-b border-gold/5"
                        >
                          <span className="font-bold text-espresso-charcoal/85 group-hover:text-gold transition-colors duration-300">
                            {item.name}
                          </span>
                          <div className="flex-grow border-b border-dotted border-gold/15 mx-3" />
                          <span className="font-mono text-gold font-bold shrink-0">
                            Rs {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold/60">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-espresso-charcoal">No dishes found</h3>
                  <p className="text-espresso-charcoal/50 max-w-sm">
                    We couldn't find any dish matching "{searchQuery}". Try searching for categories or clear the query.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
