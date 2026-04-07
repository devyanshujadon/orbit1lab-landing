"use client";

import { useTheme, useIsDark } from "../hooks/useTheme";
import Link from "next/link";

const projects = [
    {
        title: "Automated XML Report Validator",
        category: "FINTECH",
        version: "v2.4.0",
        description: "Achieved 99.9% accuracy in financial reporting with custom validation algorithms. Processing over 500k transactions daily with real-time error detection.",
        tech: ["Python", "lxml", "Docker", "AWS"],
        type: "code",
    },
    {
        title: "AI-Driven Analytics Engine",
        category: "ENTERPRISE ANALYTICS",
        description: "A predictive modeling platform for retail inventory. Reduced stockouts by 34% using a hybrid forecasting model combining ARIMA and LSTM networks.",
        tech: ["TensorFlow", "FastAPI", "React", "PostgreSQL"],
        type: "chart",
    },
];

export default function SelectedWork() {
    const theme = useTheme();
    const isDark = useIsDark(theme);

    return (
        <section id="work" className="py-28 border-y" style={{ borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', backgroundColor: isDark ? 'rgba(20, 20, 20, 0.3)' : 'var(--bg-surface)' }}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 animate-fade-up">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-xs font-mono text-[#E35336]">02</span>
                            <div className="h-px w-16 bg-[#E35336]/30"></div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-2" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>
                            Selected Work
                        </h2>
                        <p style={{ color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)' }}>
                            Engineering excellence in action.
                        </p>
                    </div>
                    <Link 
                        className="group flex items-center gap-2 text-sm font-medium text-[#E35336] hover:text-[#d1482d] transition-colors" 
                        href="#"
                    >
                        <span>View all projects</span>
                        <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                    </Link>
                </div>

                {/* Projects */}
                <div className="flex flex-col gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-8 rounded-2xl border transition-all duration-500 hover:border-[#E35336] hover:shadow-xl hover:shadow-[#E35336]/5 animate-fade-up"
                            style={{ 
                                animationDelay: `${index * 0.15 + 0.3}s`,
                                backgroundColor: isDark ? 'rgba(10, 10, 10, 0.8)' : 'var(--bg-primary)',
                                borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                            }}
                        >
                            {/* Project Info */}
                            <div className="order-2 md:order-1 space-y-6">
                                <div className="flex items-center gap-3 flex-wrap">
                                    <span className="px-3 py-1 text-xs font-mono font-medium text-[#E35336] bg-[#E35336]/10 rounded-full border border-[#E35336]/20">
                                        {project.category}
                                    </span>
                                    <span className="px-3 py-1 text-xs font-mono font-medium" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)', border: '1px solid ' + (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)') }}>
                                        {project.version}
                                    </span>
                                </div>
                                <h3 className={`text-2xl md:text-3xl font-display font-bold transition-colors duration-300 group-hover:text-[#E35336] ${isDark ? 'text-white' : 'var(--text-primary)'}`}>
                                    {project.title}
                                </h3>
                                <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-[var(--text-secondary)]'}`}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {project.tech.map((t, i) => (
                                        <span 
                                            key={i} 
                                            className="text-xs px-2 py-1 rounded"
                                            style={{ 
                                                backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                                                color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--text-secondary)'
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Visual Preview */}
                            <div className="order-1 md:order-2 relative aspect-video rounded-xl overflow-hidden border transition-all duration-500 group-hover:scale-[1.02]"
                                style={{ 
                                    borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                                    backgroundColor: isDark ? '#0D0D0D' : '#1A1A1A',
                                }}
                            >
                                {/* Terminal window for code type */}
                                {project.type === 'code' && (
                                    <>
                                        <div className={`flex items-center gap-2 px-4 py-2 border-b ${isDark ? 'border-white/5' : 'border-white/5'}`}>
                                            <div className="flex gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                                            </div>
                                            <span className="ml-3 text-[10px] text-[#6B6B6B] font-mono">validator.py</span>
                                        </div>
                                        <div className="p-4 font-mono text-[9px] md:text-[11px] leading-relaxed">
                                            <div><span className="text-[#C792EA]">class</span> <span className="text-[#FFCB6B]">ReportValidator</span>:</div>
                                            <div className="pl-4"><span className="text-[#82AAFF]">def</span> <span className="text-[#FFCB6B]">validate</span>(self, xml_stream):</div>
                                            <div className="pl-8">schema = self.load_schema()</div>
                                            <div className="pl-8">errors = []</div>
                                            <div className="pl-8"><span className="text-[#82AAFF]">try</span>:</div>
                                            <div className="pl-12">schema.assertValid(xml_stream)</div>
                                            <div className="pl-8"><span className="text-[#82AAFF]">except</span> etree.DocumentInvalid <span className="text-[#C792EA]">as</span> e:</div>
                                            <div className="pl-12">errors.append(e)</div>
                                            <div className="pl-8"><span className="text-[#82AAFF]">return</span> len(errors) == 0</div>
                                        </div>
                                        {/* Success indicator */}
                                        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#27C93F]/20 flex items-center justify-center border border-[#27C93F]/30">
                                            <span className="material-symbols-outlined text-[#27C93F] text-lg">check_circle</span>
                                        </div>
                                    </>
                                )}

                                {/* Chart visualization for analytics type */}
                                {project.type === 'chart' && (
                                    <>
                                        <div className="absolute top-0 left-0 right-0 p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
                                                </div>
                                                <span className="ml-3 text-[10px] text-[#6B6B6B] font-mono">analytics_dashboard</span>
                                            </div>
                                        </div>
                                        <div className="flex items-end justify-center gap-1 h-32 w-full px-4 pt-16">
                                            <div className="w-3 bg-[#E35336]/20 h-[30%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/30 h-[45%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/40 h-[25%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/50 h-[70%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/60 h-[50%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/80 h-[85%] rounded-t-sm shadow-[0_0_15px_rgba(227,83,54,0.4)]"></div>
                                            <div className="w-3 bg-[#E35336]/60 h-[60%] rounded-t-sm"></div>
                                            <div className="w-3 bg-[#E35336]/40 h-[35%] rounded-t-sm"></div>
                                        </div>
                                        {/* Prediction badge */}
                                        <div className="absolute top-14 right-4 px-3 py-1.5 rounded-lg bg-[#27C93F]/10 border border-[#27C93F]/30 backdrop-blur-sm">
                                            <span className="text-[10px] font-mono text-[#27C93F]">PREDICTION: +14.2%</span>
                                        </div>
                                    </>
                                )}

                                {/* Scan line effect */}
                                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                                    <div className="absolute inset-0 animate-scanline opacity-10" style={{ background: 'linear-gradient(transparent 50%, rgba(227,83,54,0.1) 50%)', backgroundSize: '100% 4px' }}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}