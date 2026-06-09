import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import BeforeAfter from "@/components/BeforeAfter";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import QuoteRequest from "@/components/QuoteRequest";
import ServiceArea from "@/components/ServiceArea";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <BeforeAfter />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <QuoteRequest />
        <ServiceArea />
      </main>
      <Footer />
    </>
  );
}
