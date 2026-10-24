import { ConditionOption, TKDNProject } from '../types';

export const WEIGHTS = {
  BAHAN: 0.75, // 75%
  TENAGA_KERJA: 0.10, // 10%
  OVERHEAD: 0.15, // 15%
} as const;

export const KDN_PERCENTAGE_OPTIONS = [
  { label: '100% (TKDN 80,01% - 100% / Sertifikat Vendor / Bahan Baku DN)', value: 1.0 },
  { label: '80%  (TKDN 60,01% - 80,00% Sertifikat Vendor)', value: 0.8 },
  { label: '60%  (TKDN 40,01% - 60,00% Sertifikat Vendor)', value: 0.6 },
  { label: '40%  (TKDN 25,01% - 40,00% Sertifikat Vendor)', value: 0.4 },
  { label: '25%  (TKDN 0,01% - 25,00% / Produksi Dalam Negeri)', value: 0.25 },
  { label: '0%   (Impor / Tidak Diproduksi di Dalam Negeri)', value: 0.0 },
] as const;

export const TK_CONDITIONS: ConditionOption[] = [
  {
    id: 1,
    title: 'Kondisi 1 (KDN 100%)',
    bobot: 1.0,
    condA: 'Tenaga kerja langsung yang berkewarganegaraan Indonesia berjumlah paling sedikit 50% (lima puluh persen) dari total keseluruhan tenaga kerja langsung; dan',
    condB: 'Aktivitas produksi Barang dilakukan sendiri di pabrik milik sendiri di Indonesia.',
  },
  {
    id: 2,
    title: 'Kondisi 2 (KDN 60%)',
    bobot: 0.6,
    condA: 'Tenaga kerja langsung yang berkewarganegaraan Indonesia berjumlah paling sedikit 50% (lima puluh persen) dari total keseluruhan tenaga kerja langsung; dan',
    condB: 'Aktivitas produksi Barang dilakukan sendiri di pabrik milik Perusahaan Industri lain di Indonesia (Subkontrak/Maklon).',
  },
  {
    id: 3,
    title: 'Kondisi 3 (KDN 30%)',
    bobot: 0.3,
    condA: 'Tenaga kerja langsung yang berkewarganegaraan Indonesia berjumlah paling sedikit 50% (lima puluh persen) dari total keseluruhan tenaga kerja langsung; dan',
    condB: 'Aktivitas produksi Barang dilakukan oleh Perusahaan Industri lain di pabrik milik Perusahaan Industri lain di Indonesia.',
  },
  {
    id: 4,
    title: 'Kondisi 4 (KDN 0%)',
    bobot: 0.0,
    condA: 'Tenaga kerja langsung yang berkewarganegaraan Indonesia berjumlah kurang dari 50% (lima puluh persen) dari total keseluruhan tenaga kerja langsung.',
    condB: null,
  },
];

export const FO_CONDITIONS: ConditionOption[] = [
  {
    id: 1,
    title: 'Kondisi 1 (KDN 100%)',
    bobot: 1.0,
    condA: 'Pelaku Usaha berinvestasi di Indonesia; dan',
    condB: 'Aktivitas produksi Barang dilakukan sendiri di pabrik milik sendiri di Indonesia.',
  },
  {
    id: 2,
    title: 'Kondisi 2 (KDN 60%)',
    bobot: 0.6,
    condA: 'Pelaku Usaha berinvestasi di Indonesia; dan',
    condB: 'Aktivitas produksi Barang dilakukan sendiri di pabrik milik Perusahaan Industri lain di Indonesia (Maklon).',
  },
  {
    id: 3,
    title: 'Kondisi 3 (KDN 30%)',
    bobot: 0.3,
    condA: 'Pelaku Usaha berinvestasi di Indonesia; dan',
    condB: 'Aktivitas produksi Barang dilakukan oleh Perusahaan Industri lain di pabrik milik Perusahaan Industri lain di Indonesia.',
  },
  {
    id: 4,
    title: 'Kondisi 4 (KDN 0%)',
    bobot: 0.0,
    condA: 'Pelaku Usaha tidak berinvestasi di Indonesia.',
    condB: null,
  },
];

