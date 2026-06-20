'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { creatorStats, products } from '@/lib/mock-data';
import { showToast } from '@/components/Toast';

export default function CreatorPage() {
  const { t, language } = useLanguage();
  const [showUpload, setShowUpload] = useState(false);
  const [newProduct, setNewProduct] = useState({ title: '', price: 25, description: '' });
  const [myProducts, setMyProducts] = useState(products.slice(0, 3));

  const getLocalized = (item: any, key: string) => {
    const suffix = language === 'fr' ? 'Fr' : language === 'ar' ? 'Ar' : 'En';
    return item[`${key}${suffix}`] || item[key];
  };

  const handlePublish = () => {
    if (!newProduct.title) return;
    const np = {
      id: Date.now(),
      titleFr: newProduct.title,
      titleAr: newProduct.title,
      titleEn: newProduct.title,
      descriptionFr: newProduct.description || 'Description à venir',
      descriptionAr: newProduct.description || 'الوصف قادم',
      descriptionEn: newProduct.description || 'Description coming soon',
      priceMad: newProduct.price,
      type: 'summary-pack',
      moduleId: 2,
      salesCount: 0,
      rating: 5.0,
    };
    setMyProducts([np as any, ...myProducts]);
    setShowUpload(false);
    setNewProduct({ title: '', price: 25, description: '' });
    showToast('Produit publié avec succès !');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-9">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="uppercase tracking-[2px] font-semibold text-xs text-[#8BA272]">ESPACE CRÉATEUR</div>
          <h1 className="section-title text-4xl">{t.creator.title}</h1>
          <p className="text-[#5C514E] mt-1">{t.creator.subtitle}</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="btn-primary px-8">+ {t.creator.uploadContent}</button>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-4 mb-9">
        {[
          { label: t.creator.revenue, val: `${creatorStats.totalRevenue} MAD`, icon: "💰" },
          { label: t.creator.totalSales, val: creatorStats.totalSales, icon: "📈" },
          { label: t.creator.downloads, val: creatorStats.totalDownloads.toLocaleString(), icon: "⬇️" },
          { label: "Moyenne note", val: "4.8", icon: "⭐" },
        ].map((s, idx) => (
          <div key={idx} className="card p-6">
            <div className="text-3xl mb-3">{s.icon}</div>
            <div className="text-3xl font-semibold tracking-tighter">{s.val}</div>
            <div className="text-sm text-[#5C514E]">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* MY PRODUCTS */}
        <div className="lg:col-span-3 card p-7">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-xl">{t.creator.manageProducts}</h3>
            <span className="text-xs px-4 py-1 bg-[#E1CBC8] rounded-full">{myProducts.length} produits</span>
          </div>
          <div className="space-y-3">
            {myProducts.map((prod, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-2xl border border-[#E1CBC8] px-5 py-4 bg-white">
                <div>
                  <div className="font-semibold">{getLocalized(prod, 'title')}</div>
                  <div className="text-sm text-[#8BA272]">{prod.priceMad} MAD • {prod.salesCount} ventes</div>
                </div>
                <button onClick={() => showToast('Statistiques détaillées affichées (prototype)')} className="text-sm btn-green px-5 py-1.5">Analyser</button>
              </div>
            ))}
          </div>
        </div>

        {/* ANALYTICS */}
        <div className="lg:col-span-2 card p-7">
          <h3 className="font-semibold text-xl mb-5">{t.creator.analytics}</h3>
          <div className="text-sm mb-3 font-medium">{t.creator.recentSales}</div>
          <div className="space-y-[13px]">
            {creatorStats.recentSales.map((sale, idx) => (
              <div key={idx} className="flex justify-between items-center bg-[#F8F4F3] px-4 py-[13px] rounded-2xl text-sm">
                <div>
                  <div>{sale.product}</div>
                  <div className="text-[#8BA272] text-xs">{sale.buyer} • {sale.date}</div>
                </div>
                <div className="font-bold text-[#8BA272]">+{sale.amount} MAD</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl h-2 bg-[#E1CBC8] overflow-hidden"><div className="bg-[#D5A09B] h-2 w-[78%]" /></div>
          <div className="text-xs text-center text-[#5C514E] mt-2">Revenus en hausse de 32% ce mois</div>
        </div>
      </div>

      {/* UPLOAD MODAL */}
      {showUpload && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-5" onClick={() => setShowUpload(false)}>
          <div className="modal bg-white rounded-3xl p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold text-2xl mb-4">{t.creator.uploadForm}</h3>
            <input
              className="w-full mb-3 border border-[#E1CBC8] rounded-2xl px-5 py-3.5"
              placeholder={t.creator.productTitle}
              value={newProduct.title}
              onChange={e => setNewProduct({ ...newProduct, title: e.target.value })}
            />
            <input
              type="number"
              className="w-full mb-3 border border-[#E1CBC8] rounded-2xl px-5 py-3.5"
              value={newProduct.price}
              onChange={e => setNewProduct({ ...newProduct, price: parseInt(e.target.value) || 25 })}
            />
            <textarea
              className="w-full h-24 mb-4 border border-[#E1CBC8] rounded-3xl px-5 py-4 resize-y"
              placeholder={t.creator.description}
              value={newProduct.description}
              onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
            />
            <div className="flex gap-3">
              <button className="flex-1 py-3 rounded-2xl border" onClick={() => setShowUpload(false)}>{t.common.cancel}</button>
              <button className="flex-1 py-3 rounded-2xl btn-primary" onClick={handlePublish}>{t.creator.publish}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
