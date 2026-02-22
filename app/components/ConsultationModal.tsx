"use client";

import { useEffect } from 'react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div aria-modal="true" className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto" role="dialog">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl transform overflow-hidden rounded-2xl border border-white/10 bg-[#09090B]/90 shadow-glow-blue transition-all backdrop-blur-xl">
        <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/20 pointer-events-none z-20"></div>
        <div className="absolute -top-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 h-full min-h-[600px]">
          <div className="lg:col-span-7 p-8 flex flex-col gap-8 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">Technical Consultation</h2>
                <p className="text-xs text-slate-400 font-mono mt-1">SECURE_CHANNEL_ID: <span className="text-primary">#OB1-994</span></p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-mono font-medium text-slate-400 mb-1.5 ml-1">PROJECT_NAME</label>
                  <input className="w-full bg-surface-dark/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:bg-surface-dark transition-all outline-none font-display" placeholder="e.g. Enterprise RAG Pipeline" type="text" />
                </div>
                <div className="group">
                  <label className="block text-xs font-mono font-medium text-slate-400 mb-1.5 ml-1">TECHNICAL_REQUIREMENTS</label>
                  <textarea className="w-full bg-surface-dark/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:bg-surface-dark transition-all outline-none font-display resize-none" placeholder="Describe your architecture needs, current stack, and scalability goals..." rows={3}></textarea>
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono font-medium text-slate-400 mb-3 ml-1">REQUIRED_STACK_INTEGRATION</label>
                <div className="flex flex-wrap gap-2">
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      Python
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      Next.js
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input defaultChecked={true} className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      LLMs / OpenAI
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      AWS
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      Docker
                    </div>
                  </label>
                  <label className="relative cursor-pointer group">
                    <input className="peer sr-only" type="checkbox" />
                    <div className="px-3 py-1.5 rounded bg-surface-dark border border-white/10 text-xs font-mono text-slate-400 transition-all peer-checked:bg-primary/10 peer-checked:border-primary/40 peer-checked:text-primary hover:border-white/20">
                      FastAPI
                    </div>
                  </label>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
              <p className="text-xs text-slate-500 max-w-[200px]">Consultation fee waived for qualified enterprise partners.</p>
              <button className="relative group flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-lg font-medium text-sm overflow-hidden transition-all hover:bg-blue-600 shadow-[0_0_20px_-5px_rgba(13,89,242,0.4)] hover:shadow-[0_0_25px_-5px_rgba(13,89,242,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
                <span>Schedule Discovery Call</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 bg-surface-dark/30 border-l border-white/5 p-8 relative flex flex-col">
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-white">October 2024</span>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg">chevron_left</span></button>
                  <button className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg">chevron_right</span></button>
                </div>
              </div>
              <div className="grid grid-cols-7 mb-2">
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">MO</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">TU</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">WE</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">TH</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">FR</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">SA</div>
                <div className="text-[10px] font-mono text-center text-slate-500 py-2">SU</div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-sm">
                <div className="aspect-square p-1"><div className="w-full h-full"></div></div>
                <div className="aspect-square p-1"><div className="w-full h-full"></div></div>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">1</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">2</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">3</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">4</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">5</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">6</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">7</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded bg-primary text-white shadow-[0_0_10px_rgba(13,89,242,0.5)] font-bold text-xs font-mono">8</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">9</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">10</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">11</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">12</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">13</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">14</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">15</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">16</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">17</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">18</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">19</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">20</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">21</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">22</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">23</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">24</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">25</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-600 cursor-not-allowed text-xs font-mono">26</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">27</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">28</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">29</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">30</div></button>
                <button className="aspect-square p-1 group"><div className="w-full h-full flex items-center justify-center rounded text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-xs font-mono">31</div></button>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                  <span className="text-xs font-mono text-white">AVAILABLE_SLOTS_UTC</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-3 py-2 rounded border border-white/10 bg-white/5 text-xs text-slate-300 hover:border-primary/50 hover:text-white hover:bg-white/10 transition-all text-left">
                    09:00 AM - 09:30 AM
                  </button>
                  <button className="px-3 py-2 rounded border border-primary/50 bg-primary/10 text-xs text-white shadow-[0_0_10px_-5px_rgba(13,89,242,0.5)] transition-all text-left flex justify-between items-center">
                    <span>14:30 PM - 15:00 PM</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
                  </button>
                  <button className="px-3 py-2 rounded border border-white/10 bg-white/5 text-xs text-slate-300 hover:border-primary/50 hover:text-white hover:bg-white/10 transition-all text-left">
                    16:00 PM - 16:30 PM
                  </button>
                </div>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white transition-colors z-30">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>
    </div>
  );
}
