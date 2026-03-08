"use client";

export default function TechStack() {
    return (
        <section className="border-y border-white/5 bg-white/[0.02] py-10 overflow-hidden relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-background-dark to-transparent"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-background-dark to-transparent"></div>

            <div className="flex w-max animate-marquee items-center gap-16 md:gap-24 opacity-60 hover:opacity-100 transition-opacity duration-500">
                {/* Logos */}
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">terminal</span> Python
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">api</span> FastAPI
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">dataset</span> PostgreSQL
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">deployed_code</span> Docker
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">javascript</span> Next.js
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">cloud</span> AWS
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">psychology</span> PyTorch
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">memory</span> TensorFlow
                </div>

                {/* Duplicate for loop */}
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">terminal</span> Python
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">api</span> FastAPI
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">dataset</span> PostgreSQL
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">deployed_code</span> Docker
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">javascript</span> Next.js
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-semibold text-lg font-mono">
                    <span className="material-symbols-outlined">cloud</span> AWS
                </div>
            </div>
        </section>
    );
}
