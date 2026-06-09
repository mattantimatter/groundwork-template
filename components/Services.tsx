"use client";

import * as Icons from "lucide-react";
import { SERVICES } from "@/lib/siteConfig";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/ScrollReveal";

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-background-alt"
      aria-label="Our services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-label text-accent mb-3">What We Do</p>
          <h2 className="text-heading text-foreground max-w-2xl">
            Comprehensive Home Services for Every Property
          </h2>
          <p className="text-body text-muted mt-4 max-w-xl">
            From routine maintenance to full-scale transformations, we deliver
            professional results with transparent pricing and eco-friendly
            practices.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = Icons[service.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            return (
              <StaggerItem key={service.id}>
                <div className="group relative p-7 rounded-2xl bg-white border border-border hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 h-full">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-muted mb-5">
                    {Icon && <Icon className="w-6 h-6 text-accent" />}
                  </div>
                  <h3 className="text-subheading text-foreground mb-2">
                    {service.label}
                  </h3>
                  <p className="text-body text-muted">
                    {service.shortDescription}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
