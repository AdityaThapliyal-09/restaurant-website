import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Camera,
  Globe,
  MessageCircle,
} from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import SectionHeading from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with AURUM. Find our location, opening hours, and contact details. Make a reservation or plan your private event.",
};

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday – Friday", time: "5:30 PM – 11:00 PM" },
  { day: "Saturday", time: "11:00 AM – 3:00 PM, 5:30 PM – 11:00 PM" },
  { day: "Sunday", time: "11:00 AM – 3:00 PM" },
];

const socialLinks = [
  { href: "https://instagram.com", icon: Camera, label: "Instagram" },
  { href: "https://facebook.com", icon: Globe, label: "Facebook" },
  { href: "https://twitter.com", icon: MessageCircle, label: "X (Twitter)" },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            label="Get in Touch"
            title="Contact Us"
            subtitle="We'd love to hear from you. Whether it's a reservation, a question, or an event inquiry — we're here."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Cards */}
            <div className="space-y-6">
              <AnimatedReveal variant="fade-up">
                <div className="glass rounded-2xl p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-sm text-muted-foreground">
                        243 West 28th Street
                        <br />
                        New York, NY 10001
                      </p>
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gold hover:text-gold-light transition-colors mt-2 inline-block"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>

              <AnimatedReveal variant="fade-up" delay={0.1}>
                <div className="glass rounded-2xl p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a
                        href="tel:+12125551234"
                        className="text-sm text-muted-foreground hover:text-gold transition-colors"
                      >
                        (212) 555-1234
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">
                        Reservations & General Inquiries
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>

              <AnimatedReveal variant="fade-up" delay={0.2}>
                <div className="glass rounded-2xl p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gold/10 text-gold shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:reservations@aurum.nyc"
                        className="text-sm text-muted-foreground hover:text-gold transition-colors"
                      >
                        reservations@aurum.nyc
                      </a>
                      <br />
                      <a
                        href="mailto:events@aurum.nyc"
                        className="text-sm text-muted-foreground hover:text-gold transition-colors"
                      >
                        events@aurum.nyc
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedReveal>

              {/* Social */}
              <AnimatedReveal variant="fade-up" delay={0.3}>
                <div className="glass rounded-2xl p-8">
                  <h3 className="font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl glass text-muted-foreground hover:text-gold hover:border-gold/30 transition-all duration-300"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedReveal>
            </div>

            {/* Hours & Map */}
            <div className="space-y-6">
              <AnimatedReveal variant="fade-up" delay={0.1}>
                <div className="glass rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-gold/10 text-gold">
                      <Clock className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-lg">Opening Hours</h3>
                  </div>
                  <div className="space-y-4">
                    {hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-sm font-medium">{h.day}</span>
                        <span
                          className={`text-sm ${h.time === "Closed" ? "text-muted-foreground" : "text-gold"}`}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedReveal>

              {/* Map Placeholder */}
              <AnimatedReveal variant="fade-up" delay={0.2}>
                <div className="glass rounded-2xl overflow-hidden h-72 lg:h-80 relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99629!3d40.74683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzQ4LjYiTiA3M8KwNTknNDYuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AURUM Restaurant Location"
                  />
                </div>
              </AnimatedReveal>
            </div>
          </div>

          {/* Reservation CTA */}
          <AnimatedReveal variant="fade-up" delay={0.3}>
            <div className="mt-16 text-center glass rounded-3xl p-12">
              <h3 className="font-heading text-3xl md:text-4xl font-semibold mb-4">
                Ready to Dine?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Secure your table at Manhattan&apos;s most sought-after fine dining destination.
              </p>
              <Link
                href="/reservations"
                className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              >
                Make a Reservation
              </Link>
            </div>
          </AnimatedReveal>
        </div>
      </section>
    </div>
  );
}
