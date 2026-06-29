"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const galleryImages = [
  { src: "/images/hero-dish.jpg", alt: "Signature plated dish", category: "food" },
  { src: "/images/restaurant-interior.jpg", alt: "Restaurant interior", category: "ambiance" },
  { src: "/images/dish-wagyu.jpg", alt: "A5 Wagyu Ribeye", category: "food" },
  { src: "/images/wine-collection.jpg", alt: "Wine cellar", category: "ambiance" },
  { src: "/images/dish-lobster.jpg", alt: "Butter-Poached Lobster", category: "food" },
  { src: "/images/private-dining.jpg", alt: "Private dining room", category: "ambiance" },
  { src: "/images/dish-dessert.jpg", alt: "Chocolate Soufflé", category: "food" },
  { src: "/images/gallery-plating.jpg", alt: "Chef plating", category: "kitchen" },
  { src: "/images/dish-starter.jpg", alt: "Tuna Tartare", category: "food" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "food", label: "Cuisine" },
  { id: "ambiance", label: "Ambiance" },
  { id: "kitchen", label: "Kitchen" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + filtered.length) % filtered.length : null
    );
  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filtered.length : null
    );

  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Visual Story"
            title="Gallery"
            subtitle="A glimpse into the world of Aurum — the artistry, the atmosphere, the extraordinary."
          />

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300",
                  activeCategory === cat.id
                    ? "bg-gold text-bg-primary"
                    : "glass text-muted-foreground hover:text-foreground hover:bg-card-glass-hover"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            {filtered.map((img, i) => (
              <AnimatedReveal key={`${img.src}-${i}`} variant="scale" delay={i * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                  className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative"
                  onClick={() => openLightbox(i)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${img.alt} in fullscreen`}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={600}
                    height={i % 3 === 0 ? 800 : i % 3 === 1 ? 600 : 450}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-bg-primary/0 group-hover:bg-bg-primary/20 transition-colors duration-300" />
                </motion.div>
              </AnimatedReveal>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-bg-primary/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-label="Image lightbox"
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 rounded-full glass text-foreground hover:text-gold transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 p-3 rounded-full glass text-foreground hover:text-gold transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                width={1200}
                height={800}
                className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
                sizes="100vw"
                priority
              />
              <p className="absolute bottom-4 left-4 text-sm text-cream/60 bg-bg-primary/60 px-3 py-1 rounded-lg backdrop-blur-sm">
                {filtered[lightboxIndex].alt}
              </p>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 p-3 rounded-full glass text-foreground hover:text-gold transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Counter */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-muted-foreground">
              {lightboxIndex + 1} / {filtered.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
