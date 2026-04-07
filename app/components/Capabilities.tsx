"use client";

import { useTheme, useIsDark } from "../hooks/useTheme";

const capabilities = [
    {
        title: "Custom AI & LLM Integration",
        description: "Neural networks and custom models tailored to your business logic. From RAG pipelines to fine-tuned transformers.",
        icon: "neurology",
        size: "large",
        gradient: "from-[#E35336]/10 to-transparent",
    },
    {
        title: "High-Performance Backends",
        description: "Scalable API architectures designed for speed, reliability, and massive throughput.",
        icon: "dns",
        size: "small",
    },
    {
        title: "Modern Web Applications",
        description: "Sleek, responsive front-end layers built with modern frameworks like React and Next.js.",
        icon: "layers",
        size: "small",
    },
    {
        title: "Cloud Infrastructure & DevOps",
        description: "Automated CI/CD pipelines, container orchestration, and serverless deployments ensuring 99.99% uptime.",
        icon: "cloud_sync",
        size: "large",
        gradient: "from-transparent to-[#E35336]/10",
    },
];

export default function Capabilities() {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    return (
        <section id="services" className="py-28 px-6 lg:px-8 max-w-7xl mx-auto w-full">
            {/* Section header */}
            <div className="mb-16 animate-fade-up">
                <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-mono text-[#E35336]">01</span>
                    <div className="h-px w-16 bg-[#E35336]/30"></div>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>
                    Core Capabilities
                </h2>
                <p className="text-lg max-w-xl" style={{ color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)' }}>
                    We don&apos;t just write code; we architect solutions that scale with your ambition.
                </p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {capabilities.map((cap, index) => (
                    <div
                        key={index}
                        className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-500 hover:border-[#E35336] hover:shadow-xl hover:shadow-[#E35336]/10 cursor-pointer animate-fade-up`}
                        style={{ 
                            animationDelay: `${index * 0.1 + 0.2}s`,
                            backgroundColor: isDark ? 'rgba(20, 20, 20, 0.8)' : 'var(--bg-surface)',
                            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                        }}
                    >
                        {/* Gradient background on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${cap.gradient || 'from-[#E35336]/5 to-transparent'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                        
                        {/* Corner decorations */}
                        <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-[#E35336]"></div>
                            <div className="absolute top-8 right-8 w-2 h-2 border-t border-r border-[#E35336]/50"></div>
                        </div>

                        <div className="relative p-8 flex flex-col justify-between h-full min-h-[280px]">
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#E35336]/20 ${isDark ? 'bg-white/5' : 'bg-[var(--bg-primary)]'}`}
                                style={{ border: '1px solid ' + (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)') }}
                            >
                                <span className={`material-symbols-outlined text-2xl transition-colors duration-300 group-hover:text-[#E35336] ${isDark ? 'text-white/70' : 'text-[var(--text-secondary)]'}`}>
                                    {cap.icon}
                                </span>
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className={`text-xl md:text-2xl font-display font-bold mb-3 transition-colors duration-300 group-hover:text-[#E35336] ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                                    {cap.title}
                                </h3>
                                <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}>
                                    {cap.description}
                                </p>
                            </div>

                            {/* Arrow indicator */}
                            <div className={`absolute bottom-8 right-8 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                                <span className={`material-symbols-outlined text-lg transition-colors duration-300 group-hover:text-[#E35336] ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}>
                                    arrow_forward
                                </span>
                            </div>
                        </div>

                        {/* Bottom accent line */}
                        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E35336]/0 to-transparent group-hover:via-[#E35336]/50 transition-all duration-500"></div>
                    </div>
                ))}
            </div>
        </section>
    );
}