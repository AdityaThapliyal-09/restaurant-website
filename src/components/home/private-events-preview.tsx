"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function PrivateEventsPreview() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Private Dining"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/private-dining.jpg"
          alt="Aurum private dining room"
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/80 to-bg-primary/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-xl">
          <AnimatedReveal variant="fade-in">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Exclusive Experiences
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.1}>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
              Private Dining
            </h2>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.2}>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Host your most memorable occasions in our exclusive private dining
              rooms. From intimate dinners for two to grand celebrations for
              fifty, every event at Aurum is tailored to perfection.
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.3}>
            <Link
              href="/private-dining"
              className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
            >
              Plan Your Event
            </Link>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
