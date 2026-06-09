"use client";

import { Star } from "lucide-react";
import { ScrollReveal } from "./ui/ScrollReveal";
import { TESTIMONIALS, BUSINESS } from "@/lib/siteConfig";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-white"
      aria-label="Customer testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-label text-accent mb-3">Testimonials</p>
          <h2 className="text-heading text-foreground max-w-2xl">
            Trusted by Homeowners and Businesses
          </h2>
        </ScrollReveal>

        <div className="mt-12 flex gap-5 overflow-x-auto overflow-y-hidden pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={i * 0.08}
              className="min-w-[320px] max-w-[380px] shrink-0 snap-start"
            >
              <article className="h-full p-6 md:p-8 rounded-2xl bg-background-alt border border-border flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="text-body text-foreground flex-1">
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <div className="mt-6 pt-4 border-t border-border">
                  <p className="font-display font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted mt-0.5">{t.location}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
