"use client";

import { Award, Star, Wine, Utensils } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

const awards = [
  {
    icon: Star,
    title: "2 Michelin Stars",
    description: "Awarded for exceptional cuisine and artistry",
    year: "Since 2020",
  },
  {
    icon: Award,
    title: "James Beard Award",
    description: "Best New Restaurant & Outstanding Chef",
    year: "2019, 2021, 2022, 2023",
  },
  {
    icon: Wine,
    title: "Wine Spectator",
    description: "Grand Award for our world-class wine program",
    year: "Since 2019",
  },
  {
    icon: Utensils,
    title: "World's 50 Best",
    description: "Recognized among the finest restaurants globally",
    year: "#23 in 2024",
  },
];

export default function AwardsSection() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-primary"
      aria-label="Awards & Recognition"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Recognition"
          title="Awards & Accolades"
          subtitle="Our commitment to excellence has been honored by the world's most prestigious culinary institutions."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, i) => (
            <AnimatedReveal key={award.title} variant="fade-up" delay={i * 0.1}>
              <div className="glass rounded-2xl p-8 text-center h-full hover:bg-card-glass-hover transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold/10 text-gold mb-6">
                  <award.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {award.description}
                </p>
                <p className="text-xs text-gold font-semibold">{award.year}</p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
