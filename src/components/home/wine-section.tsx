"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function WineSection() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-primary"
      aria-label="Wine Collection"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <AnimatedReveal variant="fade-in">
              <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                The Cellar
              </p>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.1}>
              <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-6">
                A World-Class Wine Collection
              </h2>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.2}>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our sommelier, Marie Fontaine, has curated a collection of over
                800 labels spanning the great wine regions of the world. From
                the legendary estates of Bordeaux and Burgundy to emerging
                vineyards in Oregon and New Zealand, every bottle has been
                chosen to complement our cuisine.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Join us for a guided tasting or allow Marie to craft a bespoke
                pairing for your meal—an experience that transforms dinner into
                an unforgettable journey.
              </p>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.3}>
              <Link
                href="/menu"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-full glass text-foreground hover:bg-white/10 transition-all duration-300"
              >
                View Wine Selection
              </Link>
            </AnimatedReveal>
          </div>
          <AnimatedReveal variant="slide-left" className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/wine-collection.jpg"
                alt="Aurum wine cellar collection"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
