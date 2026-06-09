"use client";

import { usePathname } from "next/navigation";
import { Wrench, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, SERVICES, SERVICE_AREAS } from "@/lib/siteConfig";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Service Areas", href: "#service-area" },
  { label: "Get a Quote", href: "#quote" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    return onHome ? href : `/${href}`;
  };

  return (
    <footer className="bg-foreground text-white/80" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <Wrench className="w-6 h-6 text-accent" strokeWidth={2.5} />
              <span className="font-display text-lg font-bold text-white tracking-tight">
                {BUSINESS.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-white/60 mb-6 max-w-sm">
              {BUSINESS.description}
            </p>
            <div className="space-y-2">
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                {BUSINESS.email}
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS.phone}
              </a>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {BUSINESS.address.city}, {BUSINESS.address.state}
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={resolveHref("#services")}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Service Areas
            </h4>
            <ul className="space-y-2">
              {SERVICE_AREAS.slice(0, 8).map((area) => (
                <li key={area}>
                  <span className="text-sm text-white/60">{area}</span>
                </li>
              ))}
              {SERVICE_AREAS.length > 8 && (
                <li>
                  <a
                    href={resolveHref("#service-area")}
                    className="text-sm text-accent hover:text-accent-dark transition-colors"
                  >
                    View all areas →
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Quick Links + Hours */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Company
            </h4>
            <ul className="space-y-2 mb-6">
              {quickLinks.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <a
                    href={resolveHref(link.href)}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
              Hours
            </p>
            <ul className="space-y-1 text-sm">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span className="text-white/60">{BUSINESS.hours.weekday}</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white/60">{BUSINESS.hours.saturday}</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white/60">{BUSINESS.hours.sunday}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
