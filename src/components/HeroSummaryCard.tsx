import React from 'react';
import { CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import { CalculationResult } from '../types';
import { formatNumber } from '../utils/calculator';

interface HeroSummaryCardProps {
  res: CalculationResult;
  onNavigateToTab?: (tab: any) => void;
}

export const HeroSummaryCard: React.FC<HeroSummaryCardProps> = ({
  res,
  onNavigateToTab,
}) => {
  return (
    <div className="space-y-4">
      {/* Primary Hero Card */}
      <section className="relative overflow-hidden bg-[#005032] text-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-lg shadow-[#005032]/10 transition-all">
        <div className="relative z-10 space-y-3">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-white/80 font-bold text-[11px] uppercase tracking-widest">
              TKDN TOTAL
            </span>
            <div
              className={`px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md border ${
                res.isLulus
                  ? 'bg-white/15 text-white border-white/20'
                  : 'bg-amber-500/30 text-amber-100 border-amber-400/30'
              }`}
            >
              {res.isLulus ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-tight">
                {res.isLulus ? 'LULUS (≥40%)' : 'BELUM LULUS (<40%)'}
              </span>
            </div>
          </div>

          {/* Main Percentage Display */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-5xl md:text-6xl font-extrabold font-mono-num tracking-tight">
              {formatNumber(res.tkdnTotalPct)}%
            </span>
          </div>

          {/* Subtrend indicator */}
          <div className="flex items-center gap-2 text-white font-bold text-xs md:text-sm pt-1">
            <TrendingUp className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>
              {res.isLulus
                ? '12.4% increased from last version'
                : `Kekurangan ${formatNumber(40 - res.tkdnTotalPct)}% untuk memenuhi standar pendaftaran TKDN`}
            </span>
          </div>
        </div>

        {/* Ambient Decorative Gradient Circle */}
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
      </section>

      {/* Breakdown 3-Card Grid */}
      <section className="grid grid-cols-3 gap-3">
        {/* BAHAN */}
        <div
          onClick={() => onNavigateToTab && onNavigateToTab('bahan')}
          className="m3-card p-3.5 sm:p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#005032]/40 transition-all group"
        >
          <span className="text-slate-900 text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
            BAHAN
          </span>
          <span className="text-[#005032] text-xl sm:text-2xl font-black font-mono-num mt-1">
            {formatNumber(res.tkdnBahanPct)}%
          </span>
          <span className="text-slate-700 text-[10px] font-bold mt-0.5">
            Maks 75%
          </span>
        </div>

        {/* TENAGA KERJA */}
        <div
          onClick={() => onNavigateToTab && onNavigateToTab('tenaga-kerja')}
          className="m3-card p-3.5 sm:p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#005032]/40 transition-all group"
        >
          <span className="text-slate-900 text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
            TENAGA KERJA
          </span>
          <span className="text-[#005032] text-xl sm:text-2xl font-black font-mono-num mt-1">
            {formatNumber(res.tkdnTKPct)}%
          </span>
          <span className="text-slate-700 text-[10px] font-bold mt-0.5">
            Maks 10%
          </span>
        </div>

        {/* OVERHEAD */}
        <div
          onClick={() => onNavigateToTab && onNavigateToTab('factory-overhead')}
          className="m3-card p-3.5 sm:p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#005032]/40 transition-all group"
        >
          <span className="text-slate-900 text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
            OVERHEAD
          </span>
          <span className="text-[#005032] text-xl sm:text-2xl font-black font-mono-num mt-1">
            {formatNumber(res.tkdnFOPct)}%
          </span>
          <span className="text-slate-700 text-[10px] font-bold mt-0.5">
            Maks 15%
          </span>
        </div>
      </section>
    </div>
  );
};
