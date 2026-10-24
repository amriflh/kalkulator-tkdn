import React, { useState, useEffect } from 'react';
import { TKDNProject, ProductIdentity, MaterialItem } from './types';
import { PRESET_PROJECTS } from './data/constants';
import { calculateTKDN } from './utils/calculator';
import { Header } from './components/Header';
import { Sidebar, TabType } from './components/Sidebar';
import { HeroSummaryCard } from './components/HeroSummaryCard';
import { ProgressVisualizer } from './components/ProgressVisualizer';
import { CalculationCharts } from './components/CalculationCharts';
import { FormProductIdentity } from './components/FormProductIdentity';
import { FormMaterialList } from './components/FormMaterialList';
import { FormLaborConditions } from './components/FormLaborConditions';
import { FormOverheadConditions } from './components/FormOverheadConditions';
import { FormRecapResults } from './components/FormRecapResults';
import { PdfExportModal } from './components/PdfExportModal';
import { ProjectManagerModal } from './components/ProjectManagerModal';
import {
  Tag,
  Package,
  Users,
  Factory,
  BarChart3,
  Cloud,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Building,
  ExternalLink,
  Plus,
} from 'lucide-react';

export default function App() {
  // Ensure light mode is strictly enforced
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  // Projects State
  const [projects, setProjects] = useState<TKDNProject[]>(() => {
    const saved = localStorage.getItem('tkdn_saved_projects');
    if (saved) {
      try {
        const parsed: TKDNProject[] = JSON.parse(saved);
        // Replace old real NIB / NPWP data if cached in localStorage
        return parsed.map((p) => {
          if (['9120304928102', '8120009823194', '0220918273641'].includes(p.identity?.nip)) {
            return {
              ...p,
              identity: {
                ...p.identity,
                nip: '00.000.000.0-000.000',
              },
            };
          }
          return p;
        });
      } catch (e) {
        console.error('Failed to parse saved projects', e);
      }
    }
    return PRESET_PROJECTS;
  });

  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    return projects[0]?.id || PRESET_PROJECTS[0].id;
  });

  const [activeTab, setActiveTab] = useState<TabType>('beranda');

  // Modals
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  // Get active project
  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0] || PRESET_PROJECTS[0];

  // Save changes to current project
  const updateActiveProject = (updatedFields: Partial<TKDNProject>) => {
    setProjects((prev) => {
      const next = prev.map((p) => {
        if (p.id === activeProject.id) {
          return {
            ...p,
            ...updatedFields,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      });
      localStorage.setItem('tkdn_saved_projects', JSON.stringify(next));
      return next;
    });
  };

  // Perform Calculation
  const calculationRes = calculateTKDN(
    activeProject.materials,
    activeProject.tkConditionId,
    activeProject.foConditionId
  );

  // Form Step Completion checks
  const hasIdentity = Boolean(
    activeProject.identity.pelakuUsaha && activeProject.identity.jenisProduk
  );
  const materialsCount = activeProject.materials.length;
  const hasTKCondition = activeProject.tkConditionId > 0;
  const hasFOCondition = activeProject.foConditionId > 0;

  // Project Actions
  const handleCreateNewProject = () => {
    const newProj: TKDNProject = {
      id: `proj-${Date.now()}`,
      name: `Proyek Assessment TKDN ${projects.length + 1}`,
      updatedAt: new Date().toISOString(),
      identity: {
        pelakuUsaha: '',
        nip: '',
        alamat: '',
        jenisProduk: '',
        tipeProduk: '',
        spesifikasi: '',
        standar: '',
        sku: '',
        kategori: 'Kimia & Material Konstruksi',
        tanggalPenilaian: new Date().toISOString().split('T')[0],
        penilai: '',
      },
      materials: [],
      tkConditionId: 1,
      foConditionId: 1,
    };

    const nextProjects = [newProj, ...projects];
    setProjects(nextProjects);
    setActiveProjectId(newProj.id);
    localStorage.setItem('tkdn_saved_projects', JSON.stringify(nextProjects));
    setActiveTab('identitas');
    setIsProjectModalOpen(false);
  };

  const handleDeleteProject = (id: string) => {
    const next = projects.filter((p) => p.id !== id);
    if (next.length > 0) {
      setProjects(next);
      if (activeProjectId === id) {
        setActiveProjectId(next[0].id);
      }
      localStorage.setItem('tkdn_saved_projects', JSON.stringify(next));
    }
  };

  const handleImportJson = (proj: TKDNProject) => {
    const next = [proj, ...projects];
    setProjects(next);
    setActiveProjectId(proj.id);
    localStorage.setItem('tkdn_saved_projects', JSON.stringify(next));
    setActiveTab('beranda');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-sans transition-colors">
      {/* Header */}
      <Header
        activeProject={activeProject}
        onOpenPdfModal={() => setIsPdfModalOpen(true)}
        onOpenProjectModal={() => setIsProjectModalOpen(true)}
        isLulus={calculationRes.isLulus}
        totalPct={calculationRes.tkdnTotalPct}
      />

      {/* Main Workspace Layout */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col md:flex-row pb-20 md:pb-12">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          hasIdentity={hasIdentity}
          materialsCount={materialsCount}
          hasTKCondition={hasTKCondition}
          hasFOCondition={hasFOCondition}
        />

        {/* Content Viewport */}
        <main className="flex-1 p-4 md:p-8 space-y-6 overflow-hidden">
          {/* TAB 1: BERANDA / DASHBOARD */}
          {activeTab === 'beranda' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Welcome Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-on-surface">
                    Selamat Datang 👋
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Kalkulator &amp; Rekapitulasi TKDN Barang berdasarkan Permenperin No. 35 Tahun 2025
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsProjectModalOpen(true)}
                    className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface transition-all"
                  >
                    Ganti Proyek / Sampel
                  </button>
                  <button
                    onClick={() => setActiveTab('identitas')}
                    className="px-4 py-2 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container shadow-sm transition-transform active:scale-95"
                  >
                    Mulai Asesmen &rarr;
                  </button>
                </div>
              </div>

              {/* Hero Total Card */}
              <HeroSummaryCard
                res={calculationRes}
                onNavigateToTab={(t) => setActiveTab(t)}
              />

              {/* Arc Visualizer */}
              <ProgressVisualizer
                res={calculationRes}
                hasIdentity={hasIdentity}
                materialsCount={materialsCount}
                hasTKCondition={hasTKCondition}
                hasFOCondition={hasFOCondition}
              />

              {/* Calculation Charts & Graphs */}
              <CalculationCharts
                res={calculationRes}
                materials={activeProject.materials}
              />

              {/* Assessment Form Links List */}
              <section className="space-y-3">
                <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">
                  FORMULIR PENILAIAN
                </h3>

                <div className="space-y-2.5">
                  {/* Identitas Card */}
                  <div
                    onClick={() => setActiveTab('identitas')}
                    className="m3-card p-4 flex items-center justify-between cursor-pointer hover:border-[#005032]/40 transition-all active:scale-[0.99] group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#e5eeff] flex items-center justify-center text-[#005032]">
                        <Tag className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-on-surface">Identitas Produk</h4>
                        <p className="text-[11px] text-on-surface-variant">
                          Informasi Dasar &amp; SKU
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${hasIdentity ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <ChevronRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Form 1.1 Bahan Card */}
                  <div
                    onClick={() => setActiveTab('bahan')}
                    className="m3-card p-4 flex items-center justify-between cursor-pointer hover:border-[#005032]/40 transition-all active:scale-[0.99] group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#e5eeff] flex items-center justify-center text-[#005032]">
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-on-surface">Form 1.1 - Bahan</h4>
                        <p className="text-[11px] text-on-surface-variant">
                          Daftar Bahan Baku
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${materialsCount > 0 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      <ChevronRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Form 1.2 TK Card */}
                  <div
                    onClick={() => setActiveTab('tenaga-kerja')}
                    className="m3-card p-4 flex items-center justify-between cursor-pointer hover:border-[#005032]/40 transition-all active:scale-[0.99] group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#e5eeff] flex items-center justify-center text-[#005032]">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-on-surface">Form 1.2 - Tenaga Kerja</h4>
                        <p className="text-[11px] text-on-surface-variant">
                          Input Upah &amp; Jam Kerja
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!hasTKCondition ? (
                        <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-amber-200 text-amber-900 uppercase">
                          PENDING
                        </span>
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      )}
                      <ChevronRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Form 1.3 FO Card */}
                  <div
                    onClick={() => setActiveTab('factory-overhead')}
                    className="m3-card p-4 flex items-center justify-between cursor-pointer hover:border-[#005032]/40 transition-all active:scale-[0.99] group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#e5eeff] flex items-center justify-center text-[#005032]">
                        <Factory className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-on-surface">Form 1.3 - Factory Overhead</h4>
                        <p className="text-[11px] text-on-surface-variant">
                          Status Fasilitas &amp; Overhead
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <ChevronRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: IDENTITAS PRODUK */}
          {activeTab === 'identitas' && (
            <div className="animate-fadeIn">
              <FormProductIdentity
                identity={activeProject.identity}
                onChange={(updated) => updateActiveProject({ identity: updated })}
                onNext={() => setActiveTab('bahan')}
              />
            </div>
          )}

          {/* TAB 3: BAHAN / MATERIAL */}
          {activeTab === 'bahan' && (
            <div className="animate-fadeIn">
              <FormMaterialList
                materials={activeProject.materials}
                onChange={(mats) => updateActiveProject({ materials: mats })}
                onNext={() => setActiveTab('tenaga-kerja')}
                onPrev={() => setActiveTab('identitas')}
              />
            </div>
          )}

          {/* TAB 4: TENAGA KERJA */}
          {activeTab === 'tenaga-kerja' && (
            <div className="animate-fadeIn">
              <FormLaborConditions
                selectedConditionId={activeProject.tkConditionId}
                onSelectCondition={(id) => updateActiveProject({ tkConditionId: id })}
                onNext={() => setActiveTab('factory-overhead')}
                onPrev={() => setActiveTab('bahan')}
              />
            </div>
          )}

          {/* TAB 5: FACTORY OVERHEAD */}
          {activeTab === 'factory-overhead' && (
            <div className="animate-fadeIn">
              <FormOverheadConditions
                selectedConditionId={activeProject.foConditionId}
                onSelectCondition={(id) => updateActiveProject({ foConditionId: id })}
                onNext={() => setActiveTab('hasil')}
                onPrev={() => setActiveTab('tenaga-kerja')}
              />
            </div>
          )}

          {/* TAB 6: HASIL REKAPITULASI */}
          {activeTab === 'hasil' && (
            <div className="animate-fadeIn">
              <FormRecapResults
                identity={activeProject.identity}
                materials={activeProject.materials}
                tkConditionId={activeProject.tkConditionId}
                foConditionId={activeProject.foConditionId}
                res={calculationRes}
                onOpenPdfModal={() => setIsPdfModalOpen(true)}
                onPrev={() => setActiveTab('factory-overhead')}
              />
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      <PdfExportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        identity={activeProject.identity}
        materials={activeProject.materials}
        tkConditionId={activeProject.tkConditionId}
        foConditionId={activeProject.foConditionId}
        res={calculationRes}
      />

      <ProjectManagerModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        activeProjectId={activeProjectId}
        savedProjects={projects}
        onSelectProject={(proj) => {
          setActiveProjectId(proj.id);
          setActiveTab('beranda');
        }}
        onCreateNewProject={handleCreateNewProject}
        onDeleteProject={handleDeleteProject}
        onImportJson={handleImportJson}
      />

      {/* Floating Action Button (FAB) */}
      <button
        onClick={handleCreateNewProject}
        title="Buat Proyek Asesmen Baru"
        className="fixed bottom-20 right-5 sm:bottom-8 sm:right-8 z-50 w-14 h-14 rounded-full bg-[#005032] hover:bg-[#1d6947] text-white shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
}
