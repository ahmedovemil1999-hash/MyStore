'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? '';
  const { products, addReview } = useProducts();

  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const product = products.find(
    (item) => String(item.id).trim() === String(id).trim()
  );

  if (!product) {
    return (
      <main className="bg-slate-50 text-slate-900">
        <div className="max-w-6xl mx-auto px-6 py-16 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-8 space-y-4 shadow-xs">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">
              404
            </span>
            <h1 className="text-2xl font-bold text-slate-900">
              Məhsul tapılmadı
            </h1>
            <p className="text-sm text-slate-600">
              Axtardığınız ID-yə uyğun məhsul mövcud deyil.
            </p>
            <Link
              href="/products"
              className="inline-block px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              ← Məhsullara qayıt
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const reviews = product.reviews ?? [];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    addReview(product.id, author.trim(), rating, comment.trim());

    setAuthor('');
    setRating(5);
    setComment('');
  };

  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-10">
        <div>
          <Link
            href="/products"
            className="text-sm font-medium text-indigo-600 hover:underline transition-colors"
          >
            ← Bütün məhsullar
          </Link>
        </div>

        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-xs">
          <div className="h-80 bg-slate-100 flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-slate-200">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-sm text-slate-400">Şəkil yoxdur</span>
            )}
          </div>

          <div className="p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-indigo-600">
                  Məhsul #{product.id}
                </span>
                {product.category && (
                  <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-medium">
                    {product.category}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {product.title}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500">Qiymət</span>
              <span className="text-2xl font-bold text-indigo-600">
                {product.price} AZN
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-semibold text-slate-900">
                İstifadəçi Rəyləri ({reviews.length})
              </h2>
            </div>

            {reviews.length === 0 ? (
              <p className="text-sm text-slate-500">
                Bu məhsul üçün hələ rəy yazılmayıb.
              </p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev, index) => (
                  <div
                    key={rev.id ?? index}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">
                        {rev.author}
                      </span>
                      <span className="font-semibold text-amber-600">
                        {rev.rating} / 5 ★
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleAddReview}
            className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 h-fit shadow-xs"
          >
            <h2 className="text-base font-semibold text-slate-900">
              Rəy Yaz
            </h2>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700">
                Adın
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Adını yaz"
                className="w-full rounded-xl bg-slate-50 border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700">
                Xal (1–5)
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-xl bg-slate-50 border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none"
              >
                <option value={5}>5 — Əla</option>
                <option value={4}>4 — Yaxşı</option>
                <option value={3}>3 — Orta</option>
                <option value={2}>2 — Zəif</option>
                <option value={1}>1 — Pis</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700">
                Şərh
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Məhsul haqqında fikrin..."
                className="w-full rounded-xl bg-slate-50 border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Rəyi Əlavə Et
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="bg-slate-50 text-slate-900">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-sm text-slate-600">
              Yüklənir...
            </div>
          </div>
        </main>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}