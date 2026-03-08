"use client";

import { useState } from "react";
import Link from "next/link";

interface NavbarProps {
    onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const handleContactClick = () => {
        onContactClick();
        closeMenu();
    };

    return (
        <>
            <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-bold tracking-tight text-white">O1Lab</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#services">Services</Link>
                        <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#work">Work</Link>
                        <Link className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#methodology">Methodology</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button onClick={onContactClick} className="hidden md:flex items-center gap-2 rounded-full bg-white/5 px-6 py-2 text-sm font-medium text-white hover:bg-white/10 transition-all border border-white/5">
                            <span>Contact Us</span>
                        </button>
                        <button onClick={toggleMenu} className="md:hidden p-2 text-slate-400 hover:text-white transition-colors" aria-label="Toggle menu">
                            <span className="material-symbols-outlined">{isMenuOpen ? "close" : "menu"}</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[60] bg-background-dark/95 backdrop-blur-xl transition-all duration-300 md:hidden ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex flex-col h-full p-6">
                    <div className="flex justify-between items-center mb-12">
                        <span className="text-lg font-bold tracking-tight text-white">O1Lab</span>
                        <button onClick={closeMenu} className="p-2 text-slate-400 hover:text-white">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <nav className="flex flex-col gap-6">
                        <Link
                            className="text-2xl font-semibold text-white hover:text-primary transition-colors"
                            href="#services"
                            onClick={closeMenu}
                        >
                            Services
                        </Link>
                        <Link
                            className="text-2xl font-semibold text-white hover:text-primary transition-colors"
                            href="#work"
                            onClick={closeMenu}
                        >
                            Work
                        </Link>
                        <Link
                            className="text-2xl font-semibold text-white hover:text-primary transition-colors"
                            href="#methodology"
                            onClick={closeMenu}
                        >
                            Methodology
                        </Link>
                    </nav>

                    <div className="mt-auto pb-12">
                        <button
                            onClick={handleContactClick}
                            className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-4 text-lg font-bold text-white shadow-lg shadow-primary/20 active:scale-95 transition-all"
                        >
                            <span>Contact Us</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
