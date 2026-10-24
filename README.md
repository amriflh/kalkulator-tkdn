# Kalkulator TKDN

Aplikasi web untuk menghitung **Tingkat Komponen Dalam Negeri (TKDN)** barang, mengacu pada **Peraturan Menteri Perindustrian (Permenperin) No. 35 Tahun 2025**. Dibuat sebagai alat bantu perhitungan yang cepat, akurat, dan mudah digunakan, lengkap dengan fitur ekspor laporan penilaian TKDN dalam format PDF siap cetak.

🔗 **Live Demo:** [kalkulator-tkdn.ahmad-amri-falah.workers.dev](https://kalkulator-tkdn.ahmad-amri-falah.workers.dev/)

---

## 📸 Tampilan Aplikasi

### 1. Dashboard Utama & Ringkasan Capaian TKDN
<p align="center">
  <img src="./assets/dashboard-preview.svg" alt="Dashboard Utama Kalkulator TKDN" width="100%">
</p>

<br/>

### 2. Ekspor Laporan Penilaian TKDN (PDF)
<p align="center">
  <img src="./assets/pdf-preview.svg" alt="Modal Ekspor Laporan PDF" width="100%">
</p>

---

## ✨ Fitur Utama

- **Perhitungan TKDN otomatis** sesuai formula pada Permenperin No. 35 Tahun 2025
- **Manajemen data identitas produk** dan rincian bahan/komponen (material items)
- **Ekspor laporan PDF** resmi dalam berbagai format kertas:
  - A4 (Portrait & Landscape) — dioptimalkan agar muat dalam 1 halaman
  - US Letter
  - Struk / Thermal Receipt (80mm)
- **Penyimpanan draf lokal** (local storage) — data proyek dan riwayat kalkulasi tidak hilang saat browser ditutup
- **Antarmuka modern & responsif** dengan skema warna emerald bergaya industri
- **Perhitungan real-time** setiap ada perubahan input

## 🛠️ Tech Stack

**Frontend & Framework**
- [React 18](https://react.dev/) — library UI berbasis komponen
- [TypeScript](https://www.typescriptlang.org/) — type safety untuk struktur data TKDN (`ProductIdentity`, `MaterialItem`, `CalculationResult`)
- [Vite](https://vitejs.dev/) — build tool & dev server

**Styling & UI**
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first CSS framework
- [Lucide React](https://lucide.dev/) — ikon SVG

**PDF Engine**
- [jsPDF](https://github.com/parallax/jsPDF) — ekspor laporan TKDN (Form 1.1 & Form 1.4) ke PDF dengan positioning presisi

**State & Persistence**
- React Hooks (`useState`, `useMemo`, `useEffect`)
- Browser LocalStorage API

**Deployment**
- [Cloudflare Workers/Pages](https://developers.cloudflare.com/) — aplikasi berjalan murni sebagai Single Page Application (SPA) client-side

## 📖 Dasar Hukum

Kalkulator ini mengacu pada:
> Peraturan Menteri Perindustrian Republik Indonesia Nomor 35 Tahun 2025 tentang Pedoman Penghitungan Tingkat Komponen Dalam Negeri (TKDN).

Aplikasi ini dibuat sebagai alat bantu independen dan tidak berafiliasi resmi dengan Kementerian Perindustrian RI. Hasil perhitungan bersifat referensi; verifikasi resmi tetap mengikuti mekanisme penilaian TKDN yang berlaku.

## 🚀 Menjalankan Secara Lokal

```bash
# Clone repository
git clone https://github.com/amriflh/kalkulator-tkdn.git
cd kalkulator-tkdn

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

## 📄 Lisensi

Proyek ini dilindungi hak cipta — **All Rights Reserved**. Kode dapat dilihat untuk keperluan portofolio/demonstrasi, namun tidak boleh disalin, dimodifikasi, atau didistribusikan ulang tanpa izin tertulis dari pemilik. Lihat file [LICENSE](./LICENSE) untuk detail lengkap.

## 👤 Author

**Ahmad Amri Falah**
