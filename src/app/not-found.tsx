import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary px-6">
      <div className="text-center max-w-md">
        <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          Page Not Found
        </p>
        <h1 className="font-heading text-7xl md:text-8xl font-bold gold-text-gradient mb-4">
          404
        </h1>
        <p className="text-lg text-muted-foreground mb-2">
          Lost in the dining room?
        </p>
        <p className="text-sm text-muted-foreground mb-10">
          The page you&apos;re looking for has been moved or doesn&apos;t exist.
          Let us guide you back.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-8 py-3 text-sm font-semibold rounded-full bg-gold text-bg-primary hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Return Home
          </Link>
          <Link
            href="/menu"
            className="inline-flex items-center px-8 py-3 text-sm font-semibold rounded-full glass text-foreground hover:bg-white/10 transition-all duration-300"
          >
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
