"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/siteConfig";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/ScrollReveal";

export default function HowItWorks() {
  return (
    <section
      className="py-20 md:py-32 bg-white relative overflow-hidden"
      aria-label="How our process works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end gap-4 lg:gap-16 mb-16 lg:mb-20">
            <div className="lg:w-1/2">
              <p className="text-label text-accent mb-3">How It Works</p>
              <h2 className="text-heading text-foreground">
                Three Steps to a Better Property
              </h2>
            </div>
            <div className="lg:w-1/2">
              <p className="text-body text-muted">
                No runaround, no surprises. Our process is designed to be
                straightforward from first contact to final walkthrough.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          <div
            className="hidden lg:block absolute top-[4.5rem] left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-border"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step) => {
            const Icon = Icons[step.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            return (
              <StaggerItem key={step.number} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="relative flex flex-col items-start p-8 rounded-2xl border border-border bg-background-alt hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 w-full"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white border border-border">
                      <span className="font-display text-lg font-bold text-accent">
                        {step.number}
                      </span>
                    </div>
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-muted">
                      {Icon && <Icon className="w-5 h-5 text-accent" />}
                    </div>
                  </div>

                  <h3 className="text-subheading text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-body text-muted">{step.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 lg:mt-16 flex justify-center">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-display font-semibold rounded-xl hover:bg-accent-dark transition-colors duration-200 min-h-[44px]"
            >
              Get Your Free Quote
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="ml-1"
                aria-hidden="true"
              >
                <path
                  d="M3.33 8h9.34M8.67 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
