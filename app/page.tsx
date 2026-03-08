"use client";

import { useState } from "react";
import ConsultationModal from "./components/ConsultationModal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Capabilities from "./components/Capabilities";
import SelectedWork from "./components/SelectedWork";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Navbar onContactClick={() => setIsModalOpen(true)} />

      <main className="relative flex min-h-screen flex-col pt-16">
        <Hero onBookConsultation={() => setIsModalOpen(true)} />
        <TechStack />
        <Capabilities />
        <SelectedWork />
        <CTA onStartProject={() => setIsModalOpen(true)} />
      </main>

      <Footer />

      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
