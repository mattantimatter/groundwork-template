"use client";

import { motion } from "framer-motion";
import { BUSINESS, TRUST_BADGES } from "@/lib/siteConfig";
import * as Icons from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-muted/50 via-transparent to-background-alt/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text column — 55% */}
          <div className="w-full lg:w-[55%]">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-label text-accent mb-4"
            >
              {BUSINESS.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-display text-foreground"
            >
              Professional Home Services{" "}
              <span className="text-accent">Done Right</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-body text-muted mt-6 max-w-lg"
            >
              {BUSINESS.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <a
                href="#quote"
                className="inline-flex items-center justify-center h-14 px-8 rounded-lg bg-accent text-white font-semibold text-base hover:bg-accent-dark transition-colors min-h-[44px]"
              >
                Get a Free Quote
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center h-14 px-8 rounded-lg border border-border text-foreground font-semibold text-base hover:bg-surface transition-colors min-h-[44px]"
              >
                Our Services
              </a>
            </motion.div>
          </div>

          {/* Visual column — 45% placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full lg:w-[45%]"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-border shadow-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-accent-muted flex items-center justify-center mx-auto mb-4">
                  <Icons.Image className="w-8 h-8 text-accent" />
                </div>
                <p className="text-sm text-muted font-medium">
                  Add your hero image or video here
                </p>
                <p className="text-xs text-muted/60 mt-1">
                  Recommended: 800×600px or 16:9 video
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {TRUST_BADGES.map((badge) => {
            const Icon = Icons[badge.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-surface/60 border border-border"
              >
                {Icon && <Icon className="w-5 h-5 text-accent shrink-0" />}
                <span className="text-sm font-semibold text-foreground">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
