'use client';

import React, { useState } from 'react';
import { Review } from '@/types';

interface ReviewSectionProps {
  reviews: Review[];
  onAddReview: (author: string, rating: number, comment: string) => void;
}

export default function ReviewSection({
  reviews,
  onAddReview,
}: ReviewSectionProps) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      setError('Zəhmət olmasa adınızı və rəyinizi daxil edin.');
      return;
    }
    setError('');
    onAddReview(author, rating, comment);
    setAuthor('');
    setComment('');
    setRating(5);
  };

  return (
    <div className="mt-10 border-t pt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Rəylər və Xallar ({reviews.length})
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8"
      >
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Rəy yazın və xal verin
        </h3>

        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg text-sm mb-4">
            {error}
          </p>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Adınız
          </label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Məsələn: Emil Əhmədov"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Xalınız:{' '}
            <span className="font-bold text-amber-500">{rating} / 5</span>
          </label>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="text-3xl focus:outline-none transition-transform hover:scale-110"
              >
                <span
                  className={
                    star <= (hoverRating || rating)
                      ? 'text-amber-400'
                      : 'text-slate-300'
                  }
                >
                  ★
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Rəyiniz
          </label>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Məhsul haqqında fikrinizi yazın..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          Rəyi Əlavə Et
        </button>
      </form>

      {reviews.length === 0 ? (
        <p className="text-slate-500 italic">
          Hələ rəy yazılmayıb. İlk rəyi və xalı siz verin!
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-semibold text-slate-800">
                    {rev.author}
                  </span>
                  <span className="text-xs text-slate-400 ml-3">
                    {rev.createdAt}
                  </span>
                </div>
                <div className="flex items-center bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                  <span className="text-amber-500 text-sm mr-1">
                    {'★'.repeat(rev.rating)}
                    <span className="text-slate-300">
                      {'★'.repeat(5 - rev.rating)}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    ({rev.rating}/5)
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}