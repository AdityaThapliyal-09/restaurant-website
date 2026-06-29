import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Users, Utensils, Music, Wine, Star } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Private Dining",
  description:
    "Host extraordinary private events at AURUM. From intimate dinners to grand celebrations, our exclusive spaces and bespoke menus create unforgettable experiences.",
};

const rooms = [
  {
    name: "The Gold Room",
    capacity: "2–12 guests",
    description:
      "An intimate space for discerning gatherings. Floor-to-ceiling windows, custom lighting, and a dedicated service team make every moment exceptional.",
    features: ["Dedicated sommelier", "Custom menu", "AV equipment", "Fireplace"],
    image: "/images/private-dining.jpg",
  },
  {
    name: "The Cellar",
    capacity: "8–24 guests",
    description:
      "Surrounded by our wine collection, The Cellar offers an immersive dining experience. Exposed brick, candlelight, and the finest vintages at your fingertips.",
    features: ["Wine wall backdrop", "Wine pairing", "Private bar", "Chef's table"],
    image: "/images/wine-collection.jpg",
  },
  {
    name: "The Grand Salon",
    capacity: "25–50 guests",
    description:
      "Our largest private space, perfect for milestone celebrations, corporate events, and wedding dinners. Fully customizable to your vision.",
    features: ["Stage & podium", "Custom décor", "Full bar", "Dance floor option"],
    image: "/images/restaurant-interior.jpg",
  },
];

const features = [
  { icon: Utensils, title: "Bespoke Menus", desc: "Tailored by Chef Laurent to your preferences and occasion" },
  { icon: Wine, title: "Wine Curation", desc: "Our sommelier selects the perfect pairings for your event" },
  { icon: Music, title: "Entertainment", desc: "Live music, DJ, or ambient arrangements available" },
  { icon: Star, title: "Dedicated Team", desc: "Your own maître d', servers, and kitchen brigade" },
];

export default function PrivateDiningPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/private-dining.jpg"
            alt="Aurum private dining"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary/90 to-bg-primary" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedReveal variant="fade-in">
            <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Private Events
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="blur" delay={0.1}>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6">
              Your Event, Perfected
            </h1>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              From intimate celebrations to grand affairs, Aurum&apos;s private dining spaces offer exclusivity, elegance, and culinary excellence tailored entirely to you.
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* Rooms */}
      <section className="py-24 md:py-32 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Our Spaces"
            title="Private Dining Rooms"
          />
          <div className="space-y-16">
            {rooms.map((room, i) => (
              <AnimatedReveal key={room.name} variant="fade-up" delay={i * 0.1}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
                  <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>
                  <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="w-4 h-4 text-gold" />
                      <span className="text-sm text-gold font-medium">{room.capacity}</span>
                    </div>
                    <h3 className="font-heading text-3xl md:text-4xl font-semibold mb-4">
                      {room.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feat) => (
                        <span
                          key={feat}
                          className="px-3 py-1.5 text-xs font-medium rounded-full glass text-muted-foreground"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="What We Offer"
            title="The Aurum Difference"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <AnimatedReveal key={feat.title} variant="fade-up" delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 text-center h-full">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold/10 text-gold mb-6">
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground">{feat.desc}</p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-bg-secondary">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedReveal variant="blur">
            <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Begin Planning Your Event
            </h2>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.1}>
            <p className="text-lg text-muted-foreground mb-8">
              Contact our events team to discuss your vision. We&apos;ll craft every detail to perfection.
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="scale" delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
            >
              Contact Events Team
            </Link>
          </AnimatedReveal>
        </div>
      </section>
    </div>
  );
}
