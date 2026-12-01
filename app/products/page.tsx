'use client';

import React from 'react';
import Link from 'next/link';
import { useProducts } from '@/context/ProductContext';

export default function ProductsPage() {
  const { products } = useProducts();

  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-8">
        <div className="flex items-end justify-between border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Məhsullar
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Mövcud məhsulların siyahısı
            </p>
          </div>
          <span className="text-sm text-slate-500">
            Cəmi: <strong className="text-slate-900">{products.length}</strong>{' '}
            məhsul
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 overflow-hidden flex flex-col justify-between transition-colors shadow-xs"
            >
              <div>
                <div className="h-44 w-full bg-slate-100 border-b border-slate-200 flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">Şəkil yoxdur</span>
                  )}
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-xs font-medium text-indigo-600">
                    #{product.id}
                  </span>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {product.title}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="px-5 py-4 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between">
                <span className="text-base font-bold text-indigo-600">
                  {product.price} AZN
                </span>
                <Link
                  href={`/products/${product.id}`}
                  className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                >
                  Detallar →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}