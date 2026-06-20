'use client';

import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/language-context';
import { resources, modules, faculties, resourceTypes, semesters, degrees } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

export default function ResourcesPage() {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('Toutes');
  const [selectedDegree, setSelectedDegree] = useState('Toutes');
  const [selectedSemester, setSelectedSemester] = useState('Tous');
  const [selectedType, setSelectedType] = useState('Tous');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'price'>('popular');
  const [saved, setSaved] = useState<number[]>([1, 4]);

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key] || '';
  };

  const filteredResources = useMemo(() => {
    let result = [...resources];

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(r =>
        getLocalized(r, 'title').toLowerCase().includes(q) ||
        getLocalized(r, 'description').toLowerCase().includes(q)
      );
    }

    // Apply filters (simplified for prototype)
    if (selectedType !== 'Tous') {
      result = result.filter(r => r.type === selectedType.toLowerCase());
    }

    // Sort
    if (sortBy === 'popular') {
      result.sort((a, b) => b.downloadCount - a.downloadCount);
    } else if (sortBy === 'price') {
      result.sort((a, b) => (a.priceMad || 0) - (b.priceMad || 0));
    }

    return result;
  }, [searchTerm, selectedType, sortBy, language]);

  const handleDownload = (res: any) => {
    showToast(`Téléchargement de "${getLocalized(res, 'title')}" commencé`);
  };

  const toggleSave = (id: number) => {
    if (saved.includes(id)) {
      setSaved(saved.filter(s => s !== id));
    } else {
      setSaved([...saved, id]);
      showToast('Ressource ajoutée aux favoris');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-9">
      <div className="mb-8">
        <div className="uppercase text-xs tracking-[2px] text-[#D5A09B] font-semibold">BIBLIOTHÈQUE ACADÉMIQUE</div>
        <h1 className="section-title text-4xl mt-1">{t.resources.title}</h1>
        <p className="text-lg text-[#5C514E] mt-2 max-w-3xl">{t.resources.subtitle}</p>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.resources.title + '...'}
            className="w-full pl-12 py-3.5 rounded-3xl bg-white border border-[#E1CBC8] text-lg"
          />
          <span className="absolute left-5 top-4 text-2xl">🔎</span>
        </div>

        <select value={selectedType} onChange={e => setSelectedType(e.target.value)} className="px-5 py-3.5 rounded-3xl border bg-white border-[#E1CBC8]">
          {resourceTypes.map(r => <option key={r} value={r}>{r}</option>)}
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="px-5 py-3.5 rounded-3xl border bg-white border-[#E1CBC8]">
          <option value="popular">{t.resources.sortPopular}</option>
          <option value="newest">{t.resources.sortNewest}</option>
          <option value="price">{t.resources.sortPriceLow}</option>
        </select>
      </div>

      {/* RESULTS */}
      <div className="mb-4 text-sm text-[#5C514E]">{filteredResources.length} {t.resources.results}</div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((res) => {
          const mod = modules.find(m => m.id === res.moduleId);
          const isSaved = saved.includes(res.id);
          return (
            <div key={res.id} className="resource-card card p-6 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <span className="badge bg-[#D5A09B]/10 text-[#D5A09B] font-semibold tracking-wider text-xs">{res.type.toUpperCase()}</span>
                <button onClick={() => toggleSave(res.id)} className={`text-xl ${isSaved ? 'text-[#D5A09B]' : 'text-[#A6B29D] hover:text-[#D5A09B]'}`}>
                  {isSaved ? '★' : '☆'}
                </button>
              </div>

              <h3 className="font-semibold text-[17px] leading-snug mb-2">{getLocalized(res, 'title')}</h3>
              <p className="text-sm text-[#5C514E] line-clamp-3 flex-1">{getLocalized(res, 'description')}</p>

              <div className="mt-auto pt-5 flex items-end justify-between">
                <div>
                  <div className="text-xs text-[#8BA272]">{mod?.nameFr} • {mod?.semester}</div>
                  <div className="font-semibold text-xl mt-0.5 tracking-tighter">
                    {res.priceMad ? `${res.priceMad} MAD` : <span className="text-[#8BA272]">GRATUIT</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleDownload(res)} className="btn-green px-6 py-[9px] text-sm">{t.common.download}</button>
                  <button onClick={() => showToast('Merci ! Ajouté à votre bibliothèque.')} className="px-4 py-2.5 border border-[#D5A09B] rounded-full text-sm font-medium hover:bg-[#D5A09B]/10">
                    {t.common.save}
                  </button>
                </div>
              </div>
              <div className="text-[11px] text-[#8BA272] mt-4">{res.downloadCount.toLocaleString()} téléchargements</div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && <div className="text-center py-10 text-[#5C514E]">Aucun résultat pour cette recherche.</div>}
    </div>
  );
}
