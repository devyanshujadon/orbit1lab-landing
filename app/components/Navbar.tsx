"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme, useIsDark } from "../hooks/useTheme";

interface NavbarProps {
    onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const theme = useTheme();
    const isDark = useIsDark(theme);
    const isSpaceTheme = theme === 'space';

    const cycleTheme = () => {
        const html = document.documentElement;
        if (theme === 'light') {
            html.classList.remove('light');
            html.classList.add('dark');
        } else if (theme === 'dark') {
            html.classList.remove('dark');
            html.classList.add('space');
        } else {
            html.classList.remove('space');
            html.classList.add('light');
        }
    };

    const getThemeIcon = () => {
        if (theme === 'light') return '☀';
        if (theme === 'dark') return '☾';
        return '✦';
    };

    const getThemeLabel = () => {
        if (theme === 'light') return 'Light';
        if (theme === 'dark') return 'Dark';
        return 'Space';
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const handleContactClick = () => {
        onContactClick();
        closeMenu();
    };

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 animate-fade-up">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className={`relative mt-4 rounded-full border backdrop-blur-xl transition-all duration-300 ${isDark ? 'bg-black/60 border-white/10' : 'bg-white/60 border-black/5'}`}>
                        <div className="flex h-16 items-center justify-between px-6">
                            <div className="flex items-center gap-3">
                                <span className={`text-xl font-bold tracking-tight font-display ${isDark ? 'text-white' : 'text-[var(--text-primary)]'}`}>O1Lab</span>
                            </div>
                            
                            <nav className="hidden md:flex items-center gap-8">
                                {["Services", "Work", "Methodology"].map((item) => (
                                    <Link 
                                        key={item}
                                        className={`text-sm font-medium transition-all duration-300 hover:text-[#E35336] relative group ${isDark ? 'text-white/70' : 'text-[var(--text-secondary)]'}`}
                                        href={`#${item.toLowerCase()}`}
                                    >
                                        {item}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E35336] transition-all duration-300 group-hover:w-full"></span>
                                    </Link>
                                ))}
                            </nav>

                            <div className="flex items-center gap-4">
                            <button
                                    onClick={cycleTheme}
                                    className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${isDark || isSpaceTheme ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
                                    aria-label="Toggle theme"
                                >
                                    <span className="relative w-5 h-5 flex items-center justify-center text-lg">
                                        {getThemeIcon()}
                                    </span>
                                </button>

                                <button 
                                    onClick={onContactClick}
                                    className="hidden md:flex items-center gap-2 rounded-full bg-[#E35336] px-6 py-2 text-sm font-bold text-white hover:bg-[#d1482d] transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#E35336]/30 active:scale-95"
                                >
                                    <span>Contact Us</span>
                                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                                </button>

                                <button 
                                    onClick={toggleMenu} 
                                    className={`md:hidden p-2 transition-colors ${isDark ? 'text-white' : 'text-[var(--text-primary)]'}`}
                                    aria-label="Toggle menu"
                                >
                                    <span className="material-symbols-outlined">{isMenuOpen ? "close" : "menu"}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[60] transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                style={{ background: isDark ? 'rgba(10, 10, 10, 0.98)' : 'rgba(254, 252, 249, 0.98)' }}
            >
                <div className="flex flex-col h-full p-6 pt-24">
                    <nav className="flex flex-col gap-8">
                        {["Services", "Work", "Methodology"].map((item, index) => (
                            <Link
                                key={item}
                                className={`text-3xl font-display font-bold transition-all duration-300 hover:text-[#E35336] ${isDark ? 'text-white' : 'text-[var(--text-primary)]'}`}
                                href={`#${item.toLowerCase()}`}
                                onClick={closeMenu}
                                style={{ transform: isMenuOpen ? 'translateX(0)' : 'translateX(-20px)', opacity: isMenuOpen ? 1 : 0, transitionDelay: `${index * 100}ms` }}
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-auto pb-12 flex flex-col gap-6">
                        <button
                            onClick={cycleTheme}
                            className={`w-full flex items-center justify-center gap-3 rounded-full py-4 text-lg font-bold transition-all ${isDark || isSpaceTheme ? 'bg-white/10 text-white' : 'bg-black/5 text-[var(--text-primary)]'}`}
                        >
                            <span>{getThemeIcon()} {getThemeLabel()} Mode</span>
                        </button>
                        <button
                            onClick={handleContactClick}
                            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#E35336] py-4 text-lg font-bold text-white hover:bg-[#d1482d] transition-all"
                        >
                            <span>Contact Us</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}