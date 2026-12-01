import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ProductProvider } from '@/context/ProductContext';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TechStore — Rəqəmsal Məhsul Kataloqu',
  description: 'Müasir texnologiya məhsulları, qiymətlər və rəylər',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col bg-slate-50 text-slate-900`}
      >
        <ProductProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ProductProvider>
      </body>
    </html>
  );
}