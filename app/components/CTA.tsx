"use client";

interface CTAProps {
    onStartProject: () => void;
}

export default function CTA({ onStartProject }: CTAProps) {
    return (
        <section id="methodology" className="py-32 px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background-dark to-[#0F141C]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Ready to scale your vision?</h2>
                <p className="text-xl text-slate-400">Let{`'`}s discuss how we can engineer the future of your business together.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <button onClick={onStartProject} className="w-full sm:w-auto h-12 px-8 rounded-md bg-white text-background-dark text-sm font-bold hover:bg-slate-200 transition-colors">
                        Start a Project
                    </button>
                    <button className="w-full sm:w-auto h-12 px-8 rounded-md bg-transparent border border-white/20 text-white text-sm font-bold hover:bg-white/5 transition-colors">
                        connect@orbit1lab.com
                    </button>
                </div>
            </div>
        </section>
    );
}
