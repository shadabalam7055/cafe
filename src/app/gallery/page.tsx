"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { galleryData } from "@/data/gallery";

// Flatten all images for navigation
const allImages = galleryData.reduce<{ src: string; alt: string; categoryId: string }[]>(
  (acc, cat) => {
    const formatted = cat.images.map((img) => ({ ...img, categoryId: cat.id }));
    return [...acc, ...formatted];
  },
  []
);

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  // Filter images based on tab
  const displayedImages = allImages.filter(
    (img) => activeTab === "all" || img.categoryId === activeTab
  );

  const openLightbox = (imgSrc: string) => {
    const idx = allImages.findIndex((img) => img.src === imgSrc);
    if (idx !== -1) {
      setSelectedImageIdx(idx);
    }
  };

  const closeLightbox = () => {
    setSelectedImageIdx(null);
  };

  const navigatePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((prev) => (prev === 0 ? allImages.length - 1 : prev! - 1));
    }
  };

  const navigateNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((prev) => (prev === allImages.length - 1 ? 0 : prev! + 1));
    }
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
            Happy Moments
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal"
          >
            Our Gallery
          </motion.h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Tabs / Filters section */}
      <section className="py-8 bg-espresso-cream border-y border-gold/15 sticky top-[80px] z-30 shadow-md">
        <div className="container mx-auto px-6 flex items-center justify-center gap-2 overflow-x-auto scrollbar-none snap-x">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border snap-start ${
              activeTab === "all"
                ? "bg-gold border-gold text-white shadow-md shadow-gold/20"
                : "bg-transparent border-gold/20 text-espresso-charcoal/80 hover:border-gold hover:text-gold"
            }`}
          >
            All Stories
          </button>
          {galleryData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border snap-start whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gold border-gold text-white shadow-md shadow-gold/20"
                  : "bg-transparent border-gold/20 text-espresso-charcoal/80 hover:border-gold hover:text-gold"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-16 bg-transparent min-h-[50vh]">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {displayedImages.map((img) => (
                <motion.div
                  layout
                  key={img.src}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openLightbox(img.src)}
                  className="relative group aspect-square rounded-2xl overflow-hidden border border-gold/15 bg-espresso-card/50 cursor-pointer shadow-md hover:shadow-gold/10"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-espresso-card/75 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                    <div className="w-12 h-12 rounded-full border border-gold text-gold flex items-center justify-center bg-espresso-card transition-transform duration-300 scale-90 group-hover:scale-100 shadow-md">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-espresso-charcoal mt-1">
                      View Frame
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 w-screen h-screen z-50 bg-espresso-cream/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Top Close Bar */}
            <div className="absolute top-6 left-0 w-full px-8 flex justify-between items-center text-espresso-charcoal/70 z-50">
              <span className="text-xs uppercase tracking-widest font-mono text-gold font-bold">
                {selectedImageIdx + 1} / {allImages.length}
              </span>
              <button
                onClick={closeLightbox}
                className="p-2 rounded-full bg-espresso-card border border-gold/30 text-gold hover:bg-gold hover:text-white transition-all shadow-md cursor-pointer"
                aria-label="Close image display"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left navigation */}
            <button
              onClick={navigatePrev}
              className="absolute left-6 z-50 p-3 rounded-full bg-espresso-card/80 border border-gold/30 text-gold hover:bg-gold hover:text-white transition-all shadow-md cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Zoom Image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl h-[70vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full max-h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-gold/15 bg-espresso-card">
                <Image
                  src={allImages[selectedImageIdx].src}
                  alt={allImages[selectedImageIdx].alt}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            </motion.div>

            {/* Right navigation */}
            <button
              onClick={navigateNext}
              className="absolute right-6 z-50 p-3 rounded-full bg-espresso-card/80 border border-gold/30 text-gold hover:bg-gold hover:text-white transition-all shadow-md cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
