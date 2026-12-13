"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { heroStats } from "@/data/home";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { ArrowRightIcon } from "@/components/ui/icons";

function AnimatedNumber({
  from,
  to,
  active,
  duration = 900,
}: {
  from: number;
  to: number;
  active: boolean;
  duration?: number;
}) {
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const effectiveDuration = reducedMotion ? 0 : duration;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress =
        effectiveDuration === 0
          ? 1
          : Math.min((now - start) / effectiveDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, from, to, duration]);

  return <span>{val}</span>;
}

export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section
      ref={containerRef}
      aria-label="Key metrics"
      className="mx-auto w-full max-w-[1200px] px-5 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="grid grid-cols-1 gap-8 border-y border-[var(--border)] py-10 sm:py-12 md:grid-cols-3 md:gap-10"
      >
        {heroStats.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT }}
            className="flex flex-col gap-3"
          >
            <div
              className={`font-display text-[clamp(34px,6vw,56px)] font-bold leading-[1.02] tracking-[-0.03em] ${
                stat.accent ? "text-[var(--accent)]" : "text-[var(--text)]"
              }`}
            >
              {stat.kind === "counter" ? (
                <span>
                  <AnimatedNumber from={0} to={stat.value} active={inView} />
                  {stat.suffix}
                </span>
              ) : stat.kind === "range" ? (
                <span className="inline-flex items-center gap-3">
                  <span>{stat.from}</span>
                  <ArrowRightIcon className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" />
                  <AnimatedNumber
                    from={stat.from}
                    to={stat.to}
                    active={inView}
                    duration={1050}
                  />
                </span>
              ) : (
                <span className="flex flex-col">
                  <span>{stat.lines[0]}</span>
                  <span>{stat.lines[1]}</span>
                </span>
              )}
            </div>
            <p className="max-w-[280px] text-[14px] leading-[1.55] text-[var(--text-muted)]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
