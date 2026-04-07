"use client";

import Link from "next/link";
import { useTheme, useIsDark } from "../hooks/useTheme";

interface HeroProps {
    onBookConsultation: () => void;
}

export default function Hero({ onBookConsultation }: HeroProps) {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    const titleLines = ["Engineering Intelligent Systems", "& Scalable Architecture"];

    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen py-32 px-6 lg:px-8 overflow-hidden">
            {/* Animated Grid Background */}
            <div className={`absolute inset-0 z-0 ${isDark ? 'bg-grid-pattern opacity-30' : 'bg-grid-pattern opacity-40'}`}></div>
            
            {/* Floating Geometric Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Large circle - top right */}
                <div className={`absolute top-20 right-10 w-64 h-64 rounded-full border-2 border-[#E35336]/20 animate-float ${isDark ? 'opacity-30' : 'opacity-60'}`}></div>
                
                {/* Accent circle - bottom left */}
                <div className="absolute bottom-40 left-10 w-40 h-40 rounded-full bg-[#E35336]/10 animate-float-delayed"></div>
                
                {/* Small decorative dots */}
                <div className={`absolute top-32 left-[20%] w-3 h-3 rounded-full bg-[#E35336] animate-pulse animate-scale-in`} style={{ animationDelay: '0.2s' }}></div>
                <div className={`absolute top-48 right-[15%] w-2 h-2 rounded-full bg-[#E35336]/50 animate-pulse animate-scale-in`} style={{ animationDelay: '0.4s' }}></div>
                <div className={`absolute bottom-32 right-[25%] w-4 h-4 rounded-full bg-[#E35336]/30 animate-pulse animate-scale-in`} style={{ animationDelay: '0.6s' }}></div>
                
                {/* Diagonal line accents */}
                <div className="absolute top-40 left-0 w-32 h-px bg-gradient-to-r from-[#E35336]/0 via-[#E35336]/50 to-[#E35336]/0 rotate-12"></div>
                <div className="absolute bottom-20 right-0 w-40 h-px bg-gradient-to-l from-[#E35336]/0 via-[#E35336]/50 to-[#E35336]/0 -rotate-12"></div>
            </div>

            {/* Glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E35336]/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
                {/* Status badge */}
                <div className="inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-mono font-medium mb-8 transition-all duration-700 animate-fade-up"
                    style={{ background: isDark ? 'rgba(227, 83, 54, 0.1)' : 'rgba(227, 83, 54, 0.08)', borderColor: 'rgba(227, 83, 54, 0.3)', color: '#E35336' }}
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E35336] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E35336]"></span>
                    </span>
                    ACCEPTING NEW CLIENTS Q1 2026
                </div>

                {/* Main title with clip-path reveal */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-[1.05] mb-6">
                    {titleLines.map((line, index) => (
                        <span 
                            key={index}
                            className={`block ${isDark ? 'text-white' : 'text-[var(--text-primary)]'} animate-text-reveal`}
                            style={{ animationDelay: `${index * 0.15 + 0.2}s` }}
                        >
                            {line}
                        </span>
                    ))}
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl max-w-2xl leading-relaxed mb-10 animate-fade-up"
                    style={{ animationDelay: '0.6s', color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)' }}
                >
                    We build the engines that power the next generation of business. 
                    <span className="text-[#E35336]"> Bespoke engineering</span> for complex problems.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center animate-fade-up"
                    style={{ animationDelay: '0.8s' }}
                >
                    <button 
                        onClick={onBookConsultation}
                        className="group flex items-center justify-center gap-2 h-14 px-10 rounded-full bg-[#E35336] text-white text-sm font-bold hover:bg-[#d1482d] transition-all hover:scale-105 hover:shadow-xl hover:shadow-[#E35336]/40 active:scale-95"
                    >
                        <span>Book Consultation</span>
                        <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </button>
                    <Link 
                        href="#work"
                        className={`group flex items-center justify-center gap-2 h-14 px-10 rounded-full text-sm font-bold border-2 transition-all hover:scale-105 active:scale-95 ${isDark ? 'border-white/20 text-white hover:border-[#E35336] hover:text-[#E35336]' : 'border-black/10 text-[var(--text-primary)] hover:border-[#E35336] hover:text-[#E35336]'}`}
                    >
                        <span>View Work</span>
                        <span className="material-symbols-outlined text-lg text-[#E35336] opacity-0 group-hover:opacity-100 transition-opacity">code</span>
                    </Link>
                </div>
            </div>

            {/* Code snippet decoration */}
            <div className="mt-16 relative w-full max-w-3xl mx-auto rounded-2xl border overflow-hidden transition-all duration-700 animate-scale-in"
                style={{ animationDelay: '1s', borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)', background: isDark ? '#0D0D0D' : '#1A1A1A' }}
            >
                {/* Window header */}
                <div className={`flex items-center gap-2 px-4 py-3 border-b ${isDark ? 'border-white/5' : 'border-white/5'}`}>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                    </div>
                    <span className="ml-4 text-xs text-[#6B6B6B] font-mono">main.py</span>
                </div>
                
                {/* Code content */}
                <div className="p-5 overflow-x-auto">
                    <pre className="font-mono text-xs sm:text-sm leading-relaxed">
                        <span className="text-[#C792EA]">import</span> torch{"\n"}
                        <span className="text-[#C792EA]">from</span> orbit_core <span className="text-[#C792EA]">import</span> NeuralEngine, DataPipeline{"\n\n"}
                        <span className="text-[#6B6B6B]"># Initialize the AI Model</span>{"\n"}
                        <span className="text-[#82AAFF]">def</span> <span className="text-[#FFCB6B]">initialize_system</span>(config):{"\n"}
                        {"    "}engine = NeuralEngine(model=<span className="text-[#C3E88D]">{`"transformer-xl"`}</span>, device=<span className="text-[#C3E88D]">{`"cuda"`}</span>){"\n"}
                        {"    "}pipeline = DataPipeline(source=config.source, batch_size=<span className="text-[#F78C6C]">64</span>){"\n\n"}
                        {"    "}<span className="text-[#C792EA]">print</span>(<span className="text-[#C3E88D]">{`f"System initialized with {engine.parameters()} parameters."`}</span>){"\n"}
                        {"    "}<span className="text-[#C792EA]">return</span> engine.connect(pipeline)
                    </pre>
                </div>
                
                {/* Glow effect at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E35336]/50 to-transparent"></div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up"
                style={{ animationDelay: '1.2s' }}
            >
                <span className={`text-xs font-mono ${isDark ? 'text-white/40' : 'text-[var(--text-secondary)]'}`}>SCROLL</span>
                <div className="w-px h-8 bg-gradient-to-b from-[#E35336] to-transparent"></div>
            </div>
        </section>
    );
}