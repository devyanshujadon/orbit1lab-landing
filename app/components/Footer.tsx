"use client";

import { useTheme, useIsDark } from "../hooks/useTheme";
import Link from "next/link";

export default function Footer() {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    const footerLinks = {
        sitemap: [
            { label: "Home", href: "#" },
            { label: "Services", href: "#services" },
            { label: "Work", href: "#work" },
            { label: "About", href: "#" },
        ],
        connect: [
            { label: "Twitter / X", href: "#" },
            { label: "LinkedIn", href: "#" },
            { label: "GitHub", href: "#" },
        ],
        legal: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
        ],
    };

    return (
        <footer className="relative border-t py-16 px-6 lg:px-8 animate-fade-up"
            style={{ 
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                backgroundColor: isDark ? 'rgba(10, 10, 10, 0.5)' : 'var(--bg-surface)',
            }}
        >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E35336]/30 to-transparent"></div>

            <div className="max-w-7xl mx-auto">
                {/* Main footer grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={`text-2xl font-display font-bold tracking-tight ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                                O1Lab
                            </span>
                            <span className="w-2 h-2 rounded-full bg-[#E35336] animate-pulse"></span>
                        </div>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}>
                            Boutique software engineering & AI integration agency. Pune, India.
                        </p>
                    </div>

                    {/* Sitemap */}
                    <div>
                        <h4 className={`text-sm font-display font-bold uppercase tracking-wider mb-6 ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                            Sitemap
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.sitemap.map((link, i) => (
                                <li key={i}>
                                    <Link 
                                        className={`text-sm transition-all duration-300 hover:text-[#E35336] hover:translate-x-1 inline-block ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}
                                        href={link.href}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className={`text-sm font-display font-bold uppercase tracking-wider mb-6 ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                            Connect
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.connect.map((link, i) => (
                                <li key={i}>
                                    <Link 
                                        className={`text-sm transition-all duration-300 hover:text-[#E35336] hover:translate-x-1 inline-block ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}
                                        href={link.href}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className={`text-sm font-display font-bold uppercase tracking-wider mb-6 ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                            Legal
                        </h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link, i) => (
                                <li key={i}>
                                    <Link 
                                        className={`text-sm transition-all duration-300 hover:text-[#E35336] hover:translate-x-1 inline-block ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}
                                        href={link.href}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className={`flex flex-col md:flex-row justify-between items-center pt-8 gap-4 ${isDark ? 'border-white/5' : 'border-black/5'}`}
                    style={{ borderTop: '1px solid ' + (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)') }}
                >
                    <p className={`text-xs font-mono ${isDark ? 'text-white/30' : 'text-[var(--text-secondary)]'}`}>
                        &copy; 2026 Orbit1Lab. All rights reserved.
                    </p>
                    <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full bg-[#27C93F] animate-pulse`}></span>
                        <span className={`text-xs font-mono ${isDark ? 'text-white/40' : 'text-[var(--text-secondary)]'}`}>
                            System Operational
                        </span>
                    </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute bottom-16 right-16 w-16 h-16 border border-[#E35336]/10 rounded-full"></div>
            </div>
        </footer>
    );
}