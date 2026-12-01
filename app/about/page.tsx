import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const highlights = [
    {
      code: '01',
      title: 'Seçilmiş Kataloq',
      description:
        'Kataloqda təsadüfi yığın deyil, gündəlik iş və gündəlik istifadə üçün praktik texnologiya məhsulları toplanıb.',
    },
    {
      code: '02',
      title: 'Aydın Texniki Detallar',
      description:
        'Hər məhsulun öz detal səhifəsi var — xüsusiyyətlər, qiymət və məlumatlar qarışıqlıq olmadan təqdim olunur.',
    },
    {
      code: '03',
      title: '1–5 Xal Rəy Sistemi',
      description:
        'İstifadəçilər məhsullara rəy yaza və 1-dən 5-ə qədər xal verərək real təəssüratlarını paylaşa bilirlər.',
    },
  ];

  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-12">
        <section className="rounded-2xl bg-white border border-slate-200 p-8 shadow-xs max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">
            Haqqımızda
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Texnologiya məhsullarını sadə və aydın şəkildə araşdırın
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            TechStore məhsul kataloqu, dinamik məhsul səhifələri və istifadəçi
            rəylərini bir yerdə birləşdirən müasir veb platformadır. Məqsəd
            artıq səs-küy olmadan məhsulları tez tapmaq, xüsusiyyətlərinə
            baxmaq və real rəylər əsasında qərar verməkdir.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-3"
            >
              <span className="text-xs font-bold text-indigo-600">
                {item.code}
              </span>
              <h2 className="text-base font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Kataloqdakı məhsullara baxmaq istəyirsən?
            </h2>
            <p className="text-sm text-slate-600">
              Bütün məhsulları aç, detallarına bax və rəy bölməsini yoxla.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Products →
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Contact
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}