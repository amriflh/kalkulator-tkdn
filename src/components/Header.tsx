import React, { useState } from 'react';
import {
  Calculator,
  Download,
  FolderOpen,
  CheckCircle2,
  Bell,
  ChevronDown,
} from 'lucide-react';
import { TKDNProject } from '../types';

interface HeaderProps {
  activeProject: TKDNProject;
  onOpenPdfModal: () => void;
  onOpenProjectModal: () => void;
  isLulus: boolean;
  totalPct: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeProject,
  onOpenPdfModal,
  onOpenProjectModal,
  isLulus,
  totalPct,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-card/95 backdrop-blur-md border-b border-border px-4 lg:px-8 py-2.5 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left Brand Title with Permenperin Dropdown */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#005032] text-white flex items-center justify-center shadow-md shadow-[#005032]/20 shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight leading-tight">
                Kalkulator &amp; Rekapitulasi TKDN
              </h1>
            </div>
            
            <button
              onClick={onOpenProjectModal}
              className="flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-[#005032] transition-colors cursor-pointer group"
            >
              <span>Permenperin No. 35 Tahun 2025</span>
              <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform text-slate-700" />
            </button>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-2">
          {/* Quick Score Badge */}
          <div className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black font-mono-num border transition-all ${
            isLulus 
              ? 'bg-emerald-500/15 text-emerald-950 border-emerald-600/40' 
              : 'bg-amber-500/15 text-amber-950 border-amber-600/40'
          }`}>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
            <span>TKDN: {totalPct.toFixed(2)}%</span>
          </div>

          {/* Project Manager Button */}
          <button
            onClick={onOpenProjectModal}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-surface-container-low hover:bg-surface-container text-slate-900 border border-border transition-all active:scale-95"
            title="Kelola & Buka Proyek TKDN"
          >
            <FolderOpen className="w-4 h-4 text-[#005032]" />
            <span className="hidden sm:inline">Proyek ({activeProject.name.slice(0, 16)}...)</span>
          </button>

          {/* PDF Download Button */}
          <button
            onClick={onOpenPdfModal}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold rounded-xl bg-[#005032] text-white hover:bg-[#1d6947] shadow-sm transition-all active:scale-95"
            title="Download Laporan PDF"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Unduh PDF</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-surface-container-low hover:bg-surface-container text-slate-900 border border-border transition-all relative"
              title="Notifikasi Regulasi"
            >
              <Bell className="w-4 h-4 text-slate-800" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 p-3 bg-white rounded-2xl shadow-xl border border-border z-50 text-xs space-y-2 animate-scaleIn">
                <p className="font-extrabold text-slate-950">Notifikasi Permenperin 35/2025</p>
                <div className="p-2.5 rounded-xl bg-slate-100 text-xs text-slate-900 font-semibold leading-relaxed border border-slate-200">
                  ✅ Formula TKDN Barang aktif menggunakan bobot Bahan 75%, TK 10%, Overhead 15%.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

