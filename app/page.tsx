"use client";

import { useState } from "react";
import ConsultationModal from "./components/ConsultationModal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Services from "./components/Services";
import Demos from "./components/Demos";
import Process from "./components/Process";
import Testimonials, { FeatureQuote } from "./components/Testimonials";
import WhyUs from "./components/WhyUs";
import TechStack from "./components/TechStack";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [intent, setIntent] = useState<"call" | "estimate">("call");

  const openCall = () => {
    setIntent("call");
    setModalOpen(true);
  };

  const openEstimate = () => {
    setIntent("estimate");
    setModalOpen(true);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-line focus:bg-elevated focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar onContactClick={openCall} />

      <main id="main">
        <Hero onBookCall={openCall} onEstimate={openEstimate} />
        <TechStack />
        <Problem />
        <Demos onContact={openEstimate} />
        <FeatureQuote />
        <Process />
        <Services onContact={openEstimate} />
        <WhyUs />
        <Testimonials />
        <Pricing onContact={openEstimate} />
        <FAQ />
        <About />
        <CTA onStart={openCall} />
      </main>

      <Footer onContact={openCall} onEstimate={openEstimate} />

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        intent={intent}
      />
    </>
  );
}
