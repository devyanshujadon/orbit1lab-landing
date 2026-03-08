"use client";

import Link from "next/link";

export default function SelectedWork() {
    return (
        <section id="work" className="py-24 bg-surface-dark/30 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Selected Work</h2>
                        <p className="text-slate-400">Engineering excellence in action.</p>
                    </div>
                    <Link className="text-sm font-medium text-primary hover:text-white flex items-center gap-1 transition-colors" href="#">
                        View all projects <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>

                <div className="flex flex-col gap-8">
                    {/* Project 1 */}
                    <div className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-8 rounded-2xl bg-background-dark border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-primary/5">
                        <div className="order-2 md:order-1 space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 text-xs font-mono font-medium text-green-400 bg-green-400/10 rounded-full border border-green-400/20">FINTECH</span>
                                <span className="px-3 py-1 text-xs font-mono font-medium text-slate-400 border border-white/10 rounded-full">v2.4.0</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">Automated XML Report Validator</h3>
                            <p className="text-slate-400 leading-relaxed">
                                Achieved 99.9% accuracy in financial reporting with custom validation algorithms. Processing over 500k transactions daily with real-time error detection.
                            </p>
                            <ul className="flex flex-wrap gap-2 pt-2">
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Python</li>
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">lxml</li>
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Docker</li>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2 relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-[#1e1e24] group-hover:scale-[1.02] transition-transform duration-500">
                            {/* Mock Code Overlay */}
                            <div className="absolute inset-0 p-6 font-mono text-[10px] md:text-xs text-slate-400 leading-loose opacity-60">
                                <div className="text-blue-400 inline">class</div> ReportValidator:<br />
                                {"  "}<div className="text-purple-400 inline">def</div> validate(self, xml_stream):<br />
                                {"    "}schema = self.load_schema()<br />
                                {"    "}errors = []<br />
                                {"    "}<div className="text-purple-400 inline">try:</div><br />
                                {"      "}schema.assertValid(xml_stream)<br />
                                {"    "}<div className="text-purple-400 inline">except</div> etree.DocumentInvalid <div className="text-purple-400 inline">as</div> e:<br />
                                {"      "}errors.append(e)<br />
                                {"    "}<div className="text-purple-400 inline">return</div> len(errors) === 0
                            </div>
                            <div className="absolute bottom-4 right-4 h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                                <span className="material-symbols-outlined text-green-400">check_circle</span>
                            </div>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center p-8 rounded-2xl bg-background-dark border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-primary/5">
                        <div className="order-2 md:order-1 space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 text-xs font-mono font-medium text-purple-400 bg-purple-400/10 rounded-full border border-purple-400/20">ENTERPRISE ANALYTICS</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">AI-Driven Analytics Engine</h3>
                            <p className="text-slate-400 leading-relaxed">
                                A predictive modeling platform for retail inventory. Reduced stockouts by 34% using a hybrid forecasting model combining ARIMA and LSTM networks.
                            </p>
                            <ul className="flex flex-wrap gap-2 pt-2">
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">TensorFlow</li>
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">FastAPI</li>
                                <li className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">React</li>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2 relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-[#1e1e24] group-hover:scale-[1.02] transition-transform duration-500 flex items-center justify-center">
                            {/* Abstract Data Viz */}
                            <div className="flex items-end gap-1 h-32 w-full justify-center px-8 opacity-70">
                                <div className="w-4 bg-primary/20 h-[40%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/30 h-[60%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/40 h-[30%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/50 h-[80%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/60 h-[50%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/80 h-[90%] rounded-t-sm shadow-[0_0_15px_rgba(13,89,242,0.5)]"></div>
                                <div className="w-4 bg-primary/50 h-[70%] rounded-t-sm"></div>
                                <div className="w-4 bg-primary/30 h-[40%] rounded-t-sm"></div>
                            </div>
                            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-2 py-1 rounded border border-white/10 text-[10px] text-white font-mono">
                                PREDICTION: +14.2%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
