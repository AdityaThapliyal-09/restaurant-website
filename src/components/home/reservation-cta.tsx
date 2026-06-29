"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function ReservationCTA() {
  return (
    <section
      className="py-24 md:py-32 bg-bg-primary"
      aria-label="Make a Reservation"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <AnimatedReveal variant="fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-8">
            <div className="w-3 h-3 rounded-full bg-gold animate-pulse-soft" />
          </div>
        </AnimatedReveal>
        <AnimatedReveal variant="blur" delay={0.1}>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Your Table Awaits
          </h2>
        </AnimatedReveal>
        <AnimatedReveal variant="fade-up" delay={0.2}>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
            Join us for an evening of extraordinary cuisine, impeccable service,
            and memories that linger long after the last course.
          </p>
        </AnimatedReveal>
        <AnimatedReveal variant="scale" delay={0.3}>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/reservations"
              className="inline-flex items-center px-10 py-5 text-lg font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]"
            >
              Reserve Your Experience
            </Link>
          </motion.div>
        </AnimatedReveal>
        <AnimatedReveal variant="fade-in" delay={0.5}>
          <p className="mt-6 text-sm text-muted-foreground">
            Or call us at{" "}
            <a
              href="tel:+12125551234"
              className="text-gold hover:text-gold-light transition-colors"
            >
              (212) 555-1234
            </a>
          </p>
        </AnimatedReveal>
      </div>
    </section>
  );
}
