'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function NavbarInner() {
  const pathname = usePathname();

  return (
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
      <Link href="/" className="flex items-center gap-2.5 shrink-0">
        <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
          T
        </span>
        <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
          TechStore
        </span>
      </Link>

      <nav className="flex items-center gap-6 shrink-0">
        {navLinks.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-slate-200">
      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <span className="text-lg font-bold text-slate-900">TechStore</span>
          </div>
        }
      >
        <NavbarInner />
      </Suspense>
    </header>
  );
}