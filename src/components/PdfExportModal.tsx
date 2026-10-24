import React, { useState } from 'react';
import { PdfExportOptions, PaperSize, ProductIdentity, MaterialItem, CalculationResult } from '../types';
import { exportToPdf } from '../utils/pdfExporter';
import { X, Download, FileText, Check, Settings2, Sparkles } from 'lucide-react';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  identity: ProductIdentity;
  materials: MaterialItem[];
  tkConditionId: number;
  foConditionId: number;
  res: CalculationResult;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  identity,
  materials,
  tkConditionId,
  foConditionId,
  res,
}) => {
  const [options, setOptions] = useState<PdfExportOptions>({
    paperSize: 'a4-portrait',
    includeDetailedMaterials: true,
    includeFormulaDetails: true,
    includeSignatureBlock: true,
    includeRecommendations: true,
    fitToOnePage: true,
    notes: 'Laporan hasil penilaian mandiri TKDN berdasarkan Peraturan Menteri Perindustrian No. 35 Tahun 2025.',
  });

  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportToPdf(identity, materials, tkConditionId, foConditionId, res, options);
      onClose();
    } catch (err) {
      console.error('PDF Export failed:', err);
      alert('Gagal membuat PDF. Silakan coba lagi.');
    } finally {
      setIsExporting(false);
    }
  };

  const paperSizes: { id: PaperSize; label: string; desc: string }[] = [
    { id: 'a4-portrait', label: 'A4 Portrait', desc: 'Standar resmi dokumen &amp; sertifikasi' },
    { id: 'a4-landscape', label: 'A4 Landscape', desc: 'Sangat baik untuk tabel bahan yang lebar' },
    { id: 'letter', label: 'Letter / US', desc: 'Format kertas standar Amerika' },
    { id: 'receipt', label: 'Compact / Receipt (80mm)', desc: 'Ringkasan cepat untuk struk/kartu' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="m3-card w-full max-w-lg overflow-hidden shadow-2xl border border-border animate-scaleIn">
        {/* Header */}
        <div className="p-5 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#005032] text-white">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-950">Opsi Ekspor Laporan PDF</h3>
              <p className="text-xs text-slate-900 font-semibold">
                Pilih ukuran kertas dan komponen laporan resmi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Controls */}
        <div className="p-6 space-y-5 text-xs max-h-[70vh] overflow-y-auto">
          {/* Paper Size Selector */}
          <div>
            <label className="block font-bold text-on-surface mb-2">
              Ukuran Kertas &amp; Orientasi:
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {paperSizes.map((ps) => {
                const isSelected = options.paperSize === ps.id;
                return (
                  <button
                    key={ps.id}
                    onClick={() => setOptions({ ...options, paperSize: ps.id })}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-primary/10 border-primary text-primary font-bold shadow-sm'
                        : 'bg-surface-card border-border hover:border-primary/40 text-on-surface-variant'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span>{ps.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-primary" />}
                    </div>
                    <p className="text-[10px] opacity-80 font-normal">{ps.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-3 pt-2">
            <label className="block font-bold text-on-surface">Komponen Laporan:</label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-border cursor-pointer">
              <span className="font-semibold text-on-surface">
                Sertakan Rincian Tabel Bahan (Form 1.1)
              </span>
              <input
                type="checkbox"
                checked={options.includeDetailedMaterials}
                onChange={(e) =>
                  setOptions({ ...options, includeDetailedMaterials: e.target.checked })
                }
                className="w-4 h-4 accent-primary rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-border cursor-pointer">
              <span className="font-semibold text-on-surface">
                Sertakan Rincian Formula Regulasi
              </span>
              <input
                type="checkbox"
                checked={options.includeFormulaDetails}
                onChange={(e) =>
                  setOptions({ ...options, includeFormulaDetails: e.target.checked })
                }
                className="w-4 h-4 accent-primary rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-border cursor-pointer">
              <span className="font-semibold text-on-surface">
                Sertakan Kolom Tanda Tangan &amp; Stempel Legalitas
              </span>
              <input
                type="checkbox"
                checked={options.includeSignatureBlock}
                onChange={(e) =>
                  setOptions({ ...options, includeSignatureBlock: e.target.checked })
                }
                className="w-4 h-4 accent-primary rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
              <div>
                <span className="font-bold text-emerald-950 block">
                  Pas 1 Halaman A4 (Optimasi Rapi &amp; Kompak)
                </span>
                <span className="text-[11px] text-emerald-800 font-medium">
                  Menyesuaikan ukuran &amp; margin agar seluruh laporan dan tanda tangan muat dalam 1 lembar A4
                </span>
              </div>
              <input
                type="checkbox"
                checked={options.fitToOnePage}
                onChange={(e) =>
                  setOptions({ ...options, fitToOnePage: e.target.checked })
                }
                className="w-4.5 h-4.5 accent-[#005032] rounded cursor-pointer shrink-0 ml-2"
              />
            </label>
          </div>

          {/* Notes Input */}
          <div>
            <label className="block font-bold text-on-surface mb-1.5">
              Catatan Teks Tambahan pada Laporan:
            </label>
            <textarea
              rows={3}
              value={options.notes}
              onChange={(e) => setOptions({ ...options, notes: e.target.value })}
              className="w-full p-3 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary text-on-surface"
              placeholder="Tambahkan instruksi atau nomor verifikasi tambahan..."
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-surface-container-low border-t border-border flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-surface-card border border-border text-on-surface-variant hover:bg-surface-container transition-all"
          >
            Batal
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center gap-2 shadow-md transition-transform active:scale-95 disabled:opacity-50"
          >
            {isExporting ? (
              <span>Memproses PDF...</span>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Unduh Sekarang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
