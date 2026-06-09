"use client";

import { Image as ImageIcon } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ui/ScrollReveal";

const projects = [
  {
    title: "Residential Exterior",
    location: "Your City",
    description: "Full exterior cleaning and restoration",
  },
  {
    title: "Commercial Property",
    location: "Your City",
    description: "Professional-grade commercial service",
  },
  {
    title: "Hardscape Restoration",
    location: "Your City",
    description: "Driveway, patio, and walkway renewal",
  },
];

function PlaceholderSlot({ label }: { label: string }) {
  return (
    <div className="aspect-[4/3] rounded-xl bg-surface border border-border flex flex-col items-center justify-center p-6">
      <div className="w-12 h-12 rounded-xl bg-accent-muted flex items-center justify-center mb-3">
        <ImageIcon className="w-6 h-6 text-accent" />
      </div>
      <p className="text-sm text-muted font-medium text-center">{label}</p>
      <p className="text-xs text-muted/60 mt-1">Add before/after images</p>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section
      id="gallery"
      className="py-20 md:py-32 bg-white"
      aria-label="Project gallery"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-label text-accent mb-3">Our Work</p>
          <h2 className="text-heading text-foreground max-w-2xl">
            Results That Speak for Themselves
          </h2>
          <p className="text-body text-muted mt-4 max-w-xl">
            See the dramatic transformations we deliver for residential and
            commercial properties in our service area.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <div className="rounded-2xl border border-border overflow-hidden bg-background-alt">
                <PlaceholderSlot label={project.title} />
                <div className="p-5">
                  <h3 className="font-display font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted mt-1">
                    {project.description}
                  </p>
                  <p className="text-xs text-accent mt-2 font-medium">
                    {project.location}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
