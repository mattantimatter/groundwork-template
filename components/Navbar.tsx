"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Wrench, Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/siteConfig";

type NavLink = { label: string; href: string; hash?: string };

const navLinks: NavLink[] = [
  { label: "Services", hash: "#services", href: "#services" },
  { label: "Gallery", hash: "#gallery", href: "#gallery" },
  { label: "About", hash: "#about", href: "#about" },
  { label: "Testimonials", hash: "#testimonials", href: "#testimonials" },
  { label: "FAQ", hash: "#faq", href: "#faq" },
  { label: "Areas", hash: "#service-area", href: "#service-area" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  const resolveHref = (link: NavLink) => {
    if (!link.hash) return link.href;
    return onHome ? link.hash : `/${link.hash}`;
  };
  const quoteHref = onHome ? "#quote" : "/#quote";

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="/" className="flex items-center gap-2 shrink-0">
              <Wrench className="w-7 h-7 text-accent" strokeWidth={2.5} />
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                {BUSINESS.name}
              </span>
            </a>

            <div className="hidden lg:flex items-center justify-center gap-8 flex-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={resolveHref(link)}
                  className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={quoteHref}
              className="hidden lg:inline-flex items-center justify-center h-11 px-6 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors min-w-[44px] min-h-[44px] shrink-0"
            >
              Get a Free Quote
            </a>

            <button
              onClick={() => setOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-foreground" />
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-[100] bg-white flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 border-b border-border shrink-0">
            <a
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              <Wrench className="w-7 h-7 text-accent" strokeWidth={2.5} />
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                {BUSINESS.name}
              </span>
            </a>
            <button
              onClick={() => setOpen(false)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={resolveHref(link)}
                onClick={() => setOpen(false)}
                className="text-2xl font-display font-semibold text-foreground hover:text-accent transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="px-6 pb-10 pt-4 shrink-0">
            <a
              href={quoteHref}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center w-full h-14 rounded-lg bg-accent text-white text-lg font-semibold hover:bg-accent-dark transition-colors"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}
    </>
  );
}
