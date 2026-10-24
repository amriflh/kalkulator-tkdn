import React, { useState } from 'react';
import { MaterialItem, CountryOrigin } from '../types';
import { KDN_PERCENTAGE_OPTIONS } from '../data/constants';
import { formatNumber, formatRupiah } from '../utils/calculator';
import {
  Plus,
  Trash2,
  Copy,
  Search,
  Upload,
  Download,
  Info,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  DollarSign,
} from 'lucide-react';

interface FormMaterialListProps {
  materials: MaterialItem[];
  onChange: (materials: MaterialItem[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const FormMaterialList: React.FC<FormMaterialListProps> = ({
  materials,
  onChange,
  onNext,
  onPrev,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const totalBiaya = materials.reduce((sum, m) => sum + m.jumlah * m.hargaSatuan, 0);

  // KDN Komponen Ratio sum
  const totalKDN = materials.reduce((sum, m) => {
    const cost = m.jumlah * m.hargaSatuan;
    const prop = totalBiaya > 0 ? cost / totalBiaya : 0;
    return sum + prop * m.persenKDN;
  }, 0);

  const handleAddRow = () => {
    const newItem: MaterialItem = {
      id: `m-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      uraian: '',
      spesifikasi: '',
      satuan: 'kg',
      negara: 'Indonesia',
      jumlah: 1,
      hargaSatuan: 0,
      persenKDN: 0.25,
    };
    onChange([...materials, newItem]);
  };

  const handleUpdateRow = (id: string, field: keyof MaterialItem, value: any) => {
    onChange(
      materials.map((m) => {
        if (m.id === id) {
          return { ...m, [field]: value };
        }
        return m;
      })
    );
  };

  const handleDeleteRow = (id: string) => {
    onChange(materials.filter((m) => m.id !== id));
  };

  const handleDuplicateRow = (item: MaterialItem) => {
    const newItem: MaterialItem = {
      ...item,
      id: `m-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      uraian: `${item.uraian} (Salinan)`,
    };
    onChange([...materials, newItem]);
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = [
      'No',
      'Uraian',
      'Spesifikasi',
      'Satuan',
      'Negara Asal',
      'Jumlah',
      'Harga Satuan (Rp)',
      'Persen KDN',
    ];
    const rows = materials.map((m, idx) => [
      idx + 1,
      `"${m.uraian}"`,
      `"${m.spesifikasi}"`,
      `"${m.satuan}"`,
      `"${m.negara}"`,
      m.jumlah,
      m.hargaSatuan,
      m.persenKDN,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Form_1.1_Bahan_TKDN.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredMaterials = materials.filter(
    (m) =>
      m.uraian.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.spesifikasi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-on-surface">📦 Formulir 1.1 - Bahan / Material Langsung</h2>
          <p className="text-xs text-on-surface-variant">
            Input daftar komponen bahan baku. KDN Komponen = Proporsi Pemakaian × % KDN berdasarkan sertifikat vendor / status produksi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface flex items-center gap-1.5 transition-all"
            title="Ekspor daftar bahan ke CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor CSV</span>
          </button>

          <button
            onClick={handleAddRow}
            className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Bahan</span>
          </button>
        </div>
      </div>

      {/* Regulatory Info Banner */}
      <div className="p-4 rounded-2xl bg-amber-100 border border-amber-300 text-slate-950 space-y-2 text-xs shadow-xs">
        <div className="flex items-center gap-2 font-black text-amber-950 text-sm">
          <Info className="w-4.5 h-4.5 text-amber-800 shrink-0" />
          <span>Ketentuan Penetapan % KDN Permenperin No. 35/2025:</span>
        </div>
        <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-950 font-bold leading-relaxed pl-1">
          <li>
            <strong className="text-slate-950 font-black">Memiliki Sertifikat TKDN Vendor:</strong> Digunakan sesuai % TKDN pada sertifikat (misal 100%, 80%, 60%, 40%, atau 25%).
          </li>
          <li>
            <strong className="text-slate-950 font-black">Tanpa Sertifikat TKDN:</strong> 100% jika produksi DN &amp; seluruh bahan baku DN; 25% jika diproduksi di DN; 0% jika impor.
          </li>
          <li>
            <em className="font-black text-amber-950">Catatan input:</em> Masukkan harga dalam angka Rupiah tanpa titik/koma (misal: <code className="bg-amber-200 text-amber-950 font-black px-1.5 py-0.5 rounded border border-amber-400">19000</code>).
          </li>
        </ul>
      </div>

      {/* Table Control & Search */}
      <div className="m3-card p-4 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari bahan atau spesifikasi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary text-on-surface"
            />
          </div>

          <div className="text-xs font-semibold text-on-surface-variant flex items-center gap-3">
            <span>Total: <strong className="text-on-surface">{materials.length} Item</strong></span>
            <span>·</span>
            <span>Total Biaya: <strong className="text-primary font-mono-num">{formatRupiah(totalBiaya)}</strong></span>
          </div>
        </div>

        {/* Scrollable Data Table */}
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 border-b border-border text-[11px] font-extrabold text-slate-900 uppercase tracking-wider">
                <th className="p-2.5 w-10 text-center">No</th>
                <th className="p-2.5 min-w-[130px]">Uraian Bahan</th>
                <th className="p-2.5 min-w-[150px]">Spesifikasi / Jenis</th>
                <th className="p-2.5 w-20">Satuan</th>
                <th className="p-2.5 w-28">Negara</th>
                <th className="p-2.5 w-20 text-right">Jumlah</th>
                <th className="p-2.5 min-w-[110px] text-right">Harga Satuan (Rp)</th>
                <th className="p-2.5 min-w-[110px] text-right text-[#005032] font-mono-num font-black">Biaya Pemakaian</th>
                <th className="p-2.5 w-20 text-center font-mono-num">Proporsi</th>
                <th className="p-2.5 min-w-[170px]">% KDN</th>
                <th className="p-2.5 w-24 text-center text-emerald-900 font-mono-num font-black">KDN Komponen</th>
                <th className="p-2.5 w-16 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface-card">
              {filteredMaterials.length === 0 ? (
                <tr>
                  <td colSpan={12} className="p-8 text-center text-on-surface-variant italic">
                    Belum ada bahan terdaftar. Klik "+ Tambah Bahan" untuk menambahkan.
                  </td>
                </tr>
              ) : (
                filteredMaterials.map((item, idx) => {
                  const itemCost = item.jumlah * item.hargaSatuan;
                  const proporsi = totalBiaya > 0 ? itemCost / totalBiaya : 0;
                  const kdnKomponen = proporsi * item.persenKDN;

                  return (
                    <tr key={item.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="p-2 text-center text-on-surface-variant font-medium">
                        {idx + 1}
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={item.uraian}
                          onChange={(e) => handleUpdateRow(item.id, 'uraian', e.target.value)}
                          placeholder="Resin/Pigmen..."
                          className="w-full px-2 py-1 text-xs rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={item.spesifikasi}
                          onChange={(e) => handleUpdateRow(item.id, 'spesifikasi', e.target.value)}
                          placeholder="Spesifikasi teknis"
                          className="w-full px-2 py-1 text-xs rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={item.satuan}
                          onChange={(e) => handleUpdateRow(item.id, 'satuan', e.target.value)}
                          placeholder="kg/ltr/pcs"
                          className="w-full px-2 py-1 text-xs rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none"
                        />
                      </td>
                      <td className="p-2">
                        <select
                          value={item.negara}
                          onChange={(e) => handleUpdateRow(item.id, 'negara', e.target.value as CountryOrigin)}
                          className="w-full px-2 py-1 text-xs rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none"
                        >
                          <option value="Indonesia">🇮🇩 Indonesia</option>
                          <option value="Import">🌏 Import</option>
                        </select>
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          step="any"
                          min="0"
                          value={item.jumlah}
                          onChange={(e) => handleUpdateRow(item.id, 'jumlah', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 text-xs text-right rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none font-mono-num"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={item.hargaSatuan}
                          onChange={(e) => handleUpdateRow(item.id, 'hargaSatuan', parseFloat(e.target.value) || 0)}
                          className="w-full px-2 py-1 text-xs text-right rounded-lg border border-border/80 bg-surface-card text-on-surface focus:border-primary focus:outline-none font-mono-num"
                        />
                      </td>
                      <td className="p-2 text-right font-mono-num font-black text-[#005032]">
                        {formatRupiah(itemCost)}
                      </td>
                      <td className="p-2 text-center font-mono-num font-bold text-slate-900">
                        {(proporsi * 100).toFixed(2)}%
                      </td>
                      <td className="p-2">
                        <select
                          value={item.persenKDN}
                          onChange={(e) => handleUpdateRow(item.id, 'persenKDN', parseFloat(e.target.value))}
                          className="w-full px-2 py-1 text-xs rounded-lg border border-border/80 bg-surface-card text-slate-950 focus:border-primary focus:outline-none font-mono-num font-extrabold"
                        >
                          {KDN_PERCENTAGE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2 text-center font-mono-num font-black text-emerald-900">
                        {kdnKomponen.toFixed(6)}
                      </td>
                      <td className="p-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => handleDuplicateRow(item)}
                            className="p-1 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                            title="Salin item"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteRow(item.id)}
                            className="p-1 rounded text-rose-500 hover:bg-rose-500/10 transition-colors"
                            title="Hapus item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>

            {/* Table Footer Totals */}
            <tfoot className="bg-slate-100 border-t-2 border-border font-bold text-xs">
              <tr>
                <td colSpan={7} className="p-3 text-right text-slate-900 font-extrabold uppercase tracking-wider">
                  Total Biaya Pemakaian Bahan &amp; KDN:
                </td>
                <td className="p-3 text-right font-mono-num text-sm text-[#005032] font-black">
                  {formatRupiah(totalBiaya)}
                </td>
                <td className="p-3 text-center font-mono-num text-slate-950 font-black">100.00%</td>
                <td></td>
                <td className="p-3 text-center font-mono-num text-sm text-emerald-900 font-black">
                  {totalKDN.toFixed(6)}
                </td>
                <td></td>
              </tr>
              <tr className="bg-[#005032]/10 border-t border-[#005032]/20 text-[#005032]">
                <td colSpan={10} className="p-3 text-sm font-black">
                  Nilai Faktor TKDN Bahan / Material (KDN × 75%):
                </td>
                <td colSpan={2} className="p-3 text-center font-mono-num text-base font-black">
                  {formatNumber(totalKDN * 75)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface font-semibold text-xs flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Identitas</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-bold text-xs flex items-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <span>Lanjut ke Form 1.2 - Tenaga Kerja</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
