"use client";

import { useState } from "react";
import Link from "next/link";
import ConsultationModal from "./components/ConsultationModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary ring-1 ring-primary/50">
              <span className="material-symbols-outlined text-xl">orbit</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Orbit1Lab</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#">Services</Link>
            <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#">Work</Link>
            <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#">Methodology</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsModalOpen(true)} className="hidden md:flex items-center gap-2 rounded-md bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-all border border-white/5">
              <span>Contact Us</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
            <button className="md:hidden p-2 text-slate-400 hover:text-white">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative flex min-h-screen flex-col pt-16">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center py-32 px-6 lg:px-8 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 z-0 bg-grid-pattern opacity-30"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-orb blur-3xl rounded-full opacity-60 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary font-mono">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              ACCEPTING NEW CLIENTS Q1 2026
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
              Engineering Intelligent Systems & <br className="hidden md:block" /> Scalable Architecture
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
              We build the engines that power the next generation of business. Bespoke engineering solutions for complex problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
              <button onClick={() => setIsModalOpen(true)} className="group flex items-center justify-center gap-2 h-12 px-8 rounded-md bg-primary text-white text-sm font-semibold hover:bg-blue-600 transition-all shadow-[0_0_20px_-5px_rgba(13,89,242,0.5)]">
                Book Consultation
                <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">chevron_right</span>
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-8 rounded-md bg-white/5 text-white text-sm font-semibold border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm">
                View Work
                <span className="material-symbols-outlined text-base text-slate-400">code</span>
              </button>
            </div>
          </div>

          {/* Code snippet decoration */}
          <div className="mt-20 relative w-full max-w-3xl mx-auto rounded-lg border border-white/10 bg-[#0A0A0C] shadow-2xl overflow-hidden group">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
              </div>
              <span className="ml-2 text-xs text-slate-500 font-mono">main.py</span>
            </div>
            <div className="p-4 overflow-x-auto">
              <pre className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
                <span className="text-purple-400">import</span> torch{"\n"}
                <span className="text-purple-400">from</span> orbit_core <span className="text-purple-400">import</span> NeuralEngine, DataPipeline{"\n\n"}
                <span className="text-slate-500"># Initialize the AI Model</span>{"\n"}
                <span className="text-blue-400">def</span> <span className="text-yellow-300">initialize_system</span>(config):{"\n"}
                {"    "}engine = NeuralEngine(model=<span className="text-green-400">{`"transformer-xl"`}</span>, device=<span className="text-green-400">{`"cuda"`}</span>){"\n"}
                {"    "}pipeline = DataPipeline(source=config.source, batch_size=<span className="text-orange-400">64</span>){"\n\n"}
                {"    "}<span className="text-purple-400">print</span>(<span className="text-green-400">{`f"System initialized with {engine.parameters()} parameters."`}</span>){"\n"}
                {"    "}<span className="text-purple-400">return</span> engine.connect(pipeline)
              </pre>
            </div>
            {/* Fade effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent pointer-events-none"></div>
          </div>
        </section>

        {/* Tech Stack Marquee */}
        <section className="border-y border-white/5 bg-white/[0.02] py-10 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-background-dark to-transparent"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-background-dark to-transparent"></div>

          <div className="flex w-max animate-marquee items-center gap-16 md:gap-24 opacity-60 hover:opacity-100 transition-opacity duration-500">
            {/* Logos */}
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">terminal</span> Python
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">api</span> FastAPI
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">dataset</span> PostgreSQL
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">deployed_code</span> Docker
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">javascript</span> Next.js
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">cloud</span> AWS
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">psychology</span> PyTorch
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">memory</span> TensorFlow
            </div>

            {/* Duplicate for loop */}
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">terminal</span> Python
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">api</span> FastAPI
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">dataset</span> PostgreSQL
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">deployed_code</span> Docker
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">javascript</span> Next.js
            </div>
            <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
              <span className="material-symbols-outlined">cloud</span> AWS
            </div>
          </div>
        </section>

        {/* Bento Grid / Core Capabilities */}
        <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Capabilities</h2>
            <p className="text-slate-400 max-w-xl text-lg">We don{`'`}t just write code; we architect solutions that scale with your ambition.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Card 1: AI */}
            <div className="group relative md:col-span-2 overflow-hidden rounded-xl border border-white/10 bg-surface-dark hover:border-primary/50 transition-colors duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlJ_32aR_TNsCwttlocsyZSmmSGup1ySwnXj6TdIPrmWkP16Jeae5IQbCdL7jnnxk6lHvldNZ0Flh3obD-Wvvq0-JmVCZw13zejhUu3xfPUPPg-6ky9Xex0ON7H94i0la-oc_OIe1ttq01zobJVuhFO1qSQbkqyhIx_NbI-s4GmwLSLh4deYe7UyS3ic93gkUl5fTGEcFfqsjrQHKyqt8BbM31btO00zXrBuZgH4tq97d1yaqzwdE-WekV4A2uCyXo_p7W-7rlgxqS')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="relative h-full flex flex-col justify-end p-8">
                <div className="h-10 w-10 rounded-lg bg-primary/20 backdrop-blur-md flex items-center justify-center mb-4 text-primary border border-primary/30">
                  <span className="material-symbols-outlined">neurology</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Custom AI & LLM Integration</h3>
                <p className="text-slate-300">Neural networks and custom models tailored to your business logic. From RAG pipelines to fine-tuned transformers.</p>
              </div>
            </div>

            {/* Card 2: Backend */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-surface-dark hover:border-primary/50 transition-colors duration-300">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-30 transition-opacity">
                <span className="material-symbols-outlined text-[120px] text-white">dns</span>
              </div>
              <div className="relative h-full flex flex-col justify-end p-8">
                <div className="h-10 w-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-white border border-white/20">
                  <span className="material-symbols-outlined">settings_ethernet</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">High-Performance Backends</h3>
                <p className="text-slate-400 text-sm">Scalable API architectures designed for speed, reliability, and massive throughput.</p>
              </div>
            </div>

            {/* Card 3: Web Apps */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-surface-dark hover:border-primary/50 transition-colors duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full flex flex-col justify-end p-8">
                <div className="h-10 w-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-white border border-white/20">
                  <span className="material-symbols-outlined">layers</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Modern Web Applications</h3>
                <p className="text-slate-400 text-sm">Sleek, responsive front-end layers built with modern frameworks like React and Next.js.</p>
              </div>
            </div>

            {/* Card 4: DevOps/Infrastructure */}
            <div className="group relative md:col-span-2 overflow-hidden rounded-xl border border-white/10 bg-surface-dark hover:border-primary/50 transition-colors duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=1000&auto=format&fit=crop')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/80 to-black"></div>
              <div className="relative h-full flex flex-col justify-center items-start p-8 md:w-2/3">
                <div className="h-10 w-10 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 text-white border border-white/20">
                  <span className="material-symbols-outlined">cloud_sync</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Cloud Infrastructure & DevOps</h3>
                <p className="text-slate-300">Automated CI/CD pipelines, container orchestration, and serverless deployments ensuring 99.99% uptime.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section className="py-24 bg-surface-dark/30 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Selected Work</h2>
                <p className="text-slate-400">Engineering excellence in action.</p>
              </div>
              <Link className="text-sm font-medium text-primary hover:text-white flex items-center gap-1 transition-colors" href="#">
                View all projects <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            <div className="flex flex-col gap-8">
              {/* Project 1 */}
              <div className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-8 rounded-2xl bg-background-dark border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-primary/5">
                <div className="order-2 md:order-1 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 text-xs font-mono font-medium text-green-400 bg-green-400/10 rounded-full border border-green-400/20">FINTECH</span>
                    <span className="px-3 py-1 text-xs font-mono font-medium text-slate-400 border border-white/10 rounded-full">v2.4.0</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">Automated XML Report Validator</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Achieved 99.9% accuracy in financial reporting with custom validation algorithms. Processing over 500k transactions daily with real-time error detection.
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-2">
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Python</li>
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">lxml</li>
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Docker</li>
                  </ul>
                </div>
                <div className="order-1 md:order-2 relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-[#1e1e24] group-hover:scale-[1.02] transition-transform duration-500">
                  {/* Mock Code Overlay */}
                  <div className="absolute inset-0 p-6 font-mono text-[10px] md:text-xs text-slate-400 leading-loose opacity-60">
                    <div className="text-blue-400 inline">class</div> ReportValidator:<br />
                    {"  "}<div className="text-purple-400 inline">def</div> validate(self, xml_stream):<br />
                    {"    "}schema = self.load_schema()<br />
                    {"    "}errors = []<br />
                    {"    "}<div className="text-purple-400 inline">try:</div><br />
                    {"      "}schema.assertValid(xml_stream)<br />
                    {"    "}<div className="text-purple-400 inline">except</div> etree.DocumentInvalid <div className="text-purple-400 inline">as</div> e:<br />
                    {"      "}errors.append(e)<br />
                    {"    "}<div className="text-purple-400 inline">return</div> len(errors) === 0
                  </div>
                  <div className="absolute bottom-4 right-4 h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                    <span className="material-symbols-outlined text-green-400">check_circle</span>
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-8 rounded-2xl bg-background-dark border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-primary/5">
                <div className="order-2 md:order-1 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 text-xs font-mono font-medium text-purple-400 bg-purple-400/10 rounded-full border border-purple-400/20">ENTERPRISE ANALYTICS</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">AI-Driven Analytics Engine</h3>
                  <p className="text-slate-400 leading-relaxed">
                    A predictive modeling platform for retail inventory. Reduced stockouts by 34% using a hybrid forecasting model combining ARIMA and LSTM networks.
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-2">
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">TensorFlow</li>
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">FastAPI</li>
                    <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">React</li>
                  </ul>
                </div>
                <div className="order-1 md:order-2 relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-[#1e1e24] group-hover:scale-[1.02] transition-transform duration-500 flex items-center justify-center">
                  {/* Abstract Data Viz */}
                  <div className="flex items-end gap-1 h-32 w-full justify-center px-8 opacity-70">
                    <div className="w-4 bg-primary/20 h-[40%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/30 h-[60%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/40 h-[30%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/50 h-[80%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/60 h-[50%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/80 h-[90%] rounded-t-sm shadow-[0_0_15px_rgba(13,89,242,0.5)]"></div>
                    <div className="w-4 bg-primary/50 h-[70%] rounded-t-sm"></div>
                    <div className="w-4 bg-primary/30 h-[40%] rounded-t-sm"></div>
                  </div>
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-2 py-1 rounded border border-white/10 text-[10px] text-white font-mono">
                    PREDICTION: +14.2%
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background-dark to-[#0F141C]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Ready to scale your vision?</h2>
            <p className="text-xl text-slate-400">Let{`'`}s discuss how we can engineer the future of your business together.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto h-12 px-8 rounded-md bg-white text-background-dark text-sm font-bold hover:bg-slate-200 transition-colors">
                Start a Project
              </button>
              <button className="w-full sm:w-auto h-12 px-8 rounded-md bg-transparent border border-white/20 text-white text-sm font-bold hover:bg-white/5 transition-colors">
                admin@orbit1lab.com
              </button>
            </div>
          </div>
        </section>
      </main>

      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background-dark pt-16 pb-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/20 text-primary">
                  <span className="material-symbols-outlined text-sm">orbit</span>
                </div>
                <span className="text-base font-bold text-white">Orbit1Lab</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Boutique software engineering & AI integration agency. San Francisco, CA.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Sitemap</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link className="hover:text-primary transition-colors" href="#">Home</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">Services</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">Work</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">About</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link className="hover:text-primary transition-colors" href="#">Twitter / X</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">LinkedIn</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">GitHub</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link className="hover:text-primary transition-colors" href="#">Privacy Policy</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="#">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
            <p className="text-xs text-slate-600 font-mono">© 2026 Orbit1Lab. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-slate-500 font-mono">System Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
