import React from 'react';
import { ProductIdentity } from '../types';
import { Tag, Building2, ShieldCheck, FileCheck, ArrowRight, Layers } from 'lucide-react';

interface FormProductIdentityProps {
  identity: ProductIdentity;
  onChange: (updated: ProductIdentity) => void;
  onNext: () => void;
}

export const FormProductIdentity: React.FC<FormProductIdentityProps> = ({
  identity,
  onChange,
  onNext,
}) => {
  const handleChange = (field: keyof ProductIdentity, value: string) => {
    onChange({
      ...identity,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-black text-slate-950">🏷️ Identitas Produk &amp; Pelaku Usaha</h2>
          <p className="text-xs text-slate-900 font-semibold">
            Informasi legalitas perusahaan, spesifikasi barang, dan nomor registrasi acuan TKDN
          </p>
        </div>
      </div>

      <div className="m3-card p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-border pb-3 text-xs font-bold uppercase tracking-wider text-primary">
          <Building2 className="w-4 h-4" />
          <span>Informasi Perusahaan &amp; Legalitas</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Nama Pelaku Usaha / Perusahaan Industri <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={identity.pelakuUsaha}
              onChange={(e) => handleChange('pelakuUsaha', e.target.value)}
              placeholder="Contoh: PT Indah Amanah"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              NIB / NPWP / ID Registrasi Perusahaan
            </label>
            <input
              type="text"
              value={identity.nip}
              onChange={(e) => handleChange('nip', e.target.value)}
              placeholder="Contoh: 9120304928102"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Alamat Pabrik / Fasilitas Produksi Utama
            </label>
            <input
              type="text"
              value={identity.alamat}
              onChange={(e) => handleChange('alamat', e.target.value)}
              placeholder="Contoh: Kawasan Industri Jababeka Phase V, Cikarang, Jawa Barat"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-border pb-3 text-xs font-bold uppercase tracking-wider text-primary pt-3">
          <Tag className="w-4 h-4" />
          <span>Spesifikasi Produk &amp; Standar Mutu</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Jenis Produk <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={identity.jenisProduk}
              onChange={(e) => handleChange('jenisProduk', e.target.value)}
              placeholder="Contoh: Cat Water Based"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Tipe Produk / Varian
            </label>
            <input
              type="text"
              value={identity.tipeProduk}
              onChange={(e) => handleChange('tipeProduk', e.target.value)}
              placeholder="Contoh: Cairan Pelapis Logam Anti Korosi"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Nomor SKU / Katalog
            </label>
            <input
              type="text"
              value={identity.sku}
              onChange={(e) => handleChange('sku', e.target.value)}
              placeholder="Contoh: CWB-IND-2025-V2"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Spesifikasi Teknis Lengkap
            </label>
            <input
              type="text"
              value={identity.spesifikasi}
              onChange={(e) => handleChange('spesifikasi', e.target.value)}
              placeholder="Contoh: High Durability Anti-Rust Coating, Non-Toxic 20L Kemasan Ember HD"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Standar Acuan (SNI / ISO)
            </label>
            <input
              type="text"
              value={identity.standar}
              onChange={(e) => handleChange('standar', e.target.value)}
              placeholder="Contoh: SNI 04-6954-2019"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Kategori Sektor Industri
            </label>
            <select
              value={identity.kategori}
              onChange={(e) => handleChange('kategori', e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            >
              <option value="Kimia & Material Konstruksi">Kimia &amp; Material Konstruksi</option>
              <option value="Ketenagalistrikan & Energi">Ketenagalistrikan &amp; Energi</option>
              <option value="Mesin & Peralatan Industri">Mesin &amp; Peralatan Industri</option>
              <option value="Elektronika & Telekomunikasi">Elektronika &amp; Telekomunikasi</option>
              <option value="Tekstil & Produk Tekstil">Tekstil &amp; Produk Tekstil</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              No. Sertifikat TKDN (Jika Ada)
            </label>
            <input
              type="text"
              value={identity.noSertifikat || ''}
              onChange={(e) => handleChange('noSertifikat', e.target.value)}
              placeholder="Contoh: TKDN-KEMENPERIN-2025-089"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1.5">
              Tanggal Penilaian / Asesmen
            </label>
            <input
              type="date"
              value={identity.tanggalPenilaian}
              onChange={(e) => handleChange('tanggalPenilaian', e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-surface-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-bold text-xs flex items-center gap-2 shadow-sm transition-transform active:scale-95"
        >
          <span>Lanjut ke Form 1.1 - Bahan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
