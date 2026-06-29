"use client";

import Image from "next/image";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function PhilosophySection() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Our Philosophy"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/restaurant-interior.jpg"
          alt="Aurum restaurant interior"
          fill
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/90 to-bg-primary" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <AnimatedReveal variant="fade-in">
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Our Philosophy
          </p>
        </AnimatedReveal>
        <AnimatedReveal variant="blur" delay={0.1}>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-8">
            Every Ingredient Tells a Story
          </h2>
        </AnimatedReveal>
        <AnimatedReveal variant="fade-up" delay={0.2}>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
            At Aurum, we believe that extraordinary dining begins long before a
            plate reaches the table. It starts in the soil of small family
            farms, in the cold waters of sustainable fisheries, and in the hands
            of artisans who share our obsession with quality.
          </p>
        </AnimatedReveal>
        <AnimatedReveal variant="fade-up" delay={0.3}>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Our menu changes with the seasons because nature, not trends,
            dictates what we serve. We forge direct relationships with our
            purveyors—farmers we visit, fishermen we trust, and foragers who
            understand the fleeting beauty of what the earth provides.
          </p>
        </AnimatedReveal>
        <AnimatedReveal variant="fade-up" delay={0.4}>
          <div className="mt-12 flex items-center justify-center gap-8 sm:gap-12 text-center flex-wrap">
            <div>
              <p className="text-4xl font-heading font-bold text-gold">40+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Local Farm Partners
              </p>
            </div>
            <div className="w-px h-16 bg-border hidden sm:block" />
            <div>
              <p className="text-4xl font-heading font-bold text-gold">100%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Seasonal Ingredients
              </p>
            </div>
            <div className="w-px h-16 bg-border hidden sm:block" />
            <div>
              <p className="text-4xl font-heading font-bold text-gold">Zero</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Food Waste Goal
              </p>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
