"use client";

import { useTheme, useIsDark } from "../hooks/useTheme";

interface CTAProps {
    onStartProject: () => void;
}

export default function CTA({ onStartProject }: CTAProps) {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    return (
        <section id="methodology" className="relative py-32 px-6 lg:px-8 overflow-hidden">
            {/* Geometric background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Large circle */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-[#E35336]/10 ${isDark ? 'opacity-30' : 'opacity-50'}`}></div>
                
                {/* Medium circle */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#E35336]/15 animate-float`}></div>
                
                {/* Small accent circles */}
                <div className="absolute top-20 left-20 w-20 h-20 rounded-full bg-[#E35336]/5 animate-float-delayed"></div>
                <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-[#E35336]/10 animate-float"></div>
                
                {/* Grid pattern */}
                <div className={`absolute inset-0 bg-grid-pattern opacity-20`}></div>
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-transparent to-[var(--bg-primary)]"></div>
            </div>

            {/* Glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#E35336]/10 blur-[100px] rounded-full pointer-events-none animate-glow-pulse"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10 animate-fade-up">
                {/* Section marker */}
                <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-[#E35336]/30"></div>
                    <span className="text-xs font-mono text-[#E35336]">03</span>
                    <div className="h-px w-12 bg-[#E35336]/30"></div>
                </div>

                {/* Main heading */}
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>
                    Ready to scale <span className="text-gradient-accent">your vision?</span>
                </h2>

                {/* Subtitle */}
                <p className="text-xl md:text-2xl max-w-xl mx-auto" style={{ color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)' }}>
                    Let&apos;s discuss how we can engineer the future of your business together.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                    <button 
                        onClick={onStartProject}
                        className="group relative flex items-center justify-center gap-3 h-14 px-10 rounded-full bg-[#E35336] text-white text-sm font-bold overflow-hidden transition-all hover:scale-105 active:scale-95"
                    >
                        <span className="relative z-10">Start a Project</span>
                        <span className="material-symbols-outlined text-lg relative z-10 transition-transform group-hover:translate-x-1">arrow_forward</span>
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </button>
                    
                    <a 
                        href="mailto:connect@orbit1lab.com"
                        className={`group flex items-center justify-center gap-3 h-14 px-10 rounded-full text-sm font-bold border-2 transition-all hover:scale-105 active:scale-95 ${isDark ? 'border-white/20 text-white hover:border-[#E35336] hover:text-[#E35336]' : 'border-black/10 text-[var(--text-primary)] hover:border-[#E35336] hover:text-[#E35336]'}`}
                    >
                        <span>connect@orbit1lab.com</span>
                        <span className="material-symbols-outlined text-lg opacity-0 group-hover:opacity-100 transition-opacity">mail</span>
                    </a>
                </div>

                {/* Decorative line under buttons */}
                <div className="pt-8">
                    <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-[#E35336] to-transparent rounded-full"></div>
                </div>
            </div>

            {/* Corner decorations */}
            <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-[#E35336]/20"></div>
            <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-[#E35336]/20"></div>
            <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-[#E35336]/20"></div>
            <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-[#E35336]/20"></div>
        </section>
    );
}