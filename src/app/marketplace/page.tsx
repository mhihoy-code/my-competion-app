'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { products, modules } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

export default function MarketplacePage() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'premium' | 'bundles' | 'summaries' | 'exams'>('all');
  const [purchased, setPurchased] = useState<number[]>([]);
  const [showCheckout, setShowCheckout] = useState<any>(null);

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key];
  };

  const filteredProducts = products.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'premium') return p.type === 'premium';
    if (filter === 'bundles') return p.type === 'bundle';
    if (filter === 'summaries') return p.type === 'summary-pack';
    if (filter === 'exams') return p.type === 'exam-pack';
    return true;
  });

  const buyProduct = (product: any) => {
    setShowCheckout(product);
  };

  const confirmPurchase = () => {
    if (!showCheckout) return;
    setPurchased([...purchased, showCheckout.id]);
    setShowCheckout(null);
    showToast(`${t.marketplace.thankYou} — ${getLocalized(showCheckout, 'title')}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-9">
      <div className="max-w-2xl">
        <div className="uppercase tracking-[2px] text-xs font-semibold text-[#D5A09B]">MARCHÉ ÉDUCATIF</div>
        <h1 className="section-title text-[42px] mt-1 mb-2">{t.marketplace.title}</h1>
        <p className="text-lg text-[#5C514E]">{t.marketplace.subtitle}</p>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap gap-2 mt-8 mb-6">
        {[
          { key: 'all', label: t.marketplace.allProducts },
          { key: 'premium', label: t.marketplace.premium },
          { key: 'bundles', label: t.marketplace.bundles },
          { key: 'summaries', label: t.marketplace.summaries },
          { key: 'exams', label: t.marketplace.exams },
        ].map(tab => (
          <button 
            key={tab.key} 
            onClick={() => setFilter(tab.key as any)} 
            className={`px-6 py-2 text-sm rounded-full transition font-medium ${filter === tab.key ? 'bg-[#D5A09B] text-white' : 'bg-white border border-[#E1CBC8] hover:bg-[#F8F4F3]'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const isPurchased = purchased.includes(product.id);
          const mod = product.moduleId ? modules.find(m => m.id === product.moduleId) : null;
          return (
            <div key={product.id} className="product-card card p-7 flex flex-col">
              <div className="flex justify-between mb-4">
                <span className="badge bg-[#8BA272] text-white">{product.type}</span>
                <div className="price-tag text-sm font-semibold">{product.priceMad} {t.common.mad}</div>
              </div>

              <h3 className="text-xl font-semibold leading-tight mb-2">{getLocalized(product, 'title')}</h3>
              <p className="text-sm text-[#5C514E] flex-1">{getLocalized(product, 'description')}</p>

              <div className="flex items-center gap-2 mt-5 text-xs text-[#8BA272]">
                ★ {product.rating} &nbsp;•&nbsp; {product.salesCount} achats
                {mod && <span>&nbsp;•&nbsp;{mod.nameFr}</span>}
              </div>

              <button
                disabled={isPurchased}
                onClick={() => buyProduct(product)}
                className={`mt-5 w-full py-[13px] rounded-2xl font-semibold transition ${isPurchased ? 'bg-[#A6B29D] cursor-default text-white' : 'btn-primary'}`}
              >
                {isPurchased ? t.marketplace.purchased : t.marketplace.purchase}
              </button>
            </div>
          );
        })}
      </div>

      {/* TRUST BAR */}
      <div className="mt-14 rounded-3xl px-8 py-4 text-sm flex flex-wrap items-center justify-center gap-x-10 gap-y-1 bg-white/70 text-center text-[#5C514E]">
        <div>🔒 Paiement sécurisé</div>
        <div>✅ Garantie 7 jours</div>
        <div>📦 Accès instantané</div>
        <div>💬 Support étudiant 7j/7</div>
      </div>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-6" onClick={() => setShowCheckout(null)}>
          <div onClick={e => e.stopPropagation()} className="modal bg-white rounded-3xl max-w-md w-full p-8">
            <div className="uppercase text-[#D5A09B] text-xs tracking-[2px] mb-1">PAIEMENT</div>
            <h3 className="text-2xl font-semibold tracking-tight">{getLocalized(showCheckout, 'title')}</h3>
            <div className="mt-1 mb-6 text-4xl font-semibold text-[#8BA272]">{showCheckout.priceMad} MAD</div>

            <div className="text-sm text-[#5C514E] mb-6">Ce produit sera ajouté immédiatement à votre bibliothèque. Paiement par carte bancaire ou portefeuille étudiant.</div>

            <div className="flex gap-3">
              <button onClick={() => setShowCheckout(null)} className="flex-1 py-3 rounded-2xl border font-medium">{t.common.cancel}</button>
              <button onClick={confirmPurchase} className="flex-1 py-3 rounded-2xl btn-primary">{t.marketplace.checkout}</button>
            </div>
            <div className="text-center text-[10px] text-[#8BA272] mt-4">Paiement sécurisé • Aucun frais caché</div>
          </div>
        </div>
      )}
    </div>
  );
}
