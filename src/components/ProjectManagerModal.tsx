import React, { useState } from 'react';
import { TKDNProject } from '../types';
import { PRESET_PROJECTS } from '../data/constants';
import {
  FolderOpen,
  Plus,
  Trash2,
  Download,
  Upload,
  X,
  Sparkles,
  Check,
  Calendar,
} from 'lucide-react';

interface ProjectManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProjectId: string;
  savedProjects: TKDNProject[];
  onSelectProject: (proj: TKDNProject) => void;
  onCreateNewProject: () => void;
  onDeleteProject: (id: string) => void;
  onImportJson: (proj: TKDNProject) => void;
}

export const ProjectManagerModal: React.FC<ProjectManagerModalProps> = ({
  isOpen,
  onClose,
  activeProjectId,
  savedProjects,
  onSelectProject,
  onCreateNewProject,
  onDeleteProject,
  onImportJson,
}) => {
  if (!isOpen) return null;

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.identity && parsed.materials) {
          const importedProject: TKDNProject = {
            ...parsed,
            id: `imported-${Date.now()}`,
            name: parsed.name || parsed.identity.jenisProduk || 'Proyek Impor',
            updatedAt: new Date().toISOString(),
          };
          onImportJson(importedProject);
          alert('Proyek berhasil diimpor!');
        } else {
          alert('Format file JSON tidak valid untuk TKDN Project.');
        }
      } catch (err) {
        alert('Gagal membaca file JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleExportJson = (proj: TKDNProject) => {
    const jsonStr = JSON.stringify(proj, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${proj.name.replace(/\s+/g, '_')}_TKDN.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="m3-card w-full max-w-2xl overflow-hidden shadow-2xl border border-border animate-scaleIn max-h-[85vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-5 bg-slate-100 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#005032] text-white">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-950">Kelola Proyek Assessment TKDN</h3>
              <p className="text-xs text-slate-900 font-semibold">
                Buka draft tersimpan, muat sampel produk, atau ekspor/impor data JSON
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

        {/* Body List */}
        <div className="p-6 space-y-6 overflow-y-auto text-xs flex-1">
          {/* Top Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
            <button
              onClick={onCreateNewProject}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container flex items-center gap-2 shadow-sm transition-transform active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Proyek Kosong Baru</span>
            </button>

            <label className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-surface-container-low hover:bg-surface-container border border-border text-on-surface flex items-center gap-2 cursor-pointer transition-all">
              <Upload className="w-4 h-4 text-primary" />
              <span>Impor File JSON</span>
              <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
            </label>
          </div>

          {/* User Saved Projects */}
          <div className="space-y-3">
            <h4 className="font-bold text-on-surface uppercase tracking-wider text-[11px] text-primary">
              Proyek Tersimpan Anda ({savedProjects.length})
            </h4>

            {savedProjects.length === 0 ? (
              <p className="p-4 rounded-xl border border-dashed border-border text-center text-on-surface-variant italic">
                Belum ada proyek tersimpan.
              </p>
            ) : (
              <div className="space-y-2">
                {savedProjects.map((p) => {
                  const isActive = p.id === activeProjectId;
                  return (
                    <div
                      key={p.id}
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-primary/10 border-primary shadow-sm'
                          : 'bg-surface-card border-border hover:border-primary/40'
                      }`}
                    >
                      <div
                        onClick={() => {
                          onSelectProject(p);
                          onClose();
                        }}
                        className="cursor-pointer flex-1 space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-on-surface text-xs">{p.name}</span>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-primary text-on-primary">
                              Aktif
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-on-surface-variant">
                          {p.identity.pelakuUsaha || 'Tanpa Perusahaan'} · {p.materials.length} Bahan Terdaftar
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleExportJson(p)}
                          className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                          title="Ekspor ke JSON"
                        >
                          <Download className="w-4 h-4" />
                        </button>

                        {savedProjects.length > 1 && (
                          <button
                            onClick={() => onDeleteProject(p.id)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                            title="Hapus proyek"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sample Presets */}
          <div className="space-y-3 pt-3 border-t border-border">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h4 className="font-bold text-on-surface uppercase tracking-wider text-[11px] text-primary">
                Sampel Preset Produk Industri Permenperin 35/2025
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRESET_PROJECTS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => {
                    onSelectProject(preset);
                    onClose();
                  }}
                  className="p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-border hover:border-primary/50 cursor-pointer transition-all space-y-1"
                >
                  <p className="font-bold text-on-surface text-xs leading-snug">{preset.name}</p>
                  <p className="text-[10px] text-on-surface-variant">{preset.identity.pelakuUsaha}</p>
                  <div className="pt-2 flex justify-between items-center text-[10px] text-primary font-semibold">
                    <span>{preset.materials.length} Bahan</span>
                    <span>Muat &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-surface-container-low border-t border-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-primary text-on-primary hover:bg-primary-container"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
