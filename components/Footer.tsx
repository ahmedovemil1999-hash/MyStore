'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 text-slate-600 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-3 gap-8 pb-8 border-b border-slate-200">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                T
              </span>
              <span className="text-base font-bold text-slate-900">
                TechStore
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Gündəlik iş və texnologiya ehtiyacları üçün seçilmiş məhsullar,
              aydın qiymətlər və istifadəçi rəyləri.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-slate-900">Əlaqə</h3>
            <div className="space-y-1.5 text-slate-600">
              <p>Ünvan: Bakı şəhəri, Nizami küç. 48</p>
              <p>E-poçt: info@techstore.az</p>
              <p>Telefon: +994 50 000 00 00</p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-semibold text-slate-900">İş Saatları</h3>
            <div className="space-y-1.5 text-slate-600">
              <p>Bazar ertəsi – Cümə: 09:00 – 20:00</p>
              <p>Şənbə: 10:00 – 18:00</p>
              <p>
                <Link
                  href="/contact"
                  className="text-indigo-600 hover:underline font-medium"
                >
                  Əlaqə səhifəsinə keç →
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex items-center justify-between text-xs text-slate-400">
          <span>© 2026 TechStore. Bütün hüquqlar qorunur.</span>
          <span>Bakı, Azərbaycan</span>
        </div>
      </div>
    </footer>
  );
}