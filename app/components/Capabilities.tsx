"use client";

export default function Capabilities() {
    return (
        <section id="services" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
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
    );
}
