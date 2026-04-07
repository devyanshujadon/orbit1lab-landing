"use client";

import { useState, useEffect } from "react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [isDark] = useState(() => typeof window !== 'undefined' && document.documentElement.classList.contains('dark'));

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

  useEffect(() => {
    const observer = new MutationObserver(() => {
      document.documentElement.classList.contains('dark');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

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
      <div 
        className="absolute inset-0 transition-all"
        style={{ background: isDark ? 'rgba(10, 10, 10, 0.9)' : 'rgba(254, 252, 249, 0.9)' }}
        onClick={onClose}
      ></div>
      <div 
        className="relative w-full max-w-4xl transform overflow-hidden rounded-2xl border transition-all backdrop-blur-xl animate-scale-in"
        style={{ 
            borderColor: 'rgba(227, 83, 54, 0.2)',
            backgroundColor: isDark ? 'rgba(20, 20, 20, 0.95)' : 'rgba(254, 252, 249, 0.98)',
            boxShadow: '0 0 60px rgba(227, 83, 54, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Glow ring */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-[#E35336]/20 pointer-events-none z-20"></div>
        
        {/* Top accent line */}
        <div className="absolute -top-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#E35336] to-transparent z-20"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 h-full min-h-[600px]">
          {/* Left side - Form */}
          <div className="lg:col-span-7 p-8 flex flex-col gap-8 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold tracking-tight" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>
                  Technical Consultation
                </h2>
                <p className="text-xs font-mono mt-1" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}>
                  SECURE_CHANNEL_ID: <span className="text-[#E35336]">#OB1-994</span>
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="group">
                  <label className="block text-xs font-mono font-medium mb-1.5 ml-1" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--text-secondary)' }}>
                    PROJECT_NAME
                  </label>
                  <input 
                    className="w-full border rounded-lg px-4 py-3 text-sm transition-all outline-none font-display placeholder:text-[var(--text-secondary)]"
                    style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                        color: isDark ? '#FAFAFA' : 'var(--text-primary)',
                    }}
                    placeholder="e.g. Enterprise RAG Pipeline" 
                    type="text" 
                  />
                </div>
                <div className="group">
                  <label className="block text-xs font-mono font-medium mb-1.5 ml-1" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--text-secondary)' }}>
                    TECHNICAL_REQUIREMENTS
                  </label>
                  <textarea 
                    className="w-full border rounded-lg px-4 py-3 text-sm transition-all outline-none font-display placeholder:text-[var(--text-secondary)] resize-none"
                    style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                        color: isDark ? '#FAFAFA' : 'var(--text-primary)',
                    }}
                    placeholder="Describe your architecture needs, current stack, and scalability goals..." 
                    rows={3}
                  ></textarea>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-mono font-medium mb-3 ml-1" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--text-secondary)' }}>
                  REQUIRED_STACK_INTEGRATION
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Next.js', 'LLMs / OpenAI', 'AWS', 'Docker', 'FastAPI'].map((tech, i) => (
                    <label key={i} className="relative cursor-pointer group">
                      <input className="peer sr-only" type="checkbox" defaultChecked={i === 2} />
                      <div 
                        className="px-3 py-1.5 rounded border text-xs font-mono transition-all peer-checked:bg-[#E35336]/10 peer-checked:border-[#E35336]/40 peer-checked:text-[#E35336] hover:border-[#E35336]/30"
                        style={{ 
                            backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                            color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--text-secondary)'
                        }}
                      >
                        {tech}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t flex items-center justify-between" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)' }}>
              <p className="text-xs max-w-[200px]" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}>
                Consultation fee waived for qualified enterprise partners.
              </p>
              <button className="group relative flex items-center gap-3 text-white px-6 py-3 rounded-lg font-medium text-sm overflow-hidden transition-all hover:bg-[#d1482d] hover:shadow-xl hover:shadow-[#E35336]/30">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
                <span className="relative z-10">Schedule Discovery Call</span>
                <span className="material-symbols-outlined text-sm relative z-10 transition-transform group-hover:translate-x-1">arrow_forward</span>
              </button>
            </div>
          </div>
          
          {/* Right side - Calendar */}
          <div 
            className="lg:col-span-5 border-l p-8 relative flex flex-col"
            style={{ 
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                backgroundColor: isDark ? 'rgba(10, 10, 10, 0.3)' : 'var(--bg-surface)'
            }}
          >
            <div className={`absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none`}></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-display font-bold" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>October 2024</span>
                <div className="flex gap-1">
                  <button className="p-1 rounded transition-colors" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}>
                    <span className="material-symbols-outlined text-lg">chevron_left</span>
                  </button>
                  <button className="p-1 rounded transition-colors" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}>
                    <span className="material-symbols-outlined text-lg">chevron_right</span>
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-7 mb-2">
                {['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'].map((day, i) => (
                    <div key={i} className="text-[10px] font-mono text-center py-2" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}>{day}</div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-sm">
                {[...Array(7)].map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square p-1"><div className="w-full h-full"></div></div>
                ))}
                {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31].map((day) => (
                    <button 
                        key={day}
                        className="aspect-square p-1 group transition-all"
                    >
                        <div 
                            className={`w-full h-full flex items-center justify-center rounded text-xs font-mono transition-all 
                                ${day === 8 ? 'text-white shadow-lg' : ''}
                                ${[4,5,11,12,18,19,25,26].includes(day) ? 'cursor-not-allowed opacity-30' : 'hover:bg-[#E35336]/10 hover:text-[#E35336]'}`}
                            style={{ 
                                backgroundColor: day === 8 ? '#E35336' : 'transparent',
                                color: day === 8 ? '#FFFFFF' : (isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-primary)')
                            }}
                        >
                            {day}
                        </div>
                    </button>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-sm" style={{ color: '#E35336' }}>schedule</span>
                  <span className="text-xs font-mono" style={{ color: isDark ? '#FAFAFA' : 'var(--text-primary)' }}>AVAILABLE_SLOTS_UTC</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    className="px-3 py-2 rounded border text-xs transition-all text-left flex justify-between items-center"
                    style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                        color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)'
                    }}
                  >
                    09:00 AM - 09:30 AM
                  </button>
                  <button 
                    className="px-3 py-2 rounded border text-xs transition-all text-left flex justify-between items-center"
                    style={{ 
                        backgroundColor: 'rgba(227, 83, 54, 0.1)',
                        borderColor: 'rgba(227, 83, 54, 0.3)',
                        color: '#E35336',
                        boxShadow: '0 0 15px -5px rgba(227, 83, 54, 0.4)'
                    }}
                  >
                    <span>14:30 PM - 15:00 PM</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E35336] animate-pulse"></span>
                  </button>
                  <button 
                    className="px-3 py-2 rounded border text-xs transition-all text-left"
                    style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                        color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--text-secondary)'
                    }}
                  >
                    16:00 PM - 16:30 PM
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 transition-colors z-30"
            style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--text-secondary)' }}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>
    </div>
  );
}