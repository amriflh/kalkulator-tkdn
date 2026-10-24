import { jsPDF } from 'jspdf';
import { CalculationResult, PdfExportOptions, ProductIdentity, MaterialItem } from '../types';
import { formatNumber, formatRupiah } from './calculator';
import { FO_CONDITIONS, TK_CONDITIONS } from '../data/constants';

export async function exportToPdf(
  identity: ProductIdentity,
  materials: MaterialItem[],
  tkConditionId: number,
  foConditionId: number,
  res: CalculationResult,
  options: PdfExportOptions
): Promise<void> {
  const isLandscape = options.paperSize === 'a4-landscape';
  const isReceipt = options.paperSize === 'receipt';
  const isFitOnePage = options.fitToOnePage && !isReceipt;

  let pdf: jsPDF;

  if (isReceipt) {
    // Thermal receipt roll format (80mm width)
    pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: [80, 280],
    });
  } else if (options.paperSize === 'letter') {
    pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'letter',
    });
  } else {
    pdf = new jsPDF({
      orientation: isLandscape ? 'l' : 'p',
      unit: 'mm',
      format: 'a4',
    });
  }

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = isReceipt ? 4 : isFitOnePage ? 8 : 12;
  const contentWidth = pageWidth - margin * 2;

  let y = margin;

  const checkPageBreak = (neededHeight: number): boolean => {
    if (!isFitOnePage && y + neededHeight > pageHeight - (isReceipt ? 5 : 12)) {
      pdf.addPage();
      y = margin;
      return true;
    }
    return false;
  };

  // -------------------------------------------------------------
  // 1. Header Banner
  // -------------------------------------------------------------
  if (!isReceipt) {
    const bannerHeight = isFitOnePage ? 14 : 18;
    pdf.setFillColor(0, 80, 50); // Primary Emerald #005032
    pdf.rect(margin, y, contentWidth, bannerHeight, 'F');

    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 10.5 : 12.5);
    pdf.text('REKAPITULASI HASIL PENILAIAN TKDN BARANG', margin + 4, y + (isFitOnePage ? 5.8 : 7.5));

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 7 : 8);
    pdf.text(
      'Berdasarkan Peraturan Menteri Perindustrian No. 35 Tahun 2025',
      margin + 4,
      y + (isFitOnePage ? 10.5 : 13.5)
    );

    pdf.setFontSize(isFitOnePage ? 7 : 8);
    pdf.text(
      `Tanggal: ${identity.tanggalPenilaian || new Date().toISOString().split('T')[0]}`,
      pageWidth - margin - 4,
      y + (isFitOnePage ? 10.5 : 13.5),
      { align: 'right' }
    );

    y += bannerHeight + (isFitOnePage ? 3 : 5);
  } else {
    pdf.setFillColor(0, 80, 50);
    pdf.rect(margin, y, contentWidth, 12, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.text('HASIL PENILAIAN TKDN', pageWidth / 2, y + 5, { align: 'center' });
    pdf.setFontSize(6.8);
    pdf.text('Permenperin 35/2025', pageWidth / 2, y + 9.5, { align: 'center' });
    y += 15;
  }

  // -------------------------------------------------------------
  // 2. Identity Card Box
  // -------------------------------------------------------------
  const identityHeight = isReceipt ? 22 : isFitOnePage ? 18 : 24;
  pdf.setDrawColor(203, 213, 225); // slate-300
  pdf.setFillColor(248, 250, 252); // slate-50
  pdf.roundedRect(margin, y, contentWidth, identityHeight, 2, 2, 'FD');

  pdf.setTextColor(15, 23, 42); // slate-900
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(isReceipt ? 7.5 : isFitOnePage ? 8 : 9);
  pdf.text('IDENTITAS PRODUK & PELAKU USAHA', margin + 4, y + (isFitOnePage ? 4.2 : 5));

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(isReceipt ? 6.5 : isFitOnePage ? 6.8 : 7.5);

  if (!isReceipt) {
    const col1 = margin + 4;
    const col2 = margin + contentWidth / 2 + 2;

    if (isFitOnePage) {
      pdf.text(`Pelaku Usaha : ${identity.pelakuUsaha || '-'}`, col1, y + 8.5);
      pdf.text(`NIB / NPWP   : ${identity.nip || '-'}`, col1, y + 12);
      pdf.text(`Jenis Produk : ${identity.jenisProduk || '-'}`, col1, y + 15.5);

      pdf.text(`Tipe / SKU  : ${identity.tipeProduk || '-'} (${identity.sku || '-'})`, col2, y + 8.5);
      pdf.text(`Spesifikasi : ${identity.spesifikasi || '-'}`, col2, y + 12);
      pdf.text(`Standar Mutu: ${identity.standar || '-'}`, col2, y + 15.5);
    } else {
      pdf.text(`Pelaku Usaha  : ${identity.pelakuUsaha || '-'}`, col1, y + 10);
      pdf.text(`NIB / NPWP    : ${identity.nip || '-'}`, col1, y + 14.5);
      pdf.text(`Jenis Produk  : ${identity.jenisProduk || '-'}`, col1, y + 19);

      pdf.text(`Tipe / SKU    : ${identity.tipeProduk || '-'} (${identity.sku || '-'})`, col2, y + 10);
      pdf.text(`Spesifikasi   : ${identity.spesifikasi || '-'}`, col2, y + 14.5);
      pdf.text(`Standar Mutu : ${identity.standar || '-'}`, col2, y + 19);
    }
    y += identityHeight + (isFitOnePage ? 3 : 4.5);
  } else {
    pdf.text(`Perusahaan : ${identity.pelakuUsaha || '-'}`, margin + 4, y + 9);
    pdf.text(`Produk     : ${identity.jenisProduk || '-'}`, margin + 4, y + 13);
    pdf.text(`Tipe/SKU   : ${identity.tipeProduk || '-'}`, margin + 4, y + 17);
    y += 25;
  }

  // -------------------------------------------------------------
  // 3. Status Score Hero Card
  // -------------------------------------------------------------
  const passBgColor = res.isLulus ? [220, 252, 231] : [254, 226, 226];
  const passTextColor = res.isLulus ? [22, 101, 52] : [153, 27, 27];
  const passBorderColor = res.isLulus ? [134, 239, 172] : [252, 165, 165];
  const cardHeight = isReceipt ? 18 : isFitOnePage ? 15 : 20;

  pdf.setFillColor(passBgColor[0], passBgColor[1], passBgColor[2]);
  pdf.setDrawColor(passBorderColor[0], passBorderColor[1], passBorderColor[2]);
  pdf.roundedRect(margin, y, contentWidth, cardHeight, 2, 2, 'FD');

  pdf.setTextColor(0, 80, 50);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(isReceipt ? 12 : isFitOnePage ? 14 : 16);
  pdf.text(`${formatNumber(res.tkdnTotalPct)}%`, margin + 5, y + (isReceipt ? 11 : isFitOnePage ? 10 : 12.5));

  pdf.setTextColor(passTextColor[0], passTextColor[1], passTextColor[2]);
  pdf.setFontSize(isReceipt ? 7 : isFitOnePage ? 8 : 9.5);
  pdf.text(
    res.isLulus ? 'STATUS: MEMENUHI SYARAT / LULUS (>= 40%)' : 'STATUS: BELUM MEMENUHI SYARAT (< 40%)',
    pageWidth - margin - 5,
    y + (isReceipt ? 8 : isFitOnePage ? 6.5 : 8.5),
    { align: 'right' }
  );

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(isReceipt ? 5.5 : isFitOnePage ? 6.2 : 7.2);
  pdf.text(
    'Nilai TKDN Total Gabungan (Bahan 75% + Tenaga Kerja 10% + Overhead 15%)',
    pageWidth - margin - 5,
    y + (isReceipt ? 14 : isFitOnePage ? 11.5 : 15),
    { align: 'right' }
  );

  y += cardHeight + (isFitOnePage ? 3 : 4.5);

  // -------------------------------------------------------------
  // 4. Breakdown Summary Table (Form 1.4)
  // -------------------------------------------------------------
  checkPageBreak(28);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(isReceipt ? 7.5 : isFitOnePage ? 8 : 9);
  pdf.setTextColor(15, 23, 42);
  pdf.text('RINGKASAN FORMULIR PENILAIAN (FORM 1.4)', margin, y);
  y += isFitOnePage ? 3 : 4;

  if (!isReceipt) {
    const w1 = 10;
    const w3 = 26;
    const w4 = 28;
    const w5 = 32;
    const w2 = contentWidth - (w1 + w3 + w4 + w5);

    const rowH = isFitOnePage ? 4.5 : 5.5;

    // Header
    pdf.setFillColor(226, 232, 240); // slate-200
    pdf.rect(margin, y, contentWidth, rowH, 'F');

    pdf.setFontSize(isFitOnePage ? 6.8 : 7.5);
    pdf.setTextColor(15, 23, 42);

    let x = margin;
    pdf.text('No', x + w1 / 2, y + (rowH - 1.2), { align: 'center' }); x += w1;
    pdf.text('Unsur Penilaian Barang', x + 2, y + (rowH - 1.2)); x += w2;
    pdf.text('Bobot Regulasi', x + w3 / 2, y + (rowH - 1.2), { align: 'center' }); x += w3;
    pdf.text('Rasio KDN', x + w4 / 2, y + (rowH - 1.2), { align: 'center' }); x += w4;
    pdf.text('Capaian TKDN (%)', x + w5 / 2, y + (rowH - 1.2), { align: 'center' });

    y += rowH;

    const rows = [
      {
        no: 'I',
        name: 'Bahan / Material Langsung (Form 1.1)',
        weight: '75.00%',
        kdn: `${(res.tkdnBahanRasio * 100).toFixed(2)}%`,
        pct: `${formatNumber(res.tkdnBahanPct)}%`,
      },
      {
        no: 'II',
        name: 'Tenaga Kerja Langsung (Form 1.2)',
        weight: '10.00%',
        kdn: `${(res.tkdnTKRasio * 100).toFixed(0)}%`,
        pct: `${formatNumber(res.tkdnTKPct)}%`,
      },
      {
        no: 'III',
        name: 'Biaya Tidak Langsung / Overhead (Form 1.3)',
        weight: '15.00%',
        kdn: `${(res.tkdnFORasio * 100).toFixed(0)}%`,
        pct: `${formatNumber(res.tkdnFOPct)}%`,
      },
    ];

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 6.5 : 7.2);

    rows.forEach((r, idx) => {
      if (idx % 2 === 1) {
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, y, contentWidth, rowH, 'F');
      }

      let rx = margin;
      pdf.text(r.no, rx + w1 / 2, y + (rowH - 1.2), { align: 'center' }); rx += w1;
      pdf.text(r.name, rx + 2, y + (rowH - 1.2)); rx += w2;
      pdf.text(r.weight, rx + w3 / 2, y + (rowH - 1.2), { align: 'center' }); rx += w3;
      pdf.text(r.kdn, rx + w4 / 2, y + (rowH - 1.2), { align: 'center' }); rx += w4;
      pdf.setFont('helvetica', 'bold');
      pdf.text(r.pct, rx + w5 / 2, y + (rowH - 1.2), { align: 'center' });
      pdf.setFont('helvetica', 'normal');

      pdf.setDrawColor(226, 232, 240);
      pdf.line(margin, y + rowH, margin + contentWidth, y + rowH);
      y += rowH;
    });

    // Total Row
    pdf.setFillColor(220, 252, 231); // emerald-100
    pdf.rect(margin, y, contentWidth, rowH + 0.5, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(0, 80, 50);
    pdf.setFontSize(isFitOnePage ? 7 : 8);
    pdf.text('NILAI GABUNGAN TKDN BARANG', margin + 3, y + (rowH - 1));
    pdf.text('100.00%', margin + w1 + w2 + w3 / 2, y + (rowH - 1), { align: 'center' });
    pdf.setFontSize(isFitOnePage ? 8 : 9);
    pdf.text(`${formatNumber(res.tkdnTotalPct)}%`, margin + w1 + w2 + w3 + w4 + w5 / 2, y + (rowH - 1), { align: 'center' });

    y += rowH + (isFitOnePage ? 3 : 5);
  } else {
    // Receipt Summary
    y += 2;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);
    pdf.setTextColor(15, 23, 42);
    pdf.text(`1. Bahan (75%) : ${formatNumber(res.tkdnBahanPct)}%`, margin + 2, y);
    pdf.text(`2. TK (10%)    : ${formatNumber(res.tkdnTKPct)}%`, margin + 2, y + 3.5);
    pdf.text(`3. FO (15%)    : ${formatNumber(res.tkdnFOPct)}%`, margin + 2, y + 7);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`TOTAL          : ${formatNumber(res.tkdnTotalPct)}%`, margin + 2, y + 11);
    y += 15;
  }

  // -------------------------------------------------------------
  // 5. Detailed Material List Table (Form 1.1)
  // -------------------------------------------------------------
  if (options.includeDetailedMaterials && materials.length > 0 && !isReceipt) {
    checkPageBreak(20);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 8 : 9);
    pdf.setTextColor(15, 23, 42);
    pdf.text(`DAFTAR RINCIAN BAHAN / MATERIAL LANGSUNG (${materials.length} ITEM)`, margin, y);
    y += isFitOnePage ? 3 : 4;

    // Carefully scaled column widths summing EXACTLY to contentWidth
    const wNo = 8;
    const wSat = 13;
    const wJml = 15;
    const wHarga = 22;
    const wTotal = 30;
    const wKdnPct = 15;

    const remWidth = contentWidth - (wNo + wSat + wJml + wHarga + wTotal + wKdnPct);
    const wUraian = Math.floor(remWidth * 0.5);
    const wSpec = remWidth - wUraian;

    const colHeaders = [
      { id: 'no', label: 'No', width: wNo, align: 'center' as const },
      { id: 'uraian', label: 'Uraian Bahan', width: wUraian, align: 'left' as const },
      { id: 'spec', label: 'Spesifikasi / Jenis', width: wSpec, align: 'left' as const },
      { id: 'sat', label: 'Satuan', width: wSat, align: 'center' as const },
      { id: 'jml', label: 'Jumlah', width: wJml, align: 'right' as const },
      { id: 'harga', label: 'Harga (Rp)', width: wHarga, align: 'right' as const },
      { id: 'total', label: 'Biaya Pemakaian', width: wTotal, align: 'right' as const },
      { id: 'kdn', label: '% KDN', width: wKdnPct, align: 'center' as const },
    ];

    // Table Header
    const matHeaderH = isFitOnePage ? 4.5 : 5.5;
    pdf.setFillColor(241, 245, 249); // slate-100
    pdf.rect(margin, y, contentWidth, matHeaderH, 'F');
    pdf.setFontSize(isFitOnePage ? 6.2 : 7.2);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(15, 23, 42);

    let curX = margin;
    colHeaders.forEach((col) => {
      let textX = curX + 1.2;
      if (col.align === 'center') textX = curX + col.width / 2;
      if (col.align === 'right') textX = curX + col.width - 1.2;

      pdf.text(col.label, textX, y + (matHeaderH - 1.2), { align: col.align });
      curX += col.width;
    });

    y += matHeaderH;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 6 : 6.8);

    materials.forEach((m, idx) => {
      const itemCost = m.jumlah * m.hargaSatuan;

      // Wrap text cleanly to avoid horizontal collisions
      const uraianLines = pdf.splitTextToSize(m.uraian || '-', wUraian - 2);
      const specLines = pdf.splitTextToSize(m.spesifikasi || '-', wSpec - 2);
      const maxLines = Math.max(uraianLines.length, specLines.length, 1);

      const lineSpacing = isFitOnePage ? 2.5 : 3;
      const rowHeight = Math.max(isFitOnePage ? 3.8 : 4.8, maxLines * lineSpacing + 1);

      checkPageBreak(rowHeight);

      if (idx % 2 === 1) {
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, y, contentWidth, rowHeight, 'F');
      }

      let rx = margin;

      // Column 1: No
      pdf.text((idx + 1).toString(), rx + wNo / 2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'center' });
      rx += wNo;

      // Column 2: Uraian Bahan
      pdf.text(uraianLines, rx + 1.2, y + (isFitOnePage ? 2.8 : 3.4));
      rx += wUraian;

      // Column 3: Spesifikasi
      pdf.text(specLines, rx + 1.2, y + (isFitOnePage ? 2.8 : 3.4));
      rx += wSpec;

      // Column 4: Satuan
      pdf.text(m.satuan || '-', rx + wSat / 2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'center' });
      rx += wSat;

      // Column 5: Jumlah
      pdf.text(formatNumber(m.jumlah, 2), rx + wJml - 1.2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'right' });
      rx += wJml;

      // Column 6: Harga Satuan
      pdf.text(formatRupiah(m.hargaSatuan).replace('Rp', '').trim(), rx + wHarga - 1.2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'right' });
      rx += wHarga;

      // Column 7: Biaya Pemakaian
      pdf.setFont('helvetica', 'bold');
      pdf.text(formatRupiah(itemCost).replace('Rp', '').trim(), rx + wTotal - 1.2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'right' });
      pdf.setFont('helvetica', 'normal');
      rx += wTotal;

      // Column 8: % KDN
      pdf.text(`${(m.persenKDN * 100).toFixed(0)}%`, rx + wKdnPct / 2, y + (isFitOnePage ? 2.8 : 3.4), { align: 'center' });

      pdf.setDrawColor(241, 245, 249);
      pdf.line(margin, y + rowHeight, margin + contentWidth, y + rowHeight);

      y += rowHeight;
    });

    // Material Total Row
    checkPageBreak(5);
    pdf.setFillColor(241, 245, 249);
    const totRowH = isFitOnePage ? 4.5 : 5.5;
    pdf.rect(margin, y, contentWidth, totRowH, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 6.5 : 7.2);
    pdf.setTextColor(15, 23, 42);

    pdf.text('TOTAL BIAYA BAHAN:', margin + wNo + 1.2, y + (totRowH - 1.2));

    const col7RightEdge = margin + wNo + wUraian + wSpec + wSat + wJml + wHarga + wTotal - 1.2;
    pdf.text(formatRupiah(res.totalBiayaBahan), col7RightEdge, y + (totRowH - 1.2), { align: 'right' });

    y += totRowH + (isFitOnePage ? 3 : 4.5);
  }

  // -------------------------------------------------------------
  // 6. Formula Details Section
  // -------------------------------------------------------------
  if (options.includeFormulaDetails && !isReceipt) {
    checkPageBreak(18);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 7.5 : 8.5);
    pdf.setTextColor(15, 23, 42);
    pdf.text('RINCIAN PERHITUNGAN FORMULA REGULASI', margin, y);
    y += isFitOnePage ? 3 : 4;

    const formulaH = isFitOnePage ? 13 : 16;
    pdf.setFillColor(248, 250, 252);
    pdf.setDrawColor(203, 213, 225);
    pdf.roundedRect(margin, y, contentWidth, formulaH, 1.5, 1.5, 'FD');

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 6.2 : 7);
    pdf.setTextColor(51, 65, 85);

    const tkOpt = TK_CONDITIONS.find((c) => c.id === tkConditionId);
    const foOpt = FO_CONDITIONS.find((c) => c.id === foConditionId);

    const stepSpacing = isFitOnePage ? 3.5 : 4.2;
    const firstLineY = y + (isFitOnePage ? 3.6 : 4.2);

    pdf.text(
      `1. TKDN Bahan = Σ(Proporsi Pemakaian × % KDN) × 75% = ${(res.tkdnBahanRasio * 100).toFixed(2)}% × 75% = ${formatNumber(res.tkdnBahanPct)}%`,
      margin + 3,
      firstLineY
    );
    pdf.text(
      `2. TKDN TK    = KDN TK (${tkOpt?.title || 'Kondisi 1'}) × 10% = ${(res.tkdnTKRasio * 100).toFixed(0)}% × 10% = ${formatNumber(res.tkdnTKPct)}%`,
      margin + 3,
      firstLineY + stepSpacing
    );
    pdf.text(
      `3. TKDN FO    = KDN FO (${foOpt?.title || 'Kondisi 1'}) × 15% = ${(res.tkdnFORasio * 100).toFixed(0)}% × 15% = ${formatNumber(res.tkdnFOPct)}%`,
      margin + 3,
      firstLineY + stepSpacing * 2
    );

    y += formulaH + (isFitOnePage ? 3 : 4.5);
  }

  // -------------------------------------------------------------
  // 7. Recommendations Section (If space allows)
  // -------------------------------------------------------------
  if (options.includeRecommendations && !isReceipt) {
    const uncertifiedCount = materials.filter((m) => m.persenKDN < 1).length;
    const hasRecs = uncertifiedCount > 0 || tkConditionId > 1 || foConditionId > 1;

    if (hasRecs) {
      checkPageBreak(16);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(isFitOnePage ? 7.5 : 8.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text('REKOMENDASI OPTIMALISASI CAPAIAN TKDN', margin, y);
      y += isFitOnePage ? 2.8 : 3.8;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(isFitOnePage ? 6 : 6.8);
      pdf.setTextColor(30, 41, 59);

      if (uncertifiedCount > 0) {
        pdf.setFont('helvetica', 'bold');
        pdf.text(`• Prioritaskan Sertifikasi Supplier Bahan (${uncertifiedCount} Item Uncertified)`, margin + 2, y);
        pdf.setFont('helvetica', 'normal');
        y += isFitOnePage ? 2.6 : 3.2;
        pdf.text('  Meminta sertifikat TKDN dari vendor atau mengganti ke bahan baku bersertifikat dapat meningkatkan skor.', margin + 2, y);
        y += isFitOnePage ? 3 : 3.8;
      }

      if (tkConditionId > 1) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('• Optimalisasi Tenaga Kerja Langsung (Form 1.2)', margin + 2, y);
        pdf.setFont('helvetica', 'normal');
        y += isFitOnePage ? 2.6 : 3.2;
        pdf.text('  Meningkatkan rasio TK WNI >= 50% atau kepemilikan fasilitas dapat menaikkan nilai TKDN TK hingga 10%.', margin + 2, y);
        y += isFitOnePage ? 3 : 3.8;
      }

      if (foConditionId > 1) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('• Investasi / Kemitraan Pabrikasi Overhead (Form 1.3)', margin + 2, y);
        pdf.setFont('helvetica', 'normal');
        y += isFitOnePage ? 2.6 : 3.2;
        pdf.text('  Menggunakan pabrik milik sendiri di Indonesia dapat memaksimalkan kontribusi Overhead hingga 15%.', margin + 2, y);
        y += isFitOnePage ? 3 : 3.8;
      }

      y += isFitOnePage ? 1.5 : 2.5;
    }
  }

  // -------------------------------------------------------------
  // 8. Notes Section
  // -------------------------------------------------------------
  if (options.notes.trim()) {
    checkPageBreak(12);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 7 : 8);
    pdf.setTextColor(15, 23, 42);
    pdf.text('CATATAN / KETERANGAN TAMBAHAN:', margin, y);
    y += isFitOnePage ? 2.8 : 3.5;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 6 : 7);
    pdf.setTextColor(51, 65, 85);
    const noteLines = pdf.splitTextToSize(options.notes.trim(), contentWidth);
    pdf.text(noteLines, margin, y);
    y += noteLines.length * (isFitOnePage ? 2.5 : 3.2) + (isFitOnePage ? 2 : 3);
  }

  // -------------------------------------------------------------
  // 9. Signature Block (Kolom Tanda Tangan & Stempel Legalitas)
  // -------------------------------------------------------------
  if (options.includeSignatureBlock && !isReceipt) {
    const sigBlockHeight = isFitOnePage ? 20 : 28;
    checkPageBreak(sigBlockHeight);

    y += isFitOnePage ? 1.5 : 3;

    const sigColWidth = (contentWidth - 12) / 2;
    const sigX1 = margin + 2;
    const sigX2 = margin + contentWidth / 2 + 4;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 6.8 : 7.5);
    pdf.setTextColor(51, 65, 85);

    pdf.text('Disiapkan Oleh,', sigX1 + sigColWidth / 2, y, { align: 'center' });
    pdf.text('Disetujui / Diverifikasi Oleh,', sigX2 + sigColWidth / 2, y, { align: 'center' });

    y += 3.5;

    // Dashed Box for Stamp / Signature Placeholder
    const stampBoxH = isFitOnePage ? 10 : 14;
    pdf.setDrawColor(203, 213, 225);
    pdf.setFillColor(248, 250, 252);
    pdf.setLineDashPattern([1.5, 1.5], 0);

    pdf.roundedRect(sigX1, y, sigColWidth, stampBoxH, 1, 1, 'FD');
    pdf.roundedRect(sigX2, y, sigColWidth, stampBoxH, 1, 1, 'FD');

    pdf.setLineDashPattern([], 0); // reset line dash

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 5.8 : 6.5);
    pdf.setTextColor(100, 116, 139);

    pdf.text('[ STEMPEL PERUSAHAAN & TANDA TANGAN ]', sigX1 + sigColWidth / 2, y + stampBoxH / 2 + 1, { align: 'center' });
    pdf.text('[ STEMPEL LEGALITAS & VALIDASI ]', sigX2 + sigColWidth / 2, y + stampBoxH / 2 + 1, { align: 'center' });

    y += stampBoxH + (isFitOnePage ? 3 : 4);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(isFitOnePage ? 7 : 8);
    pdf.setTextColor(15, 23, 42);
    pdf.text(identity.penilai || 'Tim Verifikator TKDN Internal', sigX1 + sigColWidth / 2, y, { align: 'center' });
    pdf.text(identity.pelakuUsaha || 'PT Pelaku Usaha / Penjamin Mutu', sigX2 + sigColWidth / 2, y, { align: 'center' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(isFitOnePage ? 5.8 : 6.5);
    pdf.setTextColor(100, 116, 139);
    pdf.text('Penilai / Tim Verifikator TKDN', sigX1 + sigColWidth / 2, y + (isFitOnePage ? 2.8 : 3.5), { align: 'center' });
    pdf.text('Pimpinan / Director / Legal Officer', sigX2 + sigColWidth / 2, y + (isFitOnePage ? 2.8 : 3.5), { align: 'center' });
  }

  // -------------------------------------------------------------
  // 10. Multi-Page Running Header / Footer Pass
  // -------------------------------------------------------------
  if (!isReceipt) {
    const totalPages = pdf.internal.pages.length - 1; // 1-indexed count in jsPDF
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);

      // Running Footer Line
      const footerY = pageHeight - (isFitOnePage ? 5 : 7);
      pdf.setDrawColor(203, 213, 225); // slate-300
      pdf.line(margin, footerY, pageWidth - margin, footerY);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(isFitOnePage ? 5.8 : 6.5);
      pdf.setTextColor(100, 116, 139); // slate-500
      pdf.text(
        'Laporan Resmi Self-Assessment TKDN - Permenperin No. 35 Tahun 2025',
        margin,
        footerY + 3.2
      );
      pdf.text(
        `Halaman ${i} dari ${totalPages}`,
        pageWidth - margin,
        footerY + 3.2,
        { align: 'right' }
      );
    }
  }

  // Save document with clean filename
  const sanitizedName = identity.jenisProduk
    ? identity.jenisProduk.replace(/[^a-zA-Z0-9_-]/g, '_')
    : 'Produk';
  const filename = `Laporan_TKDN_${sanitizedName}_${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(filename);
}
