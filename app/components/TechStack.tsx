"use client";

import { useTheme, useIsDark } from "../hooks/useTheme";

const techStack = [
    { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "FastAPI", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
    { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "AWS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "PyTorch", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
    { name: "TensorFlow", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
    { name: "Kubernetes", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
    { name: "GraphQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
    { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
];

export default function TechStack() {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    const doubledTech = [...techStack, ...techStack];

    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E35336]/30 to-transparent"></div>
            
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10"></div>

            <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)] to-[var(--bg-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                <div className="flex w-max animate-marquee items-center gap-16 py-6 animate-fade-up"
                    style={{ animationDelay: '0.2s' }}
                >
                    {doubledTech.map((tech, index) => (
                        <div 
                            key={index}
                            className="group/item flex items-center gap-3 cursor-default"
                        >
                            <div className="w-10 h-10 flex items-center justify-center transition-all duration-300 group-hover/item:scale-110">
                                <img 
                                    src={tech.url} 
                                    alt={tech.name}
                                    className="w-8 h-8 object-contain"
                                    style={{ filter: isDark ? 'brightness(0) invert(1)' : 'none' }}
                                />
                            </div>
                            <span className={`text-sm font-display font-bold tracking-wide transition-all duration-300 group-hover/item:text-[#E35336] ${isDark ? 'text-white/60' : 'text-[var(--text-secondary)]'}`}>
                                {tech.name}
                            </span>
                            <span className="w-2 h-2 rounded-full bg-[#E35336]/30 ml-4"></span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E35336]/30 to-transparent"></div>

            <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-[#E35336] animate-ping"></div>
            <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-[#E35336]/50 animate-ping" style={{ animationDelay: '1s' }}></div>
        </section>
    );
}