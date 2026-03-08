"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background-dark pt-16 pb-8 px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-base font-bold text-white">O1Lab</span>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Boutique software engineering & AI integration agency. Pune, India.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-white mb-4">Sitemap</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link className="hover:text-primary transition-colors" href="#">Home</Link></li>
                            <li><Link className="hover:text-primary transition-colors" href="#services">Services</Link></li>
                            <li><Link className="hover:text-primary transition-colors" href="#work">Work</Link></li>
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
    );
}
