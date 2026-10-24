import { CalculationResult, MaterialItem } from '../types';
import { FO_CONDITIONS, TK_CONDITIONS, WEIGHTS } from '../data/constants';

export function calculateTKDN(
  materials: MaterialItem[],
  tkConditionId: number,
  foConditionId: number
): CalculationResult {
  // Total Material Cost
  const totalBiayaBahan = materials.reduce(
    (sum, m) => sum + m.jumlah * m.hargaSatuan,
    0
  );

  // KDN Material Ratio = Sum(Proporsi_i * PersenKDN_i)
  let tkdnBahanRasio = 0;
  if (totalBiayaBahan > 0) {
    tkdnBahanRasio = materials.reduce((sum, m) => {
      const itemCost = m.jumlah * m.hargaSatuan;
      const proporsi = itemCost / totalBiayaBahan;
      return sum + proporsi * m.persenKDN;
    }, 0);
  }

  // Get Labor condition ratio
  const tkOpt = TK_CONDITIONS.find((c) => c.id === tkConditionId) || TK_CONDITIONS[0];
  const tkdnTKRasio = tkOpt.bobot;

  // Get Overhead condition ratio
  const foOpt = FO_CONDITIONS.find((c) => c.id === foConditionId) || FO_CONDITIONS[0];
  const tkdnFORasio = foOpt.bobot;

  // Weighted Percentage contributions
  const tkdnBahanPct = tkdnBahanRasio * WEIGHTS.BAHAN * 100;
  const tkdnTKPct = tkdnTKRasio * WEIGHTS.TENAGA_KERJA * 100;
  const tkdnFOPct = tkdnFORasio * WEIGHTS.OVERHEAD * 100;

  const tkdnTotalPct = tkdnBahanPct + tkdnTKPct + tkdnFOPct;
  const isLulus = tkdnTotalPct >= 40;

  return {
    totalBiayaBahan,
    tkdnBahanRasio,
    tkdnBahanPct,
    tkdnTKRasio,
    tkdnTKPct,
    tkdnFORasio,
    tkdnFOPct,
    tkdnTotalPct,
    isLulus,
    kdnBahanRatio: tkdnBahanRasio,
    klnBahanRatio: Math.max(0, 1 - tkdnBahanRasio),
    kdnTKRatio: tkdnTKRasio,
    klnTKRatio: Math.max(0, 1 - tkdnTKRasio),
    kdnFORatio: tkdnFORasio,
    klnFORatio: Math.max(0, 1 - tkdnFORasio),
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(val: number, decimals: number = 2): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
}

export interface TKDNRecommendation {
  type: 'success' | 'warning' | 'info';
  title: string;
  description: string;
  impactPct: number;
}

export function generateRecommendations(
  materials: MaterialItem[],
  res: CalculationResult
): TKDNRecommendation[] {
  const recommendations: TKDNRecommendation[] = [];

  if (res.isLulus) {
    recommendations.push({
      type: 'success',
      title: 'Kualifikasi Batas Minimal TKDN Terpenuhi (≥ 40%)',
      description: `Nilai TKDN total saat ini adalah ${formatNumber(res.tkdnTotalPct)}%, memenuhi ambang batas syarat pengadaan pemerintah / BUMN (Permenperin No. 35 Tahun 2025).`,
      impactPct: 0,
    });
  } else {
    const deficit = 40 - res.tkdnTotalPct;
    recommendations.push({
      type: 'warning',
      title: `Perlu Peningkatan ${formatNumber(deficit)}% untuk Mencapai Target Minimal 40%`,
      description: `Produk belum memenuhi syarat kelulusan TKDN minimal 40%. Di bawah ini adalah langkah strategis optimasi komponen.`,
      impactPct: deficit,
    });
  }

  // Analyze Materials for low KDN impact
  if (res.totalBiayaBahan > 0) {
    const lowKdnItems = materials
      .map((m) => {
        const cost = m.jumlah * m.hargaSatuan;
        const prop = cost / res.totalBiayaBahan;
        return {
          item: m,
          cost,
          prop,
          unclaimedPct: prop * (1.0 - m.persenKDN) * WEIGHTS.BAHAN * 100,
        };
      })
      .filter((i) => i.unclaimedPct > 0.5)
      .sort((a, b) => b.unclaimedPct - a.unclaimedPct);

    if (lowKdnItems.length > 0) {
      const top = lowKdnItems[0];
      recommendations.push({
        type: 'info',
        title: `Optimasi Bahan Utama: "${top.item.uraian}" (${top.item.spesifikasi})`,
        description: `Bahan ini berkontribusi ${(top.prop * 100).toFixed(1)}% dari total biaya bahan tetapi KDN-nya baru ${(top.item.persenKDN * 100).toFixed(0)}%. Jika diganti dengan bahan ber-Sertifikat TKDN 100%, total nilai TKDN akan naik sebesar +${top.unclaimedPct.toFixed(2)}%.`,
        impactPct: top.unclaimedPct,
      });
    }
  }

  // Labor & Overhead Analysis
  if (res.tkdnTKRasio < 1.0) {
    recommendations.push({
      type: 'info',
      title: 'Peluang Peningkatan Tenaga Kerja (Form 1.2)',
      description: `Saat ini kondisi Tenaga Kerja menggunakan Kondisi dengan KDN ${(res.tkdnTKRasio * 100).toFixed(0)}%. Memastikan produksi dilakukan penuh di pabrik milik sendiri dengan ≥ 50% TK Indonesia akan memberikan potensi kenaikan +${((1.0 - res.tkdnTKRasio) * WEIGHTS.TENAGA_KERJA * 100).toFixed(2)}%.`,
      impactPct: (1.0 - res.tkdnTKRasio) * WEIGHTS.TENAGA_KERJA * 100,
    });
  }

  if (res.tkdnFORasio < 1.0) {
    recommendations.push({
      type: 'info',
      title: 'Peluang Peningkatan Factory Overhead (Form 1.3)',
      description: `Saat ini Factory Overhead berada di KDN ${(res.tkdnFORasio * 100).toFixed(0)}%. Melakukan produksi sendiri di fasilitas investasi domestik dapat meningkatkan skor sebesar +${((1.0 - res.tkdnFORasio) * WEIGHTS.OVERHEAD * 100).toFixed(2)}%.`,
      impactPct: (1.0 - res.tkdnFORasio) * WEIGHTS.OVERHEAD * 100,
    });
  }

  return recommendations;
}
