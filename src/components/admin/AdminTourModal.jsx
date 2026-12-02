import React from 'react';
import { X, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ADMIN_TOUR_STEPS } from './AdminHelpGuidePanel';

export default function AdminTourModal({ isOpen, step, onStepChange, onClose, onNavigate }) {
  if (!isOpen) return null;

  const total = ADMIN_TOUR_STEPS.length;
  const safeIndex = Math.max(0, Math.min(total - 1, step));
  const current = ADMIN_TOUR_STEPS[safeIndex];
  const StepIcon = current.icon || Sparkles;
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === total - 1;

  const handleNext = () => {
    if (isLast) {
      onClose();
      return;
    }
    const nextIdx = safeIndex + 1;
    onStepChange(nextIdx);
    const nextTarget = ADMIN_TOUR_STEPS[nextIdx]?.targetTab;
    if (nextTarget && onNavigate) onNavigate(nextTarget);
  };

  const handlePrev = () => {
    if (isFirst) return;
    const prevIdx = safeIndex - 1;
    onStepChange(prevIdx);
    const prevTarget = ADMIN_TOUR_STEPS[prevIdx]?.targetTab;
    if (prevTarget && onNavigate) onNavigate(prevTarget);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#18191D] border border-white/15 rounded-2xl shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress Bar */}
        <div className="h-1 w-full bg-white/[0.08]">
          <div
            className="h-full bg-amber-400 transition-all duration-300"
            style={{ width: `${((safeIndex + 1) / total) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-white/[0.08] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
              <StepIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
                {current.badge} • {safeIndex + 1} / {total}
              </div>
              <h3 className="text-base font-semibold text-white mt-0.5">{current.title}</h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/45 hover:text-white hover:bg-white/10 transition-colors"
            title="Skip Tour"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 text-xs">
          <p className="text-white/80 leading-relaxed text-[13px]">{current.description}</p>

          <div className="bg-[#111214] border border-white/[0.07] rounded-xl p-4 space-y-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-white/45">Quick Tips</div>
            {current.tips.map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2 text-white/70 leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 bg-[#111214] border-t border-white/[0.08] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-white/50 hover:text-white transition-colors px-2 py-1.5"
          >
            Skip Tour
          </button>

          <div className="flex items-center gap-2">
            {!isFirst && (
              <button
                type="button"
                onClick={handlePrev}
                className="px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111214] text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>{isLast ? 'Finish Tour' : 'Next'}</span>
              {!isLast && <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
