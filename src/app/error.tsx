"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import AnimatedReveal from "@/components/shared/animated-reveal";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service in a real app
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary px-6 pt-20">
      <div className="text-center max-w-md">
        <AnimatedReveal variant="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 text-red-500 mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold mb-4">
            Something went wrong
          </h1>
          <p className="text-muted-foreground mb-8">
            We apologize for the inconvenience. An unexpected error has occurred.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={reset}
              className="inline-flex items-center px-8 py-3 text-sm font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-3 text-sm font-semibold rounded-full glass text-foreground hover:bg-white/10 transition-all duration-300"
            >
              Return Home
            </Link>
          </div>
        </AnimatedReveal>
      </div>
    </div>
  );
}
