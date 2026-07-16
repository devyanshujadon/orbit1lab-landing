"use client";

import { useState } from "react";
import ConsultationModal from "./components/ConsultationModal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Services from "./components/Services";
import Process from "./components/Process";
import Demos from "./components/Demos";
import TechStack from "./components/TechStack";
import WhyUs from "./components/WhyUs";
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
      <div className="noise-layer" aria-hidden />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-elevated focus:px-4 focus:py-2 focus:rounded-full focus:border focus:border-line focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar onContactClick={openCall} />

      <main id="main" className="relative min-h-[100dvh]">
        <Hero onBookCall={openCall} onEstimate={openEstimate} />
        <Problem />
        <Services />
        <Process />
        <Demos />
        <TechStack />
        <WhyUs />
        <Pricing onContact={openEstimate} />
        <FAQ />
        <About />
        <CTA onStart={openCall} />
      </main>

      <Footer />

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        intent={intent}
      />
    </>
  );
}
