'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { t, language } = useLanguage();
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/dashboard', label: t.nav.dashboard },
    { href: '/resources', label: t.nav.resources },
    { href: '/partners', label: t.nav.partners },
    { href: '/marketplace', label: t.nav.marketplace },
    { href: '/creator', label: t.nav.creator },
    { href: '/profile', label: t.nav.profile },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-[#E1CBC8]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#D5A09B] to-[#8BA272] flex items-center justify-center">
              <span className="text-white text-xl font-bold tracking-[-1px]">m</span>
            </div>
            <div>
              <div className="font-semibold text-xl tracking-[-0.5px]">mhiCo</div>
              <div className="text-[9px] text-[#5C514E] -mt-1.5">Maroc • EdTech</div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link href="/dashboard" className="btn-primary text-sm py-2 px-6">
            {t.nav.login}
          </Link>
          <Link href="/partners" className="hidden sm:block btn-green text-sm py-2 px-5">
            {t.common.findPartner}
          </Link>
        </div>
      </div>
    </nav>
  );
}
