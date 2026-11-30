import React from 'react';

interface PortfolioDemoBadgeProps {
  variant?: 'customer' | 'receiver';
}

export const PortfolioDemoBadge: React.FC<PortfolioDemoBadgeProps> = ({
  variant = 'customer',
}) => {
  const surfaceClasses =
    variant === 'receiver'
      ? 'bg-slate-950/75 border-sky-300/20 text-slate-100 shadow-[0_8px_28px_rgba(2,6,23,0.45)]'
      : 'bg-slate-900/80 border-white/20 text-slate-50 shadow-[0_8px_28px_rgba(15,23,42,0.22)]';

  return (
    <div
      role="status"
      aria-label="Live Portfolio Showcase by Apex Interactive and Josiah Hernandez"
      className={`fixed bottom-4 left-4 z-[9999] select-none pointer-events-none inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full backdrop-blur-md border transition-colors ${surfaceClasses}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
      </span>

      <span className="hidden sm:inline text-[11px] font-medium tracking-[0.06em] leading-none whitespace-nowrap">
        <span className="text-sky-300 font-semibold">LIVE DEMO</span>
        <span className="mx-1.5 text-slate-400">•</span>
        <span className="font-semibold tracking-[0.08em] text-white">APEX INTERACTIVE</span>
        <span className="mx-1.5 text-slate-400">—</span>
        <span className="text-slate-200 font-normal tracking-normal">by Josiah Hernandez</span>
      </span>

      <span className="inline sm:hidden text-[10px] font-medium tracking-[0.05em] leading-none whitespace-nowrap">
        <span className="font-semibold text-white">APEX INTERACTIVE</span>
        <span className="mx-1 text-slate-400">•</span>
        <span className="text-slate-200 font-normal">Josiah H.</span>
      </span>
    </div>
  );
};
