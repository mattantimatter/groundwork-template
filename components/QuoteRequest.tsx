"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { ScrollReveal } from "./ui/ScrollReveal";
import { SERVICES, BUSINESS } from "@/lib/siteConfig";

export default function QuoteRequest() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to your backend (Supabase, email API, etc.)
    // For now, just show success state
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section
        id="quote"
        className="py-20 md:py-32 bg-background-alt"
        aria-label="Quote request submitted"
      >
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-heading text-foreground">
              Thank You!
            </h2>
            <p className="text-body text-muted mt-4">
              We&apos;ve received your request and will get back to you within
              24 hours with a detailed quote. Check your email for confirmation.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="quote"
      className="py-20 md:py-32 bg-background-alt"
      aria-label="Get a free quote"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="text-label text-accent mb-3">Free Quote</p>
            <h2 className="text-heading text-foreground">
              Request a Free Quote
            </h2>
            <p className="text-body text-muted mt-4 max-w-xl mx-auto">
              Tell us about your project and we&apos;ll provide a transparent,
              no-obligation estimate. Most quotes delivered within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-border p-8 md:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-border bg-background-alt text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-border bg-background-alt text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-border bg-background-alt text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-border bg-background-alt text-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all appearance-none"
                >
                  <option value="">Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background-alt text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all resize-none"
                placeholder="Tell us about your property and what you need done..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full md:w-auto inline-flex items-center justify-center gap-2 h-14 px-10 rounded-lg bg-accent text-white font-semibold text-base hover:bg-accent-dark transition-colors min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              Submit Quote Request
            </button>

            <p className="text-xs text-muted mt-4">
              No spam, no obligation. We&apos;ll only use your info to provide your quote.
            </p>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
