import React from 'react';
import { CalculationResult, ProductIdentity, MaterialItem } from '../types';
import { WEIGHTS, FO_CONDITIONS, TK_CONDITIONS } from '../data/constants';
import { formatNumber, formatRupiah, generateRecommendations } from '../utils/calculator';
import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  Sparkles,
  ArrowLeft,
  Building,
  FileSpreadsheet,
  TrendingUp,
} from 'lucide-react';

interface FormRecapResultsProps {
  identity: ProductIdentity;
  materials: MaterialItem[];
  tkConditionId: number;
  foConditionId: number;
  res: CalculationResult;
  onOpenPdfModal: () => void;
  onPrev: () => void;
}

export const FormRecapResults: React.FC<FormRecapResultsProps> = ({
  identity,
  materials,
  tkConditionId,
  foConditionId,
  res,
  onOpenPdfModal,
  onPrev,
}) => {
  const recommendations = generateRecommendations(materials, res);
  const tkOpt = TK_CONDITIONS.find((c) => c.id === tkConditionId);
  const foOpt = FO_CONDITIONS.find((c) => c.id === foConditionId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-on-surface">📊 Formulir 1.4 - Rekapitulasi Penilaian TKDN Barang</h2>
          <p className="text-xs text-on-surface-variant">
            {identity.pelakuUsaha || 'Pelaku Usaha'} · {identity.jenisProduk || 'Produk'} ({identity.tipeProduk || 'Tipe SKU'})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface flex items-center gap-1.5 transition-all no-print"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Lengkap</span>
          </button>

          <button
            onClick={onOpenPdfModal}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center gap-1.5 transition-all shadow-sm active:scale-95 no-print"
          >
            <Download className="w-4 h-4" />
            <span>Unduh PDF Kustom</span>
          </button>
        </div>
      </div>

      {/* Hero Pass/Fail Card */}
      <div
        className={`p-6 md:p-8 rounded-3xl border text-white shadow-xl transition-all ${
          res.isLulus
            ? 'bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 border-emerald-600'
            : 'bg-gradient-to-r from-amber-800 via-amber-700 to-orange-800 border-amber-600'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                TOTAL CAPAIAN TKDN BARANG
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-white/20 text-white border border-white/30">
                Permenperin 35/2025
              </span>
            </div>

            <div className="text-5xl md:text-6xl font-extrabold font-mono-num tracking-tight">
              {formatNumber(res.tkdnTotalPct)}%
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-white/90">
              {res.isLulus ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>LULUS — Memenuhi ambang batas minimal pengadaan pemerintah (≥ 40%)</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-amber-300" />
                  <span>BELUM LULUS — Masih di bawah ambang batas minimal 40%</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 min-w-[220px] bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-white/80">Material (75%):</span>
              <span className="font-bold font-mono-num">{formatNumber(res.tkdnBahanPct)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/80">Tenaga Kerja (10%):</span>
              <span className="font-bold font-mono-num">{formatNumber(res.tkdnTKPct)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/80">Overhead (15%):</span>
              <span className="font-bold font-mono-num">{formatNumber(res.tkdnFOPct)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Official Rekapitulasi Table */}
      <div className="m3-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Tabel Rekapitulasi Komponen Penilaian (Form 1.4)</span>
          </div>
          <span className="text-xs text-on-surface-variant font-mono-num">
            Bobot Tetap Regulasi
          </span>
        </div>

        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 border-b border-border text-[11px] font-extrabold text-slate-900 uppercase tracking-wider">
                <th className="p-3 w-12 text-center">No</th>
                <th className="p-3">Unsur Penilaian Barang</th>
                <th className="p-3 w-32 text-center">Bobot Penilaian</th>
                <th className="p-3 w-32 text-center text-emerald-900">Rasio KDN</th>
                <th className="p-3 w-32 text-center text-rose-900">Rasio KLN</th>
                <th className="p-3 w-36 text-center text-[#005032] font-black">Capaian TKDN (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-card text-slate-900">
              <tr>
                <td className="p-3 text-center font-bold text-slate-900">I</td>
                <td className="p-3 font-semibold text-slate-950">Bahan / Material Langsung (Form 1.1)</td>
                <td className="p-3 text-center font-mono-num font-bold">75.00%</td>
                <td className="p-3 text-center font-mono-num font-black text-emerald-900">
                  {res.tkdnBahanRasio.toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-rose-900">
                  {(1 - res.tkdnBahanRasio).toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-[#005032] text-sm">
                  {formatNumber(res.tkdnBahanPct)}%
                </td>
              </tr>

              <tr>
                <td className="p-3 text-center font-bold text-slate-900">II</td>
                <td className="p-3 font-semibold text-slate-950">Tenaga Kerja Langsung (Form 1.2)</td>
                <td className="p-3 text-center font-mono-num font-bold">10.00%</td>
                <td className="p-3 text-center font-mono-num font-black text-emerald-900">
                  {res.tkdnTKRasio.toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-rose-900">
                  {(1 - res.tkdnTKRasio).toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-[#005032] text-sm">
                  {formatNumber(res.tkdnTKPct)}%
                </td>
              </tr>

              <tr>
                <td className="p-3 text-center font-bold text-slate-900">III</td>
                <td className="p-3 font-semibold text-slate-950">Biaya Tidak Langsung Pabrik / Overhead (Form 1.3)</td>
                <td className="p-3 text-center font-mono-num font-bold">15.00%</td>
                <td className="p-3 text-center font-mono-num font-black text-emerald-900">
                  {res.tkdnFORasio.toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-rose-900">
                  {(1 - res.tkdnFORasio).toFixed(4)}
                </td>
                <td className="p-3 text-center font-mono-num font-black text-[#005032] text-sm">
                  {formatNumber(res.tkdnFOPct)}%
                </td>
              </tr>
            </tbody>

            <tfoot className="bg-[#005032]/10 border-t-2 border-[#005032]/30 text-[#005032] font-black text-sm">
              <tr>
                <td colSpan={2} className="p-3.5 uppercase tracking-wider">
                  NILAI GABUNGAN TKDN BARANG:
                </td>
                <td className="p-3.5 text-center font-mono-num font-black">100.00%</td>
                <td colSpan={2}></td>
                <td className="p-3.5 text-center font-mono-num text-lg font-black">
                  {formatNumber(res.tkdnTotalPct)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Step-by-Step Mathematical Formula Explanation */}
      <div className="m3-card p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary border-b border-border pb-3">
          <Sparkles className="w-4 h-4" />
          <span>Formula &amp; Rincian Kalkulasi Matematis</span>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low font-mono-num text-xs space-y-3 text-on-surface leading-relaxed">
          <div>
            <strong className="text-primary">1. TKDN Faktor Bahan (Bobot 75%):</strong>
            <p className="text-on-surface-variant pl-4">
              = Σ(Proporsi Pemakaian × % KDN Bahan) × 75%
              <br />
              = {res.tkdnBahanRasio.toFixed(6)} × 75% = <span className="font-bold text-primary">{formatNumber(res.tkdnBahanPct)}%</span>
            </p>
          </div>

          <div className="border-t border-border pt-2">
            <strong className="text-primary">2. TKDN Faktor Tenaga Kerja (Bobot 10%):</strong>
            <p className="text-on-surface-variant pl-4">
              = KDN TK ({tkOpt?.title || 'Kondisi 1'}) × 10%
              <br />
              = {(res.tkdnTKRasio * 100).toFixed(0)}% × 10% = <span className="font-bold text-primary">{formatNumber(res.tkdnTKPct)}%</span>
            </p>
          </div>

          <div className="border-t border-border pt-2">
            <strong className="text-primary">3. TKDN Faktor Factory Overhead (Bobot 15%):</strong>
            <p className="text-on-surface-variant pl-4">
              = KDN FO ({foOpt?.title || 'Kondisi 1'}) × 15%
              <br />
              = {(res.tkdnFORasio * 100).toFixed(0)}% × 15% = <span className="font-bold text-primary">{formatNumber(res.tkdnFOPct)}%</span>
            </p>
          </div>

          <div className="border-t-2 border-primary/30 pt-2 text-sm">
            <strong className="text-primary">TOTAL TKDN BARANG:</strong>
            <p className="pl-4 font-bold">
              = {formatNumber(res.tkdnBahanPct)}% + {formatNumber(res.tkdnTKPct)}% + {formatNumber(res.tkdnFOPct)}% ={' '}
              <span className="text-emerald-700 dark:text-emerald-400 text-base">{formatNumber(res.tkdnTotalPct)}%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations Engine */}
      <div className="m3-card p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary border-b border-border pb-3">
          <TrendingUp className="w-4 h-4" />
          <span>Rekomendasi Strategis Optimasi Nilai TKDN</span>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                rec.type === 'success'
                  ? 'bg-emerald-50 border-emerald-300 text-slate-950'
                  : rec.type === 'warning'
                  ? 'bg-amber-50 border-amber-300 text-slate-950'
                  : 'bg-sky-50 border-sky-300 text-slate-950'
              }`}
            >
              <div className="flex items-center justify-between font-black gap-2">
                <span className="text-sm text-slate-950 font-black">{rec.title}</span>
                {rec.impactPct > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#005032] text-white font-mono-num text-[11px] font-extrabold shrink-0">
                    Potensi +{rec.impactPct.toFixed(2)}%
                  </span>
                )}
              </div>
              <p className="leading-relaxed text-slate-900 font-bold">{rec.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2 no-print">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface font-semibold text-xs flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ubah Form Overhead</span>
        </button>

        <button
          onClick={onOpenPdfModal}
          className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-bold text-xs flex items-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Unduh Laporan PDF</span>
        </button>
      </div>
    </div>
  );
};
