'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-8">
        <div className="space-y-1">
          <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">
            Əlaqə
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 pt-2">
            Contact
          </h1>
          <p className="text-sm text-slate-600">
            Suallarınız və təklifləriniz üçün bizimlə əlaqə saxlayın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
            {submitted ? (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-5 space-y-3">
                <p className="text-sm font-semibold text-indigo-900">
                  Mesajınız uğurla göndərildi!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                >
                  Yeni mesaj yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    Adınız
                  </label>
                  <input
                    type="text"
                    placeholder="Adınız"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    E-poçt ünvanınız
                  </label>
                  <input
                    type="email"
                    placeholder="E-poçt ünvanınız"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-700">
                    Mesajınız
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Mesajınız"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-300 focus:border-indigo-500 px-3.5 py-2 text-sm text-slate-900 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Göndər
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-3 text-sm h-fit">
            <h2 className="font-semibold text-slate-900">Əlaqə Məlumatları</h2>
            <p className="text-slate-600">Ünvan: Bakı şəhəri, Nizami küç. 48</p>
            <p className="text-slate-600">E-poçt: info@techstore.az</p>
            <p className="text-slate-600">Telefon: +994 50 000 00 00</p>
            <p className="text-slate-500 text-xs">
              İş saatları: B.e–Cümə 09:00–20:00, Şənbə 10:00–18:00
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}