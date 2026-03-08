"use client";

import Link from "next/link";

interface HeroProps {
    onBookConsultation: () => void;
}

export default function Hero({ onBookConsultation }: HeroProps) {
    return (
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
                    <button onClick={onBookConsultation} className="group flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-primary text-white text-sm font-semibold hover:bg-blue-600 transition-all shadow-[0_0_20px_-5px_rgba(13,89,242,0.5)]">
                        Book Consultation
                        <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">chevron_right</span>
                    </button>
                    <Link href="#work" className="flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white/5 text-white text-sm font-semibold border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm">
                        View Work
                        <span className="material-symbols-outlined text-base text-slate-400">code</span>
                    </Link>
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
    );
}
