import type { Metadata } from "next";
import Image from "next/image";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story of AURUM, Chef Laurent Dubois, and our philosophy of refined simplicity in the heart of Manhattan.",
};

const timeline = [
  {
    year: "2016",
    title: "The Vision",
    description:
      "Chef Laurent Dubois envisions a restaurant where French technique meets New York energy — a place where every meal is an event.",
  },
  {
    year: "2018",
    title: "AURUM Opens",
    description:
      "Doors open at 243 West 28th Street. Within three months, every seat is booked weeks in advance.",
  },
  {
    year: "2019",
    title: "First James Beard Award",
    description:
      'Named "Best New Restaurant" — a validation of our relentless pursuit of excellence.',
  },
  {
    year: "2020",
    title: "Michelin Stars",
    description:
      "Awarded two Michelin stars in a single year, recognizing our cuisine as exceptional and worth a detour.",
  },
  {
    year: "2024",
    title: "World Recognition",
    description:
      "Named #23 on The World's 50 Best Restaurants list. Our team grows, our ambitions grow with them.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/restaurant-interior.jpg"
            alt="AURUM restaurant interior"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/90 to-bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedReveal variant="fade-in">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Our Story
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="blur" delay={0.1}>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6">
              A Legacy of Excellence
            </h1>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Aurum was born from a singular belief: that a meal can be
              transformative. Not just nourishment, but art. Not just flavor,
              but memory.
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* Chef Story */}
      <section className="py-24 md:py-32 bg-bg-secondary" id="chef">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedReveal variant="slide-right">
              <div className="relative aspect-[3/4] max-w-lg mx-auto lg:mx-0 rounded-2xl overflow-hidden">
                <Image
                  src="/images/gallery-plating.jpg"
                  alt="Chef Laurent Dubois plating a dish"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </AnimatedReveal>
            <div>
              <AnimatedReveal variant="fade-in">
                <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                  The Chef
                </p>
              </AnimatedReveal>
              <AnimatedReveal variant="fade-up" delay={0.1}>
                <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-6">
                  Laurent Dubois
                </h2>
              </AnimatedReveal>
              <AnimatedReveal variant="fade-up" delay={0.2}>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Born in Lyon, the gastronomic heart of France, Laurent
                    Dubois grew up in his grandmother&apos;s kitchen, where he
                    learned that the best cooking begins with love and the best
                    ingredients. At 16, he entered Le Cordon Bleu Paris. By 22,
                    he was working under Alain Ducasse.
                  </p>
                  <p>
                    His decade-long journey through the world&apos;s greatest
                    kitchens — from Ducasse in Monaco to Pierre Gagnaire in
                    Paris to Nobu in Tokyo — forged a unique culinary voice that
                    blends French precision with global inspiration.
                  </p>
                  <p>
                    In 2018, Chef Dubois realized his lifelong dream: Aurum, a
                    restaurant where every plate tells a story, every evening
                    unfolds like a narrative, and every guest leaves having
                    experienced something extraordinary.
                  </p>
                </div>
              </AnimatedReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32 bg-bg-primary" id="philosophy">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Philosophy"
            title="Refined Simplicity"
            subtitle="We believe in the power of restraint. The fewer the ingredients, the more each one must shine."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Seasonal Truth",
                desc: "Our menu is a living document, rewritten by the seasons. We never force an ingredient out of its moment. What the earth offers, we celebrate.",
              },
              {
                title: "Artisan Sourcing",
                desc: "Every ingredient has a provenance. We visit our farms, know our fishermen by name, and choose purveyors who share our obsession with quality.",
              },
              {
                title: "Culinary Courage",
                desc: "True luxury isn't excess — it's confidence. The courage to serve three ingredients on a plate and make them unforgettable.",
              },
            ].map((item, i) => (
              <AnimatedReveal key={item.title} variant="fade-up" delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 h-full">
                  <h3 className="font-heading text-xl font-semibold mb-3 text-gold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 bg-bg-secondary">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Our Journey"
            title="Milestones"
          />
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <AnimatedReveal key={item.year} variant="fade-up" delay={i * 0.1}>
                  <div className="relative flex items-start gap-8 md:gap-0">
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold -translate-x-1.5 mt-1.5 z-10" />

                    {/* Content */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"}`}>
                      <span className="text-gold font-heading text-2xl font-bold">
                        {item.year}
                      </span>
                      <h3 className="font-heading text-xl font-semibold mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimatedReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
