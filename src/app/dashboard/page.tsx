'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { currentUser, userModules, resources, students, savedResourceIds, recentResources, deadlines } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

export default function DashboardPage() {
  const { t, language } = useLanguage();
  const [savedIds] = useState(savedResourceIds);

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key];
  };

  const myModules = userModules.map(um => {
    const mod = resources.find(r => r.moduleId === um.moduleId) ? 
      { name: userModules.find(u => u.moduleId === um.moduleId)?.nameFr || '' } : null;
    return {
      ...um,
      name: um.nameFr || 'Module',
    };
  });

  const recent = resources.filter(r => recentResources.includes(r.id));
  const saved = resources.filter(r => savedIds.includes(r.id));
  const suggestedPartners = students.filter(s => s.id !== currentUser.id).slice(0, 3);

  const handleSaveResource = (id: number) => {
    showToast("Ressource sauvegardée dans votre bibliothèque !");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* WELCOME HEADER */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <div className="text-sm text-[#8BA272] font-medium tracking-wider">{t.dashboard.welcome.toUpperCase()}</div>
          <h1 className="text-4xl font-semibold tracking-tight mt-1">{currentUser.nameFr.split(' ')[0]} ! 👋</h1>
          <p className="text-[#5C514E] mt-1">{currentUser.university} • {currentUser.level} Biologie</p>
        </div>
        <Link href="/partners" className="btn-primary px-8 hidden md:block">+ {t.common.findPartner}</Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* CURRENT MODULES */}
        <div className="lg:col-span-5 card p-7">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-xl">{t.dashboard.currentModules}</h3>
            <Link href="/resources" className="text-xs text-[#D5A09B] font-medium">Voir tout →</Link>
          </div>
          <div className="space-y-4">
            {myModules.map((mod, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between mb-1.5 text-sm">
                    <span className="font-medium">{mod.name}</span>
                    <span className="text-[#8BA272] font-semibold">{mod.progress}%</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${mod.progress}%` }} /></div>
                </div>
                {mod.completed && <span className="badge bg-[#8BA272] text-white text-xs">Terminé</span>}
              </div>
            ))}
          </div>
        </div>

        {/* LEARNING PROGRESS + DEADLINES */}
        <div className="lg:col-span-4 card p-7">
          <h3 className="font-semibold text-xl mb-5">{t.dashboard.learningProgress}</h3>
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-1">
              <span>Progression globale</span>
              <span className="font-semibold text-[#8BA272]">73%</span>
            </div>
            <div className="h-3 bg-[#E1CBC8] rounded-full overflow-hidden"><div className="h-3 w-[73%] bg-[#8BA272] rounded-full" /></div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm tracking-wider text-[#5C514E]">{t.dashboard.upcomingDeadlines}</h4>
            {deadlines.map((d, idx) => (
              <div key={idx} className="flex justify-between border-t py-[13px] text-sm last:border-b-0 border-[#E1CBC8]">
                <div>
                  <div className="font-medium">{d.title}</div>
                  <div className="text-xs text-[#8BA272]">{d.module}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[#D5A09B]">{d.date}</div>
                  <div className="text-xs text-[#5C514E]">{d.days} jours</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECOMMENDED PARTNERS — HIGHLIGHTED */}
        <div className="lg:col-span-3 card p-7 border-2 border-[#D5A09B]/40 bg-gradient-to-b from-white to-[#FDF9F8]">
          <div className="flex items-center gap-2 mb-4">
            <div className="font-semibold text-xl">{t.dashboard.recommendedPartners}</div>
            <span className="text-[10px] px-2 py-px rounded-full bg-[#D5A09B] text-white font-semibold">IA</span>
          </div>
          <div className="space-y-3">
            {suggestedPartners.map((p, idx) => (
              <Link key={idx} href="/partners" className="block bg-white border border-[#E1CBC8] rounded-2xl p-3.5 hover:border-[#D5A09B] transition">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{p.avatar}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold truncate text-sm">{p.nameFr}</div>
                    <div className="text-xs text-[#5C514E] truncate">{p.university}</div>
                    <div className="mt-1 text-[10px] text-[#8BA272]">{p.availability.split(',')[0]}</div>
                  </div>
                  <div className="text-xs px-3 py-1 bg-[#8BA272] text-white rounded-full">Match 92%</div>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/partners" className="mt-4 block text-center text-sm font-semibold text-[#D5A09B] hover:underline">Voir tous les partenaires →</Link>
        </div>

        {/* RECENTLY VIEWED */}
        <div className="lg:col-span-7 card p-7">
          <div className="flex justify-between mb-5">
            <h3 className="font-semibold text-xl">{t.dashboard.recentResources}</h3>
            <Link href="/resources" className="text-sm text-[#D5A09B]">Bibliothèque →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recent.map((res, idx) => (
              <div key={idx} className="bg-[#F8F4F3] rounded-2xl p-4">
                <div className="font-semibold mb-1 leading-tight text-sm pr-1">{getLocalized(res, 'title')}</div>
                <div className="text-xs text-[#5C514E] mb-3">{getLocalized(res, 'description').slice(0, 70)}...</div>
                <div className="flex items-center justify-between text-xs">
                  <span>{res.priceMad ? `${res.priceMad} MAD` : 'Gratuit'}</span>
                  <button onClick={() => handleSaveResource(res.id)} className="text-[#8BA272] hover:underline">Sauvegarder</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SAVED DOCUMENTS */}
        <div className="lg:col-span-5 card p-7">
          <h3 className="font-semibold text-xl mb-5">{t.dashboard.savedDocs}</h3>
          {saved.length > 0 ? (
            <div className="space-y-[13px]">
              {saved.map((r, i) => (
                <div key={i} className="flex items-center gap-4 rounded-xl bg-white border border-[#E1CBC8] px-4 py-3 text-sm">
                  <div className="flex-1 font-medium">{getLocalized(r, 'title')}</div>
                  <a href={r.fileUrl} className="btn-green text-xs px-5 py-1.5">Télécharger</a>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-[#5C514E]">Aucun document sauvegardé pour le moment.</div>
          )}
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/partners" className="inline-block btn-primary px-10 py-3.5 text-base">Trouver mon partenaire d'étude idéal →</Link>
      </div>
    </div>
  );
}
