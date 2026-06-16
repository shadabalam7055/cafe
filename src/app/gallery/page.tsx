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
        className="relative h-[40vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('https://hungerlandcafe.com/images/bg_4.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-black/35 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <span className="text-gold tracking-widest uppercase text-xs font-semibold">
            Happy Moments
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-white">
            Our Gallery
          </h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Tabs / Filters section */}
      <section className="py-10 bg-espresso-black/30 border-y border-gold/10 sticky top-16 z-30 backdrop-blur-md">
        <div className="container mx-auto px-6 flex items-center justify-center gap-2 overflow-x-auto scrollbar-none snap-x">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border snap-start ${
              activeTab === "all"
                ? "bg-gold border-gold text-black shadow-md shadow-gold/15"
                : "bg-transparent border-gold/15 text-foreground/80 hover:border-gold hover:text-gold"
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
                  ? "bg-gold border-gold text-black shadow-md shadow-gold/15"
                  : "bg-transparent border-gold/15 text-foreground/80 hover:border-gold hover:text-gold"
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
                  className="relative group aspect-square rounded-2xl overflow-hidden border border-gold/10 bg-espresso-card/50 cursor-pointer shadow-lg hover:shadow-gold/10 shadow-black/50"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-espresso-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                    <div className="w-12 h-12 rounded-full border border-gold text-gold flex items-center justify-center bg-espresso-black/85 transition-transform duration-300 scale-90 group-hover:scale-100 shadow-md">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-light mt-1">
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
            className="fixed inset-0 w-screen h-screen z-50 bg-black/95 flex items-center justify-center p-6"
          >
            {/* Top Close Bar */}
            <div className="absolute top-6 left-0 w-full px-8 flex justify-between items-center text-foreground/50 z-50">
              <span className="text-xs uppercase tracking-widest font-mono text-gold-light">
                {selectedImageIdx + 1} / {allImages.length}
              </span>
              <button
                onClick={closeLightbox}
                className="p-2 rounded-full bg-espresso-card border border-gold/25 text-gold hover:bg-gold hover:text-black transition-all"
                aria-label="Close image display"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left navigation */}
            <button
              onClick={navigatePrev}
              className="absolute left-6 z-50 p-3 rounded-full bg-espresso-card/80 border border-gold/25 text-gold hover:bg-gold hover:text-black transition-all"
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
              <div className="relative w-full h-full max-h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-gold/20 bg-espresso">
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
              className="absolute right-6 z-50 p-3 rounded-full bg-espresso-card/80 border border-gold/25 text-gold hover:bg-gold hover:text-black transition-all"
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
