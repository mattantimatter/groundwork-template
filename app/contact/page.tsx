import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteRequest from "@/components/QuoteRequest";
import { BUSINESS } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Contact Us | ${BUSINESS.name}`,
  description: `Get in touch with ${BUSINESS.name}. Request a free quote or ask us anything about our services.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <QuoteRequest />
      </main>
      <Footer />
    </>
  );
}
