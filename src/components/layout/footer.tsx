"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Camera,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";

const footerLinks = {
  dining: [
    { href: "/menu", label: "Our Menu" },
    { href: "/reservations", label: "Reservations" },
    { href: "/private-dining", label: "Private Dining" },
    { href: "/gallery", label: "Gallery" },
  ],
  about: [
    { href: "/about", label: "Our Story" },
    { href: "/about#chef", label: "The Chef" },
    { href: "/about#philosophy", label: "Philosophy" },
    { href: "/contact", label: "Contact" },
  ],
};

const socialLinks = [
  { href: "https://instagram.com", icon: Camera, label: "Instagram" },
  { href: "https://facebook.com", icon: Globe, label: "Facebook" },
  { href: "https://twitter.com", icon: MessageCircle, label: "X (Twitter)" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer
      className="relative bg-bg-primary border-t border-border"
      role="contentinfo"
    >
      {/* Gold accent line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <AnimatedReveal variant="fade-up" className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-heading text-3xl font-semibold gold-text-gradient">
                AURUM
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              A Michelin-starred fine dining experience where culinary artistry
              meets timeless elegance in the heart of Manhattan.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full glass text-muted-foreground hover:text-gold hover:border-gold/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </AnimatedReveal>

          {/* Dining Links */}
          <AnimatedReveal variant="fade-up" delay={0.1}>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground mb-6">
              Dining
            </h3>
            <ul className="space-y-3">
              {footerLinks.dining.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedReveal>

          {/* About Links */}
          <AnimatedReveal variant="fade-up" delay={0.2}>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground mb-6">
              About
            </h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedReveal>

          {/* Newsletter */}
          <AnimatedReveal variant="fade-up" delay={0.3}>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground mb-6">
              Stay Connected
            </h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Receive exclusive invitations, seasonal menu previews, and
              chef&apos;s table availability.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-3 pr-12 text-sm rounded-xl glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold/50 transition-all duration-300"
                required
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-gold hover:text-gold-light transition-colors duration-300"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {isSubscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-xs text-gold"
              >
                Welcome to the Aurum circle.
              </motion.p>
            )}
          </AnimatedReveal>
        </div>

        {/* Contact Info Bar */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors duration-300"
              >
                <MapPin className="w-3.5 h-3.5" />
                243 West 28th Street, New York
              </a>
              <a
                href="tel:+12125551234"
                className="flex items-center gap-2 hover:text-gold transition-colors duration-300"
              >
                <Phone className="w-3.5 h-3.5" />
                (212) 555-1234
              </a>
              <a
                href="mailto:reservations@aurum.nyc"
                className="flex items-center gap-2 hover:text-gold transition-colors duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                reservations@aurum.nyc
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Aurum. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/"
                className="hover:text-gold transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/"
                className="hover:text-gold transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                href="/"
                className="hover:text-gold transition-colors duration-300"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
