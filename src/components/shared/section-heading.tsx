import AnimatedReveal from "./animated-reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  label,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-16 md:mb-20", align === "center" && "text-center", className)}>
      {label && (
        <AnimatedReveal variant="fade-in">
          <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            {label}
          </p>
        </AnimatedReveal>
      )}
      <AnimatedReveal variant="fade-up" delay={0.1}>
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance">
          {title}
        </h2>
      </AnimatedReveal>
      {subtitle && (
        <AnimatedReveal variant="fade-up" delay={0.2}>
          <p className={cn(
            "mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed text-pretty",
            align === "center" && "mx-auto"
          )}>
            {subtitle}
          </p>
        </AnimatedReveal>
      )}
    </div>
  );
}
