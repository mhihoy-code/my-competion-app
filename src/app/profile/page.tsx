'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { currentUser, userModules, products, resources } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

export default function ProfilePage() {
  const { t, language } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(currentUser);

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key];
  };

  const purchased = products.slice(0, 3);
  const badges = ["Top Contributor", "Study Buddy", "100+ Downloads", "Consistent Learner"];

  const handleSaveProfile = () => {
    setEditing(false);
    showToast("Profil mis à jour avec succès !");
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center gap-5 mb-8">
        <div className="w-24 h-24 rounded-3xl text-7xl flex items-center justify-center bg-[#F8F4F3] border-2 border-[#D5A09B]/30">{profile.avatar}</div>
        <div>
          <div className="text-4xl font-semibold tracking-tighter">{profile.nameFr}</div>
          <div className="text-[#5C514E] mt-0.5">{profile.university} • {profile.level}</div>
          <button onClick={() => setEditing(!editing)} className="mt-2 text-sm font-semibold px-5 py-1 rounded-full border border-[#D5A09B] hover:bg-white">{t.profile.editProfile}</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* ACADEMIC INFO */}
        <div className="card p-7 lg:col-span-1">
          <h3 className="font-semibold mb-4 text-xl">{t.profile.academicInfo}</h3>
          {!editing ? (
            <div className="space-y-4 text-sm">
              <div><span className="text-[#5C514E]">Université</span><br /><span className="font-medium">{profile.university}</span></div>
              <div><span className="text-[#5C514E]">{t.profile.level}</span><br /><span className="font-medium">{profile.level} Biologie</span></div>
              <div><span className="text-[#5C514E]">Disponibilité</span><br /><span className="font-medium">{profile.availability}</span></div>
              <div><span className="text-[#5C514E]">Membre depuis</span><br /><span className="font-medium">Septembre 2023</span></div>
            </div>
          ) : (
            <div className="space-y-3 text-sm">
              <input className="w-full p-3 border rounded-2xl" value={profile.availability} onChange={e => setProfile({ ...profile, availability: e.target.value })} />
              <button onClick={handleSaveProfile} className="btn-primary w-full mt-1">Enregistrer</button>
            </div>
          )}
        </div>

        {/* INTERESTS */}
        <div className="card p-7 lg:col-span-1">
          <h3 className="font-semibold mb-4 text-xl">{t.profile.interests}</h3>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((int, i) => (
              <div key={i} className="px-4 py-1 bg-[#E1CBC8] rounded-full text-sm">{int}</div>
            ))}
          </div>
          <div className="mt-6 text-xs uppercase tracking-widest text-[#8BA272]">BADGES &amp; RÉCOMPENSES</div>
          <div className="flex gap-2 flex-wrap mt-2">
            {badges.map((b, idx) => (
              <span key={idx} className="bg-[#8BA272] text-white px-3 py-px text-xs rounded-full">{b}</span>
            ))}
          </div>
        </div>

        {/* COMPLETED MODULES */}
        <div className="card p-7 lg:col-span-1">
          <h3 className="font-semibold mb-4 text-xl">{t.profile.completedModules}</h3>
          <div className="space-y-2">
            {userModules.map((m, idx) => (
              <div key={idx} className="flex justify-between items-center px-4 py-2 rounded-xl bg-white border border-[#E1CBC8]">
                <div>{m.nameFr}</div>
                <div className={`text-xs px-2 py-0.5 rounded-full ${m.completed ? 'bg-[#8BA272] text-white' : 'bg-[#E1CBC8]'}`}>{m.progress}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* PURCHASED RESOURCES */}
        <div className="card p-7 lg:col-span-2">
          <h3 className="font-semibold mb-4 text-xl">{t.profile.purchasedResources}</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {purchased.map((p, idx) => (
              <div key={idx} className="bg-white rounded-2xl border px-4 py-4 text-sm">
                <div className="font-medium">{getLocalized(p, 'title')}</div>
                <div className="text-xs text-[#8BA272] mt-1">{p.priceMad} MAD • Téléchargé</div>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="card p-7 lg:col-span-1">
          <h3 className="font-semibold mb-4 text-xl">{t.profile.achievements}</h3>
          <ul className="text-sm space-y-2 text-[#5C514E]">
            <li>✔️ 42 ressources téléchargées</li>
            <li>✔️ 9 partenaires connectés</li>
            <li>✔️ 3 ressources créées</li>
            <li>✔️ 2 870 MAD générés en tant que créatrice</li>
          </ul>
        </div>
      </div>

      <div className="mt-9 text-center text-xs text-[#8BA272]">mhiCo — Votre réussite, notre mission. Merci de faire partie de la communauté !</div>
    </div>
  );
}
