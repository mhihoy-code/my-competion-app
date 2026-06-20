'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { students, currentUser, modules } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

interface PartnerRequest {
  id: number;
  toId: number;
  status: 'pending' | 'accepted';
}

export default function PartnersPage() {
  const { t, language } = useLanguage();
  const [selectedModule, setSelectedModule] = useState('all');
  const [selectedUniversity, setSelectedUniversity] = useState('all');
  const [requests, setRequests] = useState<PartnerRequest[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key];
  };

  const otherStudents = students.filter(s => s.id !== currentUser.id);

  // Filter students
  const filtered = otherStudents.filter((s) => {
    let match = true;
    if (selectedUniversity !== 'all' && !s.university.includes(selectedUniversity)) match = false;
    if (selectedModule !== 'all') {
      // Simulate matching by interest or level overlap
      const hasInterest = s.interests.some(i => i.toLowerCase().includes(selectedModule.toLowerCase().slice(0, 5)));
      if (!hasInterest) match = false;
    }
    return match;
  });

  const uniOptions = ['all', 'Rabat', 'Marrakech', 'Fès', 'Casablanca'];

  const handleSendRequest = (partner: any) => {
    const newReq: PartnerRequest = { id: Date.now(), toId: partner.id, status: 'pending' };
    setRequests([...requests, newReq]);
    setShowModal(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      // auto-accept simulation
      setRequests(prev => prev.map(r => r.toId === partner.id ? { ...r, status: 'accepted' } : r));
    }, 2100);
  };

  const openProfile = (partner: any) => {
    setSelectedPartner(partner);
    setShowModal(true);
  };

  const sharedModulesFor = (partner: any) => {
    return partner.interests.slice(0, 3);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-9">
      {/* HEADER */}
      <div className="max-w-3xl mb-8">
        <div className="inline px-4 py-1 text-xs tracking-widest bg-[#D5A09B] text-white rounded-full font-semibold">INNOVATION CLÉ</div>
        <h1 className="section-title text-[42px] tracking-[-1.2px] mt-3 mb-3">{t.partners.title}</h1>
        <p className="text-[17px] text-[#5C514E]">{t.partners.subtitle}</p>
      </div>

      {/* FILTER BAR */}
      <div className="mb-7 flex flex-wrap gap-3 items-center bg-white p-4 rounded-3xl border border-[#E1CBC8]">
        <div className="font-semibold text-sm px-3">{t.partners.filterByModule}:</div>
        <select value={selectedModule} onChange={e => setSelectedModule(e.target.value)} className="border border-[#E1CBC8] rounded-full px-4 py-2 bg-white text-sm">
          <option value="all">Tous les modules</option>
          {modules.map(m => (
            <option key={m.id} value={m.nameFr}>{m.nameFr}</option>
          ))}
        </select>

        <div className="font-semibold text-sm px-3 ml-1">{t.partners.filterByUniversity}:</div>
        <select value={selectedUniversity} onChange={e => setSelectedUniversity(e.target.value)} className="border border-[#E1CBC8] rounded-full px-4 py-2 bg-white text-sm">
          {uniOptions.map(u => <option key={u} value={u}>{u === 'all' ? 'Toutes les universités' : 'Université ' + u}</option>)}
        </select>

        <div className="flex-1" />
        <div className="text-sm text-[#8BA272] font-medium pr-3">{filtered.length} partenaires disponibles</div>
      </div>

      {/* PARTNERS GRID - VERY PROMINENT */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 pb-12">
        {filtered.map((partner) => {
          const isRequested = requests.some(r => r.toId === partner.id);
          const accepted = requests.find(r => r.toId === partner.id && r.status === 'accepted');

          return (
            <div key={partner.id} className="partner-card card p-6 border border-[#D5A09B]/20 match-highlight">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-[#F8F4F3] flex items-center justify-center text-4xl flex-shrink-0 border border-[#E1CBC8]">
                  {partner.avatar}
                </div>
                <div>
                  <div className="font-semibold text-xl leading-none tracking-tight">{partner.nameFr}</div>
                  <div className="text-[#8BA272] text-sm mt-1">{partner.university}</div>
                  <div className="text-xs mt-1 text-[#5C514E]">{partner.level} • {partner.availability}</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="uppercase text-xs font-semibold tracking-[1px] text-[#D5A09B] mb-2">{t.partners.sharedModules}</div>
                <div className="flex flex-wrap gap-1.5">
                  {sharedModulesFor(partner).map((int: string, i: number) => (
                    <span key={i} className="module-chip text-[#2C2523]">{int}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C514E] mb-4">
                <div className="flex-1 h-px bg-[#E1CBC8]" />
                Intérêts communs : <span className="font-semibold text-[#8BA272]">3</span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => openProfile(partner)} 
                  className="flex-1 py-3 rounded-full border border-[#D5A09B] hover:bg-[#F8F4F3] font-medium text-sm"
                >
                  {t.partners.profile}
                </button>
                <button 
                  onClick={() => handleSendRequest(partner)} 
                  disabled={isRequested}
                  className="flex-1 py-3 rounded-full btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {accepted ? t.partners.requestAccepted : isRequested ? t.partners.requestSent : t.partners.sendRequest}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-14 text-[#5C514E]">{t.partners.noMatches}</div>
      )}

      {/* SMART MATCHING INFO */}
      <div className="rounded-3xl border-2 border-[#8BA272] bg-white p-8 text-center mt-4">
        <div className="text-[#8BA272] text-xs font-bold tracking-[2px] mb-1">ALGORITHME DE MATCHING</div>
        <div className="text-2xl font-semibold mb-1">Comment fonctionne notre système ?</div>
        <p className="text-[#5C514E] max-w-lg mx-auto">Nous analysons vos modules, disponibilités, style d’apprentissage et université pour trouver les partenaires les plus compatibles. Plus de 4 800 matchs ont déjà été réalisés.</p>
      </div>

      {/* PROFILE MODAL */}
      {showModal && selectedPartner && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4" onClick={() => setShowModal(false)}>
          <div className="modal bg-white rounded-3xl max-w-lg w-full p-8" onClick={e => e.stopPropagation()}>
            <div className="flex gap-5 mb-6">
              <div className="text-6xl">{selectedPartner.avatar}</div>
              <div>
                <div className="text-2xl font-semibold">{selectedPartner.nameFr}</div>
                <div className="text-[#8BA272]">{selectedPartner.university} • {selectedPartner.level}</div>
                <div className="text-xs mt-1">{selectedPartner.availability}</div>
              </div>
            </div>

            <div className="mb-6">
              <div className="uppercase text-xs font-medium tracking-widest mb-1.5 text-[#D5A09B]">{t.partners.profile}</div>
              <p className="text-[#5C514E] leading-relaxed">{getLocalized(selectedPartner, 'bio')}</p>
            </div>

            <div>
              <div className="font-semibold text-sm mb-2">Intérêts</div>
              <div className="flex flex-wrap gap-2">{selectedPartner.interests.map((i: string, idx: number) => <span key={idx} className="px-4 py-1 text-sm bg-[#E1CBC8] rounded-full">{i}</span>)}</div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => setShowModal(false)} className="flex-1 py-3.5 rounded-2xl border font-semibold">{t.common.cancel}</button>
              <button onClick={() => handleSendRequest(selectedPartner)} className="flex-1 py-3.5 rounded-2xl btn-primary">{t.partners.sendRequest}</button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50">
          <div className="modal card px-9 py-9 text-center max-w-xs">
            <div className="text-6xl mb-4">🎉</div>
            <div className="font-semibold text-xl mb-1">{t.partners.requestSent}</div>
            <div className="text-sm text-[#5C514E]">{t.partners.successMatch}</div>
          </div>
        </div>
      )}
    </div>
  );
}
