'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { products, resources, testimonials, modules } from '@/lib/mock-data';

export default function HomePage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const getLocalized = (item: any, key: string) => {
    if (language === 'fr') return item[`${key}Fr`] || item[key];
    if (language === 'ar') return item[`${key}Ar`] || item[key];
    return item[`${key}En`] || item[key];
  };

  const featuredBundles = products.slice(0, 3);
  const popularResources = resources.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative pt-16 pb-20 px-6 bg-gradient-to-b from-[#E1CBC8] via-[#E1CBC8] to-[#F8F4F3]">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/70 text-sm font-medium mb-6 border border-[#D5A09B]/30">
            🇲🇦 100% marocain • Pour les étudiants, par les étudiants
          </div>

          <h1 className="section-title text-[52px] leading-[1.05] tracking-[-1.5px] max-w-4xl mx-auto mb-6">
            {t.home.heroTitle}
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-[#5C514E] mb-10">
            {t.home.heroSubtitle}
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="w-full bg-white px-7 py-4 pl-14 rounded-3xl text-lg border border-[#E1CBC8] focus:border-[#D5A09B] shadow-lg"
              />
              <div className="absolute left-6 top-5 text-2xl">🔍</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/resources" className="btn-primary text-lg px-10 py-4">
              {t.home.heroCtaPrimary}
            </Link>
            <Link href="/partners" className="btn-secondary text-lg px-10 py-4 flex items-center justify-center gap-2">
              {t.home.heroCtaSecondary} → 
            </Link>
          </div>
        </div>

        {/* STATS */}
        <div className="max-w-4xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "17,420", label: t.home.statsStudents },
            { num: "8,930", label: t.home.statsResources },
            { num: "26", label: t.home.statsUniversities },
            { num: "4,872", label: t.home.statsPartners },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-3xl px-6 py-5 text-center">
              <div className="stat-number text-3xl font-semibold text-[#D5A09B]">{stat.num}</div>
              <div className="text-sm text-[#5C514E] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED BUNDLES */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="flex items-end justify-between mb-7">
          <div>
            <div className="uppercase tracking-[1.5px] text-xs font-semibold text-[#D5A09B]">CURATED FOR YOU</div>
            <h2 className="section-title text-3xl mt-1">{t.home.featuredBundles}</h2>
          </div>
          <Link href="/marketplace" className="text-[#D5A09B] font-semibold flex items-center gap-1 text-sm hover:underline">
            {t.common.viewAll} →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredBundles.map((product, idx) => (
            <Link href="/marketplace" key={idx} className="product-card card p-6 group">
              <div className="flex justify-between mb-3">
                <span className="badge bg-[#8BA272]/15 text-[#597F46]">{product.type}</span>
                <span className="price-tag">{product.priceMad} {t.common.mad}</span>
              </div>
              <h3 className="font-semibold text-xl leading-snug mb-2 group-hover:text-[#D5A09B] transition-colors">
                {getLocalized(product, 'title')}
              </h3>
              <p className="text-sm text-[#5C514E] line-clamp-2 mb-4">{getLocalized(product, 'description')}</p>
              <div className="flex items-center gap-3 text-xs">
                <div className="text-[#8BA272] font-medium">★ {product.rating}</div>
                <div className="text-[#5C514E]">{product.salesCount} vendus</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* POPULAR RESOURCES */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-7">
            <div>
              <h2 className="section-title text-3xl">{t.home.popularResources}</h2>
            </div>
            <Link href="/resources" className="btn-green text-sm px-6 py-2">Explorer la bibliothèque</Link>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {popularResources.map((res, idx) => {
              const mod = modules.find(m => m.id === res.moduleId);
              return (
                <Link href="/resources" key={idx} className="resource-card card p-5 border border-[#E1CBC8]/60">
                  <div className="uppercase text-[#8BA272] text-xs font-semibold tracking-widest mb-2">{res.type.toUpperCase()}</div>
                  <h4 className="font-semibold text-lg leading-tight mb-2 pr-1">{getLocalized(res, 'title')}</h4>
                  <p className="text-sm text-[#5C514E] mb-3 line-clamp-2">{getLocalized(res, 'description')}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#5C514E]">{mod?.nameFr}</span>
                    <span className="font-semibold text-[#D5A09B]">{res.priceMad ? `${res.priceMad} MAD` : t.common.free}</span>
                  </div>
                  <div className="mt-3 text-xs text-[#8BA272]">{res.downloadCount.toLocaleString()} téléchargements</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMART PARTNERS HIGHLIGHT - IMPORTANT */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="match-highlight rounded-[28px] px-9 py-10 md:py-12 flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1">
            <div className="uppercase tracking-[2px] text-xs font-bold text-[#D5A09B] mb-2">INNOVATION MAJEURE</div>
            <h2 className="section-title text-4xl leading-[1.05] mb-5">Trouvez votre partenaire d'étude idéal en quelques clics</h2>
            <p className="text-xl text-[#5C514E] mb-7">L'algorithme mhiCo analyse vos modules, disponibilités et intérêts pour vous connecter aux meilleurs camarades.</p>
            <Link href="/partners" className="inline-flex btn-primary text-lg px-9 py-4">
              {t.home.findPartnersCta}
            </Link>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3 text-sm">
            {[
              ["🧬", "Biochimie I", "Youssef B."],
              ["🧫", "Biologie Cellulaire", "Amina Tazi"],
              ["📊", "Statistiques", "Omar Kettani"],
              ["🧠", "Neurosciences", "Hamza Bouazza"],
            ].map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 flex gap-3 items-start border border-[#D5A09B]/20">
                <div className="text-2xl">{p[0]}</div>
                <div>
                  <div className="font-semibold">{p[1]}</div>
                  <div className="text-[#8BA272] text-xs">{p[2]} • Disponible</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <div className="uppercase text-xs tracking-[2px] text-[#D5A09B] font-semibold mb-2">{t.home.testimonials}</div>
          <h3 className="section-title text-3xl">Plus de 4 800 étudiants ont trouvé leur rythme grâce à mhiCo</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((tstm) => (
            <div key={tstm.id} className="card p-7">
              <div className="flex gap-3 items-center mb-4">
                <div className="text-3xl">{tstm.avatar}</div>
                <div>
                  <div className="font-semibold">{tstm.name}</div>
                  <div className="text-xs text-[#8BA272]">{tstm.uni}</div>
                </div>
              </div>
              <p className="text-[#5C514E] text-[15px] leading-relaxed">“{getLocalized(tstm, 'quote')}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <div className="bg-[#2C2523] py-12 text-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <p className="text-[#D5A09B] text-sm tracking-[2px] mb-2">PRÊT À RÉUSSIR ENSEMBLE ?</p>
          <h3 className="text-3xl font-semibold tracking-tight mb-5">Rejoignez la plus grande communauté étudiante du Maroc</h3>
          <Link href="/dashboard" className="inline-block mt-2 px-14 py-4 bg-white text-[#2C2523] font-semibold rounded-full hover:bg-[#D5A09B] hover:text-white transition">Créer mon compte gratuitement</Link>
        </div>
      </div>
    </div>
  );
}
