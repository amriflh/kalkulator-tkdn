import React from 'react';
import { FO_CONDITIONS } from '../data/constants';
import { Factory, CheckCircle2, ArrowRight, ArrowLeft, Info } from 'lucide-react';

interface FormOverheadConditionsProps {
  selectedConditionId: number;
  onSelectCondition: (id: number) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const FormOverheadConditions: React.FC<FormOverheadConditionsProps> = ({
  selectedConditionId,
  onSelectCondition,
  onNext,
  onPrev,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-950">🏭 Formulir 1.3 - Biaya Tidak Langsung Pabrik (Factory Overhead)</h2>
        <p className="text-xs text-slate-900 font-semibold mt-1">
          Pilih <strong>satu kondisi</strong> yang paling sesuai dengan status investasi dan aktivitas fasilitas produksi perusahaan Anda (Bobot Penilaian 15%).
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300 flex items-start gap-3 text-xs">
        <Info className="w-4 h-4 text-[#005032] shrink-0 mt-0.5" />
        <p className="text-slate-900 font-semibold leading-relaxed">
          Sesuai Permenperin No. 35 Tahun 2025, penilaian faktor Factory Overhead didasarkan pada komitmen investasi Pelaku Usaha di Indonesia dan kepemilikan pabrik manufaktur.
        </p>
      </div>

      <div className="space-y-3.5">
        {FO_CONDITIONS.map((opt) => {
          const isSelected = selectedConditionId === opt.id;
          const pct = Math.round(opt.bobot * 100);

          let badgeColor = 'bg-emerald-500/15 text-emerald-950 border-emerald-600/40';
          if (pct === 60) badgeColor = 'bg-sky-500/15 text-sky-950 border-sky-600/40';
          if (pct === 30) badgeColor = 'bg-amber-500/15 text-amber-950 border-amber-600/40';
          if (pct === 0) badgeColor = 'bg-rose-500/15 text-rose-950 border-rose-600/40';

          return (
            <div
              key={opt.id}
              onClick={() => onSelectCondition(opt.id)}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isSelected
                  ? 'bg-primary/5 border-primary shadow-md shadow-primary/10'
                  : 'bg-surface-card border-border hover:border-primary/40'
              }`}
            >
              <div className="flex items-start gap-3.5 flex-1">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isSelected ? 'border-primary bg-primary text-on-primary' : 'border-border'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-4 h-4" />}
                </div>

                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                      {opt.title}
                    </span>
                  </div>

                  <p className="text-xs text-on-surface leading-relaxed">
                    <strong>a.</strong> {opt.condA}
                  </p>

                  {opt.condB && (
                    <p className="text-xs text-on-surface leading-relaxed">
                      <strong>b.</strong> {opt.condB}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                <div className={`px-4 py-1.5 rounded-xl border text-sm font-extrabold font-mono-num ${badgeColor}`}>
                  KDN {pct}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface font-semibold text-xs flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Tenaga Kerja</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-bold text-xs flex items-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <span>Lihat Hasil Rekapitulasi (Form 1.4)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
