"use client";

import { useRef, useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "./ui/ScrollReveal";
import { DIFFERENTIATORS, STATS, BUSINESS } from "@/lib/siteConfig";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1800;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-heading text-accent tabular-nums">
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : Math.round(count)}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-background-alt"
      aria-label={`Why choose ${BUSINESS.name}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Content — 60% */}
          <div className="w-full lg:w-[60%]">
            <ScrollReveal>
              <p className="text-label text-accent mb-3">
                Why Choose Us
              </p>
              <h2 className="text-heading text-foreground">
                The Quality Your Property Deserves, Backed by Expertise
              </h2>
              <p className="text-body text-muted mt-4 max-w-xl">
                We bring professional-grade equipment, eco-conscious practices,
                and years of experience to every job — delivering results that
                exceed expectations.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
              {DIFFERENTIATORS.map((item, i) => {
                const Icon = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                return (
                  <ScrollReveal key={item.title} delay={i * 0.08}>
                    <div className="flex gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-muted shrink-0">
                        {Icon && <Icon className="w-5 h-5 text-accent" />}
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-foreground text-sm">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Visual + Stats — 40% */}
          <div className="w-full lg:w-[40%] flex flex-col gap-8">
            <ScrollReveal delay={0.2}>
              <div className="aspect-square rounded-2xl border border-border overflow-hidden bg-surface flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-14 h-14 rounded-2xl bg-accent-muted flex items-center justify-center mx-auto mb-4">
                    <Icons.Play className="w-7 h-7 text-accent" />
                  </div>
                  <p className="text-sm text-muted font-medium">
                    Add a video or image showcase
                  </p>
                  <p className="text-xs text-muted/60 mt-1">
                    MP4 video or square image
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 gap-4"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center px-3 py-5 rounded-xl bg-white border border-border"
                >
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                  <span className="text-xs text-muted mt-2 font-medium leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
