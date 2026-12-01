import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
        <section className="rounded-2xl bg-white border border-slate-200 p-10 shadow-xs space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">
            Yeni Kataloq 2026
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 max-w-2xl">
            Lazım olan texnologiya məhsullarını rahat tap və seç
          </h1>

          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Kataloqdakı məhsulları nəzərdən keçir, qiymət və təsvirlərinə
            bax, həmçinin digər istifadəçilərin rəylərini oxu.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Məhsullara Bax
            </Link>
            <Link
              href="/about"
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Haqqımızda
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              Geniş Seçim
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Müxtəlif kateqoriyalarda faydalı məhsulların toplanmış kataloqu.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              Detallı Baxış
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hər məhsulun öz səhifəsində tam məlumat və qiymət göstərilir.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-2">
            <h2 className="text-base font-semibold text-slate-900">
              İstifadəçi Rəyləri
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Məhsullara 1–5 arası xal ver və öz rəyini əlavə et.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}