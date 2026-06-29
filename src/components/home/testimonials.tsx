"use client";

import { Star } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

const testimonials = [
  {
    quote:
      "Aurum is not merely a restaurant—it is a revelation. Every course was a meditation on flavor, every detail impeccable. We left speechless.",
    author: "The New York Times",
    role: "Restaurant Review",
    rating: 5,
  },
  {
    quote:
      "Chef Dubois has created something truly rare: a dining experience that feels both effortlessly luxurious and deeply personal. A masterclass.",
    author: "James & Victoria Hartford",
    role: "Anniversary Dinner",
    rating: 5,
  },
  {
    quote:
      "From the amuse-bouche to the petits fours, every moment at Aurum was extraordinary. The wagyu alone is worth the journey to Manhattan.",
    author: "Bon Appétit",
    role: "Feature Story",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-secondary"
      aria-label="Testimonials"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Guest Experiences"
          title="Words That Humble Us"
          subtitle="What our guests and critics say about the Aurum experience."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <AnimatedReveal key={i} variant="fade-up" delay={i * 0.15}>
              <div className="glass rounded-2xl p-8 h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-foreground leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-semibold text-sm">{t.author}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
