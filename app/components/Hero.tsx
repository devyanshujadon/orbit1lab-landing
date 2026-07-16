"use client";

interface HeroProps {
  onBookCall: () => void;
  onEstimate: () => void;
}

const audiences = ["Startups", "Founders", "Ops teams", "Growing businesses"];

export default function Hero({ onBookCall, onEstimate }: HeroProps) {
  return (
    <section className="relative min-h-[100dvh] pt-24 md:pt-28 pb-16 md:pb-20 flex flex-col">
      <div className="container-site flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <p
              className="text-[13px] text-muted mb-6 opacity-0 animate-fade-up"
              style={{ animationFillMode: "forwards" }}
            >
              Software studio in Pune
            </p>

            <h1
              className="font-display font-bold text-[2.5rem] sm:text-5xl md:text-[3.6rem] lg:text-[4rem] tracking-[-0.04em] leading-[1.02] text-main mb-6 max-w-[15ch] text-balance opacity-0 animate-fade-up"
              style={{ animationFillMode: "forwards", animationDelay: "0.06s" }}
            >
              AI-powered software built to ship.
            </h1>

            <p
              className="text-base md:text-lg text-muted leading-relaxed max-w-[32rem] mb-9 opacity-0 animate-fade-up"
              style={{ animationFillMode: "forwards", animationDelay: "0.12s" }}
            >
              MVPs, internal tools, and product builds for startups and growing
              teams. Clear timelines. Full code ownership.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 opacity-0 animate-fade-up"
              style={{ animationFillMode: "forwards", animationDelay: "0.18s" }}
            >
              <button onClick={onBookCall} className="btn-primary w-full sm:w-auto">
                Book a discovery call
              </button>
              <button onClick={onEstimate} className="btn-secondary w-full sm:w-auto">
                Get a free estimate
              </button>
            </div>
          </div>

          <div
            className="lg:col-span-4 opacity-0 animate-fade-up"
            style={{ animationFillMode: "forwards", animationDelay: "0.2s" }}
          >
            <div className="border-t border-line pt-6 space-y-5">
              {[
                { label: "Ownership", value: "You keep the code" },
                { label: "Process", value: "Fixed milestones" },
                { label: "Contact", value: "Weekly demos" },
              ].map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-4">
                  <span className="text-[12px] uppercase tracking-[0.12em] text-faint font-medium">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-main text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-16 md:mt-20 pt-6 border-t border-line opacity-0 animate-fade-up"
          style={{ animationFillMode: "forwards", animationDelay: "0.28s" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-faint shrink-0">
              Built for
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {audiences.map((item, i) => (
                <span key={item} className="flex items-center gap-5 text-sm text-main/80">
                  {i > 0 && (
                    <span className="hidden sm:inline text-faint/50" aria-hidden>
                      /
                    </span>
                  )}
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
