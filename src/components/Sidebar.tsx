import React from 'react';
import {
  LayoutDashboard,
  Tag,
  Package,
  Users,
  Factory,
  BarChart3,
  Cloud,
  Settings,
  Sparkles,
} from 'lucide-react';

export type TabType =
  | 'beranda'
  | 'identitas'
  | 'bahan'
  | 'tenaga-kerja'
  | 'factory-overhead'
  | 'hasil';

interface SidebarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  hasIdentity: boolean;
  materialsCount: number;
  hasTKCondition: boolean;
  hasFOCondition: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  hasIdentity,
  materialsCount,
  hasTKCondition,
  hasFOCondition,
}) => {
  const navItems = [
    {
      id: 'beranda' as TabType,
      label: 'Beranda & Ringkasan',
      shortLabel: 'Dashboard',
      icon: LayoutDashboard,
      isDone: true,
      badge: null,
    },
    {
      id: 'identitas' as TabType,
      label: 'Identitas Produk',
      shortLabel: 'Identitas',
      icon: Tag,
      isDone: hasIdentity,
      badge: hasIdentity ? 'Lengkap' : null,
    },
    {
      id: 'bahan' as TabType,
      label: 'Form 1.1 - Bahan',
      shortLabel: 'Bahan',
      icon: Package,
      isDone: materialsCount > 0,
      badge: `${materialsCount} item`,
    },
    {
      id: 'tenaga-kerja' as TabType,
      label: 'Form 1.2 - Tenaga Kerja',
      shortLabel: 'Tenaga Kerja',
      icon: Users,
      isDone: hasTKCondition,
      badge: hasTKCondition ? 'Terpilih' : null,
    },
    {
      id: 'factory-overhead' as TabType,
      label: 'Form 1.3 - Factory Overhead',
      shortLabel: 'Overhead',
      icon: Factory,
      isDone: hasFOCondition,
      badge: hasFOCondition ? 'Terpilih' : null,
    },
    {
      id: 'hasil' as TabType,
      label: 'Form 1.4 - Rekapitulasi TKDN',
      shortLabel: 'Rekapitulasi',
      icon: BarChart3,
      isDone: hasIdentity && materialsCount > 0 && hasTKCondition && hasFOCondition,
      badge: 'Hasil Total',
      highlight: true,
    },
  ];

  // Items for bottom navigation
  const bottomNavItems = [
    navItems[0], // Dashboard
    navItems[2], // Bahan
    navItems[3], // Tenaga Kerja
    navItems[5], // Rekapitulasi
  ];

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 bg-surface-card border-r border-border min-h-[calc(100vh-61px)] p-4 transition-colors">
        <div className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wider mb-3 px-3">
          Formulir Penilaian TKDN
        </div>

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all group ${
                  isActive
                    ? 'bg-[#005032] text-white shadow-sm shadow-[#005032]/20'
                    : 'text-slate-900 hover:bg-slate-100 hover:text-black'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-white' : item.highlight ? 'text-[#005032]' : 'text-slate-800'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200 text-slate-900'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.isDone && !isActive && (
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Regulatory Info Card */}
        <div className="mt-6 p-3.5 rounded-2xl bg-slate-100 border border-slate-200">
          <div className="flex items-center gap-2 text-xs font-black text-[#005032] mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#005032]" />
            <span>Permenperin No. 35 / 2025</span>
          </div>
          <p className="text-xs text-slate-900 font-semibold leading-relaxed">
            Bobot perhitungan TKDN Barang: Bahan (75%), Tenaga Kerja (10%), Overhead (15%).
          </p>
        </div>
      </aside>

      {/* Mobile / Compact Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-3 py-2 flex justify-around items-center shadow-2xl backdrop-blur-md">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className="flex flex-col items-center justify-center gap-1 transition-all"
            >
              <div
                className={`flex items-center justify-center px-5 py-1.5 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-[#e5eeff] text-[#005032] font-black'
                    : 'text-slate-800 hover:text-black'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] tracking-tight ${
                  isActive
                    ? 'font-black text-[#005032]'
                    : 'font-bold text-slate-900'
                }`}
              >
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
