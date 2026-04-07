"use client";

import { useState } from "react";
import ConsultationModal from "./components/ConsultationModal";
import Navbar from "./components/Navbar";
import SpaceBackground from "./components/SpaceBackground";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Capabilities from "./components/Capabilities";
import SelectedWork from "./components/SelectedWork";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import BigWordmark from "./components/BigWordmark";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SpaceBackground />
      <Navbar onContactClick={() => setIsModalOpen(true)} />

      <main className="relative flex min-h-screen flex-col pt-16">
        <Hero onBookConsultation={() => setIsModalOpen(true)} />
        <TechStack />
        <Capabilities />
        <SelectedWork />
        <CTA onStartProject={() => setIsModalOpen(true)} />
      </main>

      <Footer />
      <BigWordmark />

      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
