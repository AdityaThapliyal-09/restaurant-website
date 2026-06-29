"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CalendarDays, Clock, Users, PartyPopper } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";
import {
  reservationSchema,
  type ReservationFormData,
  timeSlots,
  occasions,
  guestOptions,
} from "@/lib/schemas/reservation";
import { cn } from "@/lib/utils";

export default function ReservationsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (data: ReservationFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Reservation:", data);
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="pt-20">
      <section className="py-24 md:py-32 bg-bg-primary">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center py-20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.2,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/20 mb-8"
                >
                  <Check className="w-10 h-10 text-gold" />
                </motion.div>
                <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4">
                  Reservation Confirmed
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                  We look forward to welcoming you. A confirmation has been sent
                  to your email.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-full glass text-foreground hover:bg-white/10 transition-all duration-300"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatedReveal variant="fade-in">
                  <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 text-center">
                    Reservations
                  </p>
                </AnimatedReveal>
                <AnimatedReveal variant="fade-up" delay={0.1}>
                  <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-center mb-4">
                    Reserve Your Table
                  </h1>
                </AnimatedReveal>
                <AnimatedReveal variant="fade-up" delay={0.2}>
                  <p className="text-lg text-muted-foreground text-center mb-12 max-w-lg mx-auto">
                    Join us for an unforgettable evening. Please complete the
                    form below and we&apos;ll confirm your reservation.
                  </p>
                </AnimatedReveal>

                <AnimatedReveal variant="fade-up" delay={0.3}>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="glass rounded-3xl p-8 md:p-12 space-y-8"
                  >
                    {/* Name Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-sm font-medium mb-2"
                        >
                          First Name
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          {...register("firstName")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300",
                            errors.firstName && "border-red-500/50 focus:ring-red-500/50"
                          )}
                          placeholder="Laurent"
                        />
                        {errors.firstName && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-sm font-medium mb-2"
                        >
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          {...register("lastName")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300",
                            errors.lastName && "border-red-500/50 focus:ring-red-500/50"
                          )}
                          placeholder="Dubois"
                        />
                        {errors.lastName && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Contact Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register("email")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300",
                            errors.email && "border-red-500/50 focus:ring-red-500/50"
                          )}
                          placeholder="laurent@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium mb-2"
                        >
                          Phone
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          {...register("phone")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300",
                            errors.phone && "border-red-500/50 focus:ring-red-500/50"
                          )}
                          placeholder="(212) 555-1234"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label
                          htmlFor="guests"
                          className="flex items-center gap-2 text-sm font-medium mb-2"
                        >
                          <Users className="w-4 h-4 text-gold" />
                          Guests
                        </label>
                        <select
                          id="guests"
                          {...register("guests")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300 appearance-none",
                            errors.guests && "border-red-500/50"
                          )}
                        >
                          <option value="">Select</option>
                          {guestOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-bg-secondary">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.guests && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.guests.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="date"
                          className="flex items-center gap-2 text-sm font-medium mb-2"
                        >
                          <CalendarDays className="w-4 h-4 text-gold" />
                          Date
                        </label>
                        <input
                          id="date"
                          type="date"
                          {...register("date")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300",
                            errors.date && "border-red-500/50"
                          )}
                        />
                        {errors.date && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.date.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="time"
                          className="flex items-center gap-2 text-sm font-medium mb-2"
                        >
                          <Clock className="w-4 h-4 text-gold" />
                          Time
                        </label>
                        <select
                          id="time"
                          {...register("time")}
                          className={cn(
                            "w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300 appearance-none",
                            errors.time && "border-red-500/50"
                          )}
                        >
                          <option value="">Select</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot} className="bg-bg-secondary">
                              {slot}
                            </option>
                          ))}
                        </select>
                        {errors.time && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.time.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Occasion */}
                    <div>
                      <label
                        htmlFor="occasion"
                        className="flex items-center gap-2 text-sm font-medium mb-2"
                      >
                        <PartyPopper className="w-4 h-4 text-gold" />
                        Occasion (Optional)
                      </label>
                      <select
                        id="occasion"
                        {...register("occasion")}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300 appearance-none"
                      >
                        <option value="">Select an occasion</option>
                        {occasions.map((occ) => (
                          <option key={occ} value={occ} className="bg-bg-secondary">
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label
                        htmlFor="specialRequests"
                        className="block text-sm font-medium mb-2"
                      >
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="specialRequests"
                        {...register("specialRequests")}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border-glass text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all duration-300 resize-none"
                        placeholder="Dietary restrictions, seating preferences, celebrations..."
                      />
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full py-4 text-base font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="inline-block w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full"
                          />
                          Confirming...
                        </span>
                      ) : (
                        "Confirm Reservation"
                      )}
                    </motion.button>

                    <p className="text-xs text-muted-foreground text-center">
                      By reserving, you agree to our cancellation policy. A
                      credit card is required for parties of 6 or more.
                    </p>
                  </form>
                </AnimatedReveal>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
