export type CountryOrigin = 'Indonesia' | 'Import';

export interface MaterialItem {
  id: string;
  uraian: string;
  spesifikasi: string;
  satuan: string;
  negara: CountryOrigin;
  jumlah: number;
  hargaSatuan: number; // in IDR
  persenKDN: number;   // 1.0, 0.8, 0.6, 0.4, 0.25, 0.0
}

export interface ProductIdentity {
  pelakuUsaha: string;
  nip: string; // NIB / NPWP
  alamat: string;
  jenisProduk: string;
  tipeProduk: string;
  spesifikasi: string;
  standar: string;
  sku: string;
  noSertifikat?: string;
  kategori: string;
  tanggalPenilaian: string;
  penilai: string;
}

export interface ConditionOption {
  id: number;
  title: string;
  bobot: number; // 1.0, 0.6, 0.3, 0.0
  condA: string;
  condB: string | null;
}

export interface CalculationResult {
  totalBiayaBahan: number;
  tkdnBahanRasio: number;  // 0 - 1.0
  tkdnBahanPct: number;    // tkdnBahanRasio * 75
  tkdnTKRasio: number;     // 0, 0.6, 0.3, 0.0
  tkdnTKPct: number;       // tkdnTKRasio * 10
  tkdnFORasio: number;     // 0, 0.6, 0.3, 0.0
  tkdnFOPct: number;       // tkdnFORasio * 15
  tkdnTotalPct: number;    // sum of 3 pct
  isLulus: boolean;        // total >= 40%
  kdnBahanRatio: number;
  klnBahanRatio: number;
  kdnTKRatio: number;
  klnTKRatio: number;
  kdnFORatio: number;
  klnFORatio: number;
}

export interface TKDNProject {
  id: string;
  name: string;
  updatedAt: string;
  identity: ProductIdentity;
  materials: MaterialItem[];
  tkConditionId: number;
  foConditionId: number;
}

export type PaperSize = 'a4-portrait' | 'a4-landscape' | 'letter' | 'receipt';

export interface PdfExportOptions {
  paperSize: PaperSize;
  includeDetailedMaterials: boolean;
  includeFormulaDetails: boolean;
  includeSignatureBlock: boolean;
  includeRecommendations: boolean;
  fitToOnePage: boolean;
  notes: string;
}
