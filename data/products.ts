import { Product } from '@/types';

export const initialProducts: Product[] = [
  {
    id: '1',
    title: 'Simsiz Qulaqlıq Pro',
    price: 149,
    category: 'Elektronika',
    description:
      'Aktiv səs-küy ləğvetmə (ANC) texnologiyası və 30 saatlıq batareya ömrü ilə yüksək keyfiyyətli səs təcrübəsi.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    reviews: [
      {
        id: 'r1',
        author: 'Rəşad Əliyev',
        rating: 5,
        comment: 'Səs keyfiyyəti əladır, batareyası həqiqətən uzun müddət saxlayır.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: '2',
    title: 'Mexaniki Klaviatura RGB',
    price: 185,
    category: 'Aksesuarlar',
    description:
      'Red switch düymələr, alüminium korpus və fərdiləşdirilə bilən RGB işıqlandırma sistemi.',
    image:
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80',
    reviews: [
      {
        id: 'r2',
        author: 'Aysel Məmmədova',
        rating: 4,
        comment: 'Yazı yazmaq çox rahatdır, sadəcə gecələr biraz səsli ola bilər.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: '3',
    title: 'Ağıllı Saat Ultra',
    price: 299,
    category: 'Geyilə bilən texnologiya',
    description:
      'AMOLED ekran, nəbz və yuxu izləmə, suya davamlı korpus və GPS dəstəyi.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    reviews: [],
  },
  {
    id: '4',
    title: 'Minimalist Bel Çantası',
    price: 75,
    category: 'Gündəlik',
    description:
      '16 düymlük noutbuk bölməsi olan suya davamlı, erqonomik şəhər çantası.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    reviews: [],
  },
];