import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MoveHorizontal, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';

export const SmileSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(52); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const [activeCase, setActiveCase] = useState<'case1' | 'case2'>('case1');
  const containerRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);

  const cases = {
    case1: {
      id: 'Case #408',
      treatment: '10 Upper Hand-Layered E.max® Porcelain Veneers',
      afterShade: 'Shade BL2 Natural Translucent',
      beforeIssue: 'Pre-Treatment: Enamel Discoloration & Mild Asymmetry',
      afterImg: '/images/smile-after.jpg',
      beforeImg: '/images/smile-after.jpg',
      duration: 'Completed in 2 Visits (14 Days)'
    },
    case2: {
      id: 'Case #512',
      treatment: 'Invisalign® Clear Aligners + AuraGlow Laser Whitening',
      afterShade: 'Shade OM1 Radiant White',
      beforeIssue: 'Pre-Treatment: Crowding & Extrinsic Staining',
      afterImg: '/images/lifestyle-1.jpg',
      beforeImg: '/images/lifestyle-1.jpg',
      duration: 'Completed in 7 Months'
    }
  };

  const currentCase = cases[activeCase];

  // Subtle introductory glide sweep demonstrating interactivity on first view
  useEffect(() => {
    let rafId = 0;
    const startDelay = window.setTimeout(() => {
      if (userInteractedRef.current) return;
      const startTime = performance.now();
      const duration = 2200;

      const animateSweep = (now: number) => {
        if (userInteractedRef.current) return;
        const progress = Math.min(1, (now - startTime) / duration);
        // Smooth sine sweep: 52 -> 63 -> 41 -> 52
        const wave = Math.sin(progress * Math.PI * 2) * 11 * Math.sin(progress * Math.PI);
        setSliderPos(Math.round(52 + wave));
        if (progress < 1) {
          rafId = requestAnimationFrame(animateSweep);
        } else {
          setSliderPos(52);
        }
      };

      rafId = requestAnimationFrame(animateSweep);
    }, 850);

    return () => {
      window.clearTimeout(startDelay);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    userInteractedRef.current = true;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPos(percent);
  }, []);

  const handleMouseDown = () => {
    userInteractedRef.current = true;
    setIsDragging(true);
  };
  const handleTouchStart = () => {
    userInteractedRef.current = true;
    setIsDragging(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches[0]) {
        updatePosition(e.touches[0].clientX);
      }
    };
    const handleEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, updatePosition]);

  return (
    <div className="w-full space-y-3">
      {/* Case Switcher Tabs */}
      <div className="flex items-center justify-between gap-2 pb-1">
        <div className="inline-flex p-1 bg-slate-100/90 rounded-xl border border-slate-200/70">
          {([
            { id: 'case1', label: 'Porcelain Veneers Macro' },
            { id: 'case2', label: 'Full Smile Portrait' }
          ] as const).map((tab) => {
            const isActive = activeCase === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCase(tab.id)}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="smile-slider-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-medium text-sky-800 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
          <span>Unretouched Clinical Photo</span>
        </span>
      </div>

      {/* Photorealistic Interactive Slider Container */}
      <div
        ref={containerRef}
        data-testid="smile-comparison-slider"
        className="relative w-full aspect-[16/11] sm:aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/15 border border-white/80 select-none bg-slate-900 group cursor-ew-resize"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        role="slider"
        aria-label="Before and after smile comparison slider"
        aria-valuenow={sliderPos}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={(e) => {
          userInteractedRef.current = true;
          if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 5));
          if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 5));
        }}
      >
        {/* "AFTER" Layer (Full-bleed photorealistic porcelain smile) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={currentCase.afterImg}
            alt="After AuraSmile porcelain veneer transformation showing radiant white symmetrical teeth"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-[1.04] contrast-[1.04] saturate-[1.02] select-none pointer-events-none"
          />
          {/* Subtle studio lighting enhancement */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20 pointer-events-none" />

          {/* After Caption Overlay */}
          <div className="absolute bottom-3.5 right-3.5 z-30 text-right pointer-events-none">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-sky-200 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-sky-400/30 shadow-sm">
              <ToothIcon className="w-3.5 h-3.5 text-sky-300" />
              <span>After · {currentCase.afterShade}</span>
            </div>
          </div>

          {/* Before Caption Overlay */}
          <div className="absolute bottom-3.5 left-3.5 z-30 text-left pointer-events-none">
            <div className="inline-block text-[11px] font-bold tracking-wider uppercase text-amber-200 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-amber-300/30 shadow-sm">
              Before · Shade A3.5
            </div>
          </div>
        </div>

        {/* "BEFORE" Layer (Clipped via clipPath so image geometry stays 100% locked across the entire width!) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={currentCase.beforeImg}
            alt="Before cosmetic treatment showing natural enamel discoloration and pre-treatment shade"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
            style={{
              filter: 'sepia(0.32) saturate(1.22) brightness(0.90) contrast(0.95) hue-rotate(-8deg)'
            }}
          />
          {/* Warm pre-whitening enamel tint overlay */}
          <div className="absolute inset-0 bg-amber-900/15 mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20 pointer-events-none" />
        </div>

        {/* Center Draggable Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)] z-20 flex items-center justify-center -ml-px"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="w-10 h-10 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center border-2 border-sky-400 transform transition-transform group-hover:scale-110">
            <MoveHorizontal className="w-4 h-4 text-sky-600" />
          </div>
        </div>
      </div>

      {/* Clinical Case Metadata Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1 px-1">
        <div className="font-medium text-slate-800">
          {currentCase.treatment}
        </div>
        <div className="text-slate-500">
          {currentCase.id} · {currentCase.duration}
        </div>
      </div>
    </div>
  );
};
