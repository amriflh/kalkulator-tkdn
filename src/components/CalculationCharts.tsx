import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { CalculationResult, MaterialItem } from '../types';
import { formatRupiah, formatNumber } from '../utils/calculator';
import { BarChart2, PieChart as PieIcon, Layers } from 'lucide-react';

interface CalculationChartsProps {
  res: CalculationResult;
  materials: MaterialItem[];
}

export const CalculationCharts: React.FC<CalculationChartsProps> = ({
  res,
  materials,
}) => {
  const [activeChartTab, setActiveChartTab] = useState<'komposisi' | 'kdn_kln' | 'kategori'>('komposisi');

  // Chart Data 1: Komposisi Bobot & Capaian TKDN
  const componentData = [
    {
      name: 'Bahan (75%)',
      Capaian: Number(res.tkdnBahanPct.toFixed(2)),
      Maksimal: 75,
      color: '#005032',
    },
    {
      name: 'Tenaga Kerja (10%)',
      Capaian: Number(res.tkdnTKPct.toFixed(2)),
      Maksimal: 10,
      color: '#10b981',
    },
    {
      name: 'Overhead (15%)',
      Capaian: Number(res.tkdnFOPct.toFixed(2)),
      Maksimal: 15,
      color: '#3b82f6',
    },
  ];

  // Chart Data 2: KDN vs KLN Rupiah
  const totBahanKDN = res.totalBiayaBahan * res.tkdnBahanRasio;
  const totBahanKLN = res.totalBiayaBahan * (1 - res.tkdnBahanRasio);

  const kdnKlnPieData = [
    {
      name: 'Dalam Negeri (KDN)',
      value: totBahanKDN,
      color: '#005032',
    },
    {
      name: 'Luar Negeri (KLN/Impor)',
      value: totBahanKLN,
      color: '#e11d48',
    },
  ];

  // Chart Data 3: Biaya Bahan berdasarkan Kategori
  const categoryMap: Record<string, { kdn: number; kln: number }> = {};
  materials.forEach((m) => {
    const qty = m.jumlah || 0;
    const price = m.hargaSatuan || 0;
    const total = qty * price;
    const cat = m.kategori || 'Bahan Baku Direct';

    if (!categoryMap[cat]) {
      categoryMap[cat] = { kdn: 0, kln: 0 };
    }

    if (m.kewarganegaraan === 'KDN') {
      categoryMap[cat].kdn += total * (m.persenTKDN / 100);
      categoryMap[cat].kln += total * (1 - m.persenTKDN / 100);
    } else {
      categoryMap[cat].kln += total;
    }
  });

  const categoryData = Object.keys(categoryMap).map((cat) => ({
    category: cat.replace('Bahan ', ''),
    KDN: Math.round(categoryMap[cat].kdn),
    KLN: Math.round(categoryMap[cat].kln),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3.5 rounded-xl shadow-2xl text-xs border border-slate-700 space-y-2 min-w-[200px] z-50">
          <p className="font-extrabold text-slate-100 border-b border-slate-700 pb-1.5">{label}</p>
          <div className="space-y-1.5">
            {payload.map((p: any, idx: number) => {
              // High-visibility dot indicator for dark tooltip box
              let dotColor = p.color || p.fill;
              if (dotColor === '#005032') dotColor = '#10b981'; // Bright emerald
              if (
                dotColor === '#e2e8f0' ||
                dotColor === '#cbd5e1' ||
                dotColor === '#94a3b8' ||
                dotColor === '#64748b'
              ) {
                dotColor = '#94a3b8'; // Slate 400
              }

              return (
                <div key={idx} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span className="text-slate-200 font-semibold">{p.name}:</span>
                  </div>
                  <span className="font-mono-num font-black text-white">
                    {typeof p.value === 'number' && p.value > 1000
                      ? formatRupiah(p.value)
                      : `${p.value}%`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="m3-card p-5 sm:p-6 space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-[#005032] dark:text-emerald-400" />
            <h3 className="text-base font-bold text-on-surface">
              Grafik &amp; Analisis Hasil Perhitungan TKDN
            </h3>
          </div>
          <p className="text-xs text-on-surface-variant">
            Visualisasi kontribusi komponen bahan, tenaga kerja, dan overhead pabrik
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-surface-container-low border border-border text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setActiveChartTab('komposisi')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeChartTab === 'komposisi'
                ? 'bg-[#005032] text-white shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Bobot TKDN</span>
          </button>

          <button
            onClick={() => setActiveChartTab('kdn_kln')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeChartTab === 'kdn_kln'
                ? 'bg-[#005032] text-white shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" />
            <span>KDN vs Impor</span>
          </button>

          <button
            onClick={() => setActiveChartTab('kategori')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeChartTab === 'kategori'
                ? 'bg-[#005032] text-white shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Per Kategori</span>
          </button>
        </div>
      </div>

      {/* Chart View Area */}
      <div className="pt-2">
        {/* CHART 1: KOMPOSISI BOBOT */}
        {activeChartTab === 'komposisi' && (
          <div className="space-y-4">
            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={componentData}
                  margin={{ top: 20, right: 20, left: -10, bottom: 5 }}
                >
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#0f172a', fontWeight: 600 }} />
                  <YAxis unit="%" tick={{ fontSize: 11, fill: '#0f172a', fontWeight: 600 }} domain={[0, 80]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                    formatter={(value: string) => (
                      <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '12px', paddingLeft: '4px', paddingRight: '12px' }}>
                        {value}
                      </span>
                    )}
                  />
                  <Bar dataKey="Capaian" name="Capaian TKDN (%)" fill="#005032" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="Maksimal" name="Batas Maksimal (%)" fill="#64748b" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 space-y-0.5">
                <p className="text-slate-900 text-xs font-bold">Capaian Bahan</p>
                <p className="font-black text-[#005032] font-mono-num text-sm">
                  {formatNumber(res.tkdnBahanPct)}%
                </p>
                <p className="text-[10px] text-slate-800 font-semibold">Dari Maks. 75%</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 space-y-0.5">
                <p className="text-slate-900 text-xs font-bold">Capaian TK</p>
                <p className="font-black text-emerald-800 font-mono-num text-sm">
                  {formatNumber(res.tkdnTKPct)}%
                </p>
                <p className="text-[10px] text-slate-800 font-semibold">Dari Maks. 10%</p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 space-y-0.5">
                <p className="text-slate-900 text-xs font-bold">Capaian Overhead</p>
                <p className="font-black text-blue-800 font-mono-num text-sm">
                  {formatNumber(res.tkdnFOPct)}%
                </p>
                <p className="text-[10px] text-slate-800 font-semibold">Dari Maks. 15%</p>
              </div>
            </div>
          </div>
        )}

        {/* CHART 2: KDN VS KLN (PIE CHART) */}
        {activeChartTab === 'kdn_kln' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={kdnKlnPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {kdnKlnPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                    formatter={(value: string) => (
                      <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '12px', paddingLeft: '4px', paddingRight: '12px' }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-slate-900 space-y-1">
                <p className="font-black text-xs text-emerald-950">Total Komponen Dalam Negeri (KDN):</p>
                <p className="text-xl font-black font-mono-num text-[#005032]">
                  {formatRupiah(totBahanKDN)}
                </p>
                <p className="text-xs text-slate-900 font-bold">
                  Rasio KDN Bahan: {formatNumber(res.tkdnBahanRasio * 100)}%
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-slate-900 space-y-1">
                <p className="font-black text-xs text-rose-950">Total Komponen Luar Negeri / Impor (KLN):</p>
                <p className="text-xl font-black font-mono-num text-rose-800">
                  {formatRupiah(totBahanKLN)}
                </p>
                <p className="text-xs text-slate-900 font-bold">
                  Rasio KLN Impor: {formatNumber((1 - res.tkdnBahanRasio) * 100)}%
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CHART 3: KATEGORI BAHAN (STACKED BAR) */}
        {activeChartTab === 'kategori' && (
          <div className="space-y-4">
            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
                >
                  <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#0f172a', fontWeight: 600 }} />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#0f172a', fontWeight: 600 }}
                    tickFormatter={(val) => `Rp ${(val / 1000000).toFixed(0)}Jt`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                    formatter={(value: string) => (
                      <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '12px', paddingLeft: '4px', paddingRight: '12px' }}>
                        {value}
                      </span>
                    )}
                  />
                  <Bar dataKey="KDN" name="KDN (Rupiah)" stackId="a" fill="#005032" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="KLN" name="KLN (Rupiah)" stackId="a" fill="#e11d48" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="text-xs font-semibold text-slate-900 italic text-center">
              💡 Menampilkan perbandingan belanja bahan baku lokal (KDN) vs bahan impor (KLN) per kelompok bahan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
