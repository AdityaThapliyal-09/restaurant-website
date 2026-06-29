"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Leaf, WheatOff, MilkOff, Sparkles } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import {
  menuItems,
  menuCategories,
  type MenuCategory,
  type DietaryTag,
} from "@/lib/data/menu";

const dietaryIcons: Record<DietaryTag, { icon: typeof Leaf; label: string }> = {
  vegetarian: { icon: Leaf, label: "Vegetarian" },
  vegan: { icon: Leaf, label: "Vegan" },
  "gluten-free": { icon: WheatOff, label: "Gluten-Free" },
  "dairy-free": { icon: MilkOff, label: "Dairy-Free" },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("starters");

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="The Menu"
            title="A Culinary Journey"
            subtitle="Each dish reflects Chef Laurent's commitment to perfection — from the sourcing of every ingredient to the artistry of each plate."
          />

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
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

          {/* Menu Items */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredItems.map((item, i) => (
              <AnimatedReveal key={item.id} variant="fade-up" delay={i * 0.08}>
                <motion.div
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="group glass rounded-2xl overflow-hidden h-full"
                >
                  <div className="flex flex-col sm:flex-row h-full">
                    {item.image && (
                      <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 192px"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-heading text-lg font-semibold">
                            {item.name}
                          </h3>
                          {item.isChefRecommended && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-gold/15 text-gold">
                              <Star className="w-2.5 h-2.5" />
                              Chef&apos;s Pick
                            </span>
                          )}
                          {item.isNew && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-cream/10 text-cream">
                              <Sparkles className="w-2.5 h-2.5" />
                              New
                            </span>
                          )}
                        </div>
                        <span className="text-gold font-semibold whitespace-nowrap ml-4">
                          ${item.price}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-3">
                        {item.description}
                      </p>
                      {item.dietary && item.dietary.length > 0 && (
                        <div className="flex gap-2 flex-wrap">
                          {item.dietary.map((tag) => {
                            const { icon: Icon, label } = dietaryIcons[tag];
                            return (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 px-2 py-1 text-[10px] text-muted-foreground rounded-md bg-white/5"
                                title={label}
                              >
                                <Icon className="w-3 h-3" />
                                {label}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatedReveal>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