export const PRESET_PROJECTS: TKDNProject[] = [
  {
    id: 'preset-cat-waterbased',
    name: 'Cat Water Based (Pelapis Logam Industri)',
    updatedAt: new Date().toISOString(),
    identity: {
      pelakuUsaha: 'PT Indah Amanah Contoh',
      nip: '00.000.000.0-000.000',
      alamat: 'Kawasan Industri Contoh, Cikarang, Jawa Barat',
      jenisProduk: 'Cat Water Based',
      tipeProduk: 'Cairan Pelapis Logam Anti Korosi',
      spesifikasi: 'High Durability Anti-Rust Coating, Non-Toxic 20L',
      standar: 'SNI 04-6954-2019',
      sku: 'CWB-IND-2025-V2',
      noSertifikat: 'TKDN-SAMPLE-2025-001',
      kategori: 'Kimia & Material Konstruksi',
      tanggalPenilaian: new Date().toISOString().split('T')[0],
      penilai: 'Tim Verifikator TKDN Internal',
    },
    materials: [
      { id: 'm1', uraian: 'Resin', spesifikasi: 'Na2SiO3 (sodium silicate)', satuan: 'kg', negara: 'Indonesia', jumlah: 0.09, hargaSatuan: 19000, persenKDN: 0.25 },
      { id: 'm2', uraian: 'Pigmen', spesifikasi: 'Warna Hijau Cr2O3', satuan: 'kg', negara: 'Indonesia', jumlah: 0.13, hargaSatuan: 400000, persenKDN: 0.25 },
      { id: 'm3', uraian: 'Pelarut', spesifikasi: 'Aquades H2O Murni', satuan: 'ltr', negara: 'Indonesia', jumlah: 0.45, hargaSatuan: 4750, persenKDN: 0.60 },
      { id: 'm4', uraian: 'Filler A', spesifikasi: 'Kalsika (Kalium 26.14%, Silika 51.57%)', satuan: 'kg', negara: 'Indonesia', jumlah: 0.48, hargaSatuan: 249000, persenKDN: 0.80 },
      { id: 'm5', uraian: 'Filler B', spesifikasi: 'Al2O3 Formulasi', satuan: 'kg', negara: 'Indonesia', jumlah: 0.04, hargaSatuan: 705000, persenKDN: 0.25 },
      { id: 'm6', uraian: 'Filler C', spesifikasi: 'Zrsilicate 320 mesh (Zirconium Silicate)', satuan: 'kg', negara: 'Indonesia', jumlah: 0.09, hargaSatuan: 90000, persenKDN: 0.25 },
      { id: 'm7', uraian: 'Additive', spesifikasi: 'Refractory clays SK-36 (Al2O3 48% SiO2)', satuan: 'kg', negara: 'Indonesia', jumlah: 0.04, hargaSatuan: 42300, persenKDN: 0.25 },
      { id: 'm8', uraian: 'Kemasan Primer', spesifikasi: 'Ember Plastik HD Kapasitas 10 Ltr', satuan: 'pcs', negara: 'Indonesia', jumlah: 1, hargaSatuan: 23583, persenKDN: 0.25 },
    ],
    tkConditionId: 1,
    foConditionId: 1,
  },
  {
    id: 'preset-solar-pv',
    name: 'Modul Surya PV Monokristalin 550W',
    updatedAt: new Date().toISOString(),
    identity: {
      pelakuUsaha: 'PT Energi Nusantara Contoh',
      nip: '00.000.000.0-000.000',
      alamat: 'Kawasan Industri Contoh, Jawa Tengah',
      jenisProduk: 'Solar PV Module',
      tipeProduk: 'Monocrystalline Perc 550W',
      spesifikasi: '144 Half-Cell Monocrystalline Solar Panel 22.8% Efficiency',
      standar: 'IEC 61215 / SNI IEC 61730',
      sku: 'ENS-550M-PERC',
      noSertifikat: 'TKDN-SAMPLE-2025-002',
      kategori: 'Ketenagalistrikan & Energi Baru Terbarukan',
      tanggalPenilaian: new Date().toISOString().split('T')[0],
      penilai: 'Manajer Penjaminan Mutu',
    },
    materials: [
      { id: 'm1', uraian: 'Solar Cell', spesifikasi: 'Mono PERC 182mm Half Cut', satuan: 'pcs', negara: 'Indonesia', jumlah: 144, hargaSatuan: 8500, persenKDN: 0.80 },
      { id: 'm2', uraian: 'Bingkai Alumunium', spesifikasi: 'Anodized Aluminum Alloy Frame 35mm', satuan: 'set', negara: 'Indonesia', jumlah: 1, hargaSatuan: 185000, persenKDN: 1.0 },
      { id: 'm3', uraian: 'Kaca Tempered', spesifikasi: 'High Transmission Solar Glass 3.2mm', satuan: 'm2', negara: 'Indonesia', jumlah: 2.2, hargaSatuan: 95000, persenKDN: 0.80 },
      { id: 'm4', uraian: 'EVA Sheet', spesifikasi: 'Encapsulant Film Anti-PID', satuan: 'm2', negara: 'Import', jumlah: 4.4, hargaSatuan: 22000, persenKDN: 0.0 },
      { id: 'm5', uraian: 'Backsheet', spesifikasi: 'Fluoropolymer Protective Backsheet', satuan: 'm2', negara: 'Import', jumlah: 2.2, hargaSatuan: 38000, persenKDN: 0.0 },
      { id: 'm6', uraian: 'Junction Box', spesifikasi: 'IP68 Waterproof 3 Bypass Diodes', satuan: 'set', negara: 'Indonesia', jumlah: 1, hargaSatuan: 62000, persenKDN: 0.60 },
      { id: 'm7', uraian: 'Kabel & Konektor MC4', spesifikasi: 'Solar Cable 4mm2 1.2M', satuan: 'set', negara: 'Indonesia', jumlah: 1, hargaSatuan: 28000, persenKDN: 1.0 },
    ],
    tkConditionId: 1,
    foConditionId: 1,
  },
  {
    id: 'preset-pompa-sentrifugal',
    name: 'Pompa Sentrifugal Industri 15kW',
    updatedAt: new Date().toISOString(),
    identity: {
      pelakuUsaha: 'PT Tirta Mekanika Contoh',
      nip: '00.000.000.0-000.000',
      alamat: 'Kawasan Industri Contoh, Surabaya, Jawa Timur',
      jenisProduk: 'Pompa Sentrifugal',
      tipeProduk: 'End-Suction Centrifugal Pump 15kW',
      spesifikasi: 'Flow Rate 120 m3/h, Head 45m, Cast Iron Body, SS316 Impeller',
      standar: 'ISO 2858 / SNI 05-2189',
      sku: 'TMU-PUMP-15K',
      noSertifikat: 'TKDN-SAMPLE-2025-003',
      kategori: 'Mesin & Peralatan Industri',
      tanggalPenilaian: new Date().toISOString().split('T')[0],
      penilai: 'Engineer Sertifikasi Produk',
    },
    materials: [
      { id: 'm1', uraian: 'Casing Pompa', spesifikasi: 'Cast Iron FC250 Pengecoran Lokal', satuan: 'unit', negara: 'Indonesia', jumlah: 1, hargaSatuan: 3400000, persenKDN: 1.0 },
      { id: 'm2', uraian: 'Impeller Stainless', spesifikasi: 'SS316 Precision Casting', satuan: 'unit', negara: 'Indonesia', jumlah: 1, hargaSatuan: 1850000, persenKDN: 0.80 },
      { id: 'm3', uraian: 'Poros Pompa (Shaft)', spesifikasi: 'SS420 High Strength Machined', satuan: 'unit', negara: 'Indonesia', jumlah: 1, hargaSatuan: 950000, persenKDN: 0.80 },
      { id: 'm4', uraian: 'Mechanical Seal', spesifikasi: 'Silicon Carbide Mechanical Seal', satuan: 'set', negara: 'Import', jumlah: 1, hargaSatuan: 480000, persenKDN: 0.0 },
      { id: 'm5', uraian: 'Motor Listrik 15kW', spesifikasi: '3-Phase Motor 4-Pole IE3 Efficiency', satuan: 'unit', negara: 'Indonesia', jumlah: 1, hargaSatuan: 6200000, persenKDN: 0.60 },
      { id: 'm6', uraian: 'Baseframe & Coupling', spesifikasi: 'Mild Steel Fabrication with Guard', satuan: 'set', negara: 'Indonesia', jumlah: 1, hargaSatuan: 1250000, persenKDN: 1.0 },
    ],
    tkConditionId: 1,
    foConditionId: 1,
  }
];
