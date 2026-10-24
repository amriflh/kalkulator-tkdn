import React from 'react';
import { CalculationResult } from '../types';
import { MoreHorizontal } from 'lucide-react';

interface ProgressVisualizerProps {
  res: CalculationResult;
  hasIdentity: boolean;
  materialsCount: number;
  hasTKCondition: boolean;
  hasFOCondition: boolean;
}

export const ProgressVisualizer: React.FC<ProgressVisualizerProps> = ({
  res,
}) => {
  // SVG Gauge calculations (semi-circle arc)
  const radius = 42;
  const circumference = Math.PI * radius; // Half-circle arc length
  const scorePct = Math.round(res.tkdnTotalPct);
  const strokeDashoffset = circumference - (scorePct / 100) * circumference;

  return (
    <div className="m3-card p-5 sm:p-6 space-y-4">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-slate-950">Progres Proyek</h3>
        <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-800 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Semi-circle Arc Gauge */}
      <div className="flex flex-col items-center justify-center pt-2 pb-1">
        <div className="relative w-56 h-28 overflow-hidden flex items-end justify-center">
          <svg className="w-56 h-56 -rotate-180 absolute -top-0" viewBox="0 0 100 100">
            {/* Background Arc */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#cbd5e1"
              strokeWidth="11"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset="0"
            />
            {/* Active Arc Progress */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke="#005032"
              strokeWidth="11"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={Math.max(0, strokeDashoffset)}
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Center Text inside Arc */}
          <div className="z-10 flex flex-col items-center pb-2">
            <span className="text-3xl sm:text-4xl font-black font-mono-num text-slate-950 tracking-tight">
              {scorePct}%
            </span>
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest mt-0.5">
              SELESAI
            </span>
          </div>
        </div>

        {/* Legend Row */}
        <div className="mt-4 flex items-center justify-center gap-6 text-xs text-slate-900 font-bold">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#005032]" />
            <span>Selesai</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Dalam Proses</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span>Tertunda</span>
          </div>
        </div>
      </div>
    </div>
  );
};
