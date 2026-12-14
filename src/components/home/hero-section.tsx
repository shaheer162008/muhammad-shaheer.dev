"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { heroData, heroStats } from "@/data/home";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { StatusBadge } from "@/components/ui/status-badge";
import { PillLink } from "@/components/ui/button";
import { ArrowUpRightIcon, FolderIcon } from "@/components/ui/icons";
import { TypewriterHeadline } from "./rotating-headline";

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (hasAnimated) return;
    if (reducedMotionRef.current) {
      setCount(value);
      setHasAnimated(true);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(value * eased));
      if (progress < 1) requestAnimationFrame(animate);
      else {
        setCount(value);
        setHasAnimated(true);
      }
    };
    requestAnimationFrame(animate);
  }, [value, hasAnimated]);

  return <span>{count}{suffix}</span>;
}

export function HeroSection() {
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHeroFocused, setIsHeroFocused] = useState(false);

  return (
    <section
      className="relative isolate mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[1200px] flex-col justify-center overflow-hidden px-5 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-8 lg:pt-4 lg:pb-6"
      onMouseEnter={() => setIsHeroHovered(true)}
      onMouseLeave={() => setIsHeroHovered(false)}
      onFocusCapture={() => setIsHeroFocused(true)}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setIsHeroFocused(false);
        }
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full bg-[url('/hero-bg.jpeg')] bg-cover bg-center bg-no-repeat opacity-15"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[var(--bg)] to-transparent z-0"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <StatusBadge
              text={heroData.badge}
              className="!text-[10px] sm:!text-[11px]"
            />
            <span className="text-[13px] text-[var(--text-muted)]">
              {heroData.location}
            </span>
          </motion.div>

          <div className="mt-10 grid items-start gap-9 md:mt-14 md:grid-cols-[minmax(0,1.8fr)_minmax(260px,0.8fr)] md:gap-12 lg:mt-14 lg:gap-16">
            <div className="min-w-0">
              <TypewriterHeadline isPaused={isHeroHovered || isHeroFocused} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE_OUT }}
              className="max-w-[390px] pb-1 md:justify-self-end"
            >
              <p className="text-[16px] leading-[1.75] text-[var(--text-body)] md:text-[15px]">
                {heroData.lead}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PillLink href={heroData.primaryCta.href} variant="primary">
                  <span>{heroData.primaryCta.label}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </PillLink>
                <PillLink href={heroData.secondaryCta.href} variant="secondary">
                  <FolderIcon className="h-4 w-4 text-[var(--accent)]" />
                  <span>{heroData.secondaryCta.label}</span>
                </PillLink>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55, ease: EASE_OUT }}
          className="mt-auto pt-12"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {heroStats.map((stat, idx) => (
              <motion.article
                key={stat.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 + idx * 0.07, ease: EASE_OUT }}
                className="min-w-0 border-t border-[var(--border-strong)] pt-4"
              >
                <p
                  className={`font-display text-[clamp(34px,3vw,40px)] font-bold leading-tight tracking-[-0.03em] ${
                    stat.id === "years" || stat.id === "government"
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)]"
                  }`}
                >
                  {stat.id === "years" || stat.id === "government" ? (
                    <CountUp value={parseInt(stat.value)} suffix={stat.value.includes("+") ? "+" : ""} />
                  ) : (
                    stat.value
                  )}
                </p>
                <h2 className="mt-2 text-[14px] font-medium leading-snug text-[var(--text-label)]">
                  {stat.label}
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  {stat.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
