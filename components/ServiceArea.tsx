"use client";

import { MapPin } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ui/ScrollReveal";
import { SERVICE_AREAS, BUSINESS } from "@/lib/siteConfig";

export default function ServiceArea() {
  return (
    <section
      id="service-area"
      className="py-20 md:py-32 bg-white"
      aria-label="Service areas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-label text-accent mb-3">Service Areas</p>
          <h2 className="text-heading text-foreground max-w-2xl">
            Proudly Serving the {BUSINESS.address.city} Metro Area
          </h2>
          <p className="text-body text-muted mt-4 max-w-xl">
            We provide professional home services throughout the greater metro
            area. Don&apos;t see your city? Contact us — we may still be able to
            help.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {SERVICE_AREAS.map((area) => (
            <StaggerItem key={area}>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-background-alt border border-border hover:border-accent/30 hover:shadow-sm transition-all duration-200">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                <span className="text-sm font-medium text-foreground truncate">
                  {area}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.2}>
          <div className="mt-12 p-8 rounded-2xl bg-background-alt border border-border text-center">
            <h3 className="font-display font-semibold text-foreground text-lg">
              Not sure if we cover your area?
            </h3>
            <p className="text-body text-muted mt-2 max-w-md mx-auto">
              Enter your address in our quote form and we&apos;ll let you know
              if we can service your property.
            </p>
            <a
              href="#quote"
              className="inline-flex items-center justify-center h-12 px-8 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-dark transition-colors mt-5 min-h-[44px]"
            >
              Check Availability
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
