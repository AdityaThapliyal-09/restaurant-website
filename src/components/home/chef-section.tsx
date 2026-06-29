"use client";

import Image from "next/image";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function ChefSection() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-secondary"
      aria-label="The Chef"
      id="chef"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <AnimatedReveal variant="slide-right">
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery-plating.jpg"
                alt="Chef Laurent Dubois at work in the Aurum kitchen"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/40 to-transparent" />
            </div>
          </AnimatedReveal>

          {/* Content */}
          <div>
            <AnimatedReveal variant="fade-in">
              <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                The Artisan
              </p>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.1}>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-8">
                Chef Laurent Dubois
              </h2>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.2}>
              <blockquote className="text-xl md:text-2xl text-muted-foreground font-heading italic leading-relaxed mb-8 border-l-2 border-gold/40 pl-6">
                &ldquo;Cooking is not about recipes. It is about instinct,
                respect for ingredients, and the courage to let simplicity
                speak.&rdquo;
              </blockquote>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.3}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With over 25 years of culinary mastery, Chef Laurent Dubois
                  has earned two Michelin stars and the admiration of food lovers
                  worldwide. Born in Lyon, France, and trained at Le Cordon Bleu
                  Paris, his journey spans the legendary kitchens of Alain
                  Ducasse and Pierre Gagnaire.
                </p>
                <p>
                  At Aurum, Chef Dubois brings his philosophy of &ldquo;refined
                  simplicity&rdquo; to every plate—sourcing the finest seasonal
                  ingredients and transforming them into dishes that are both
                  deeply personal and universally captivating.
                </p>
              </div>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up" delay={0.4}>
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-heading font-bold text-gold">
                    25+
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Years of Excellence
                  </p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-3xl font-heading font-bold text-gold">2</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Michelin Stars
                  </p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-3xl font-heading font-bold text-gold">4</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    James Beard Awards
                  </p>
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
