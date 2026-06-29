"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

const dishes = [
  {
    name: "A5 Wagyu Ribeye",
    description:
      "Japanese A5 Wagyu seared to perfection with black truffle pomme purée and red wine jus.",
    price: "$185",
    image: "/images/dish-wagyu.jpg",
    badge: "Chef's Selection",
  },
  {
    name: "Butter-Poached Lobster",
    description:
      "Maine lobster tail over saffron risotto with champagne beurre blanc and charred corn.",
    price: "$78",
    image: "/images/dish-lobster.jpg",
    badge: "Signature",
  },
  {
    name: "Chocolate Soufflé",
    description:
      "Valrhona dark chocolate soufflé with crème anglaise and gold-dusted cocoa nibs.",
    price: "$22",
    image: "/images/dish-dessert.jpg",
    badge: "Must Try",
  },
];

export default function SignatureDishes() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-primary"
      aria-label="Signature Dishes"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Culinary Excellence"
          title="Signature Creations"
          subtitle="Each dish is a masterpiece, meticulously crafted by Chef Laurent Dubois using the finest seasonal ingredients from around the world."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, i) => (
            <AnimatedReveal key={dish.name} variant="fade-up" delay={i * 0.15}>
              <motion.div
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                }}
                className="group glass rounded-2xl overflow-hidden h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-gold/90 text-bg-primary backdrop-blur-sm">
                      <Star className="w-3 h-3" />
                      {dish.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-heading text-xl md:text-2xl font-semibold">
                      {dish.name}
                    </h3>
                    <span className="text-gold font-semibold text-lg whitespace-nowrap ml-4">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
