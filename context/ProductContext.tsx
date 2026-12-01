'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Review } from '@/types';
import { initialProducts } from '@/data/products';

interface ProductContextType {
  products: Product[];
  addReview: (
    productId: string,
    author: string,
    rating: number,
    comment: string
  ) => void;
  getProductById: (id: string) => Product | undefined;
  resetProducts: () => void;
}

const STORAGE_KEY = 'nextjs_store_products';

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        } else {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
          setProducts(initialProducts);
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
      }
    } catch (error) {
      console.error('LocalStorage oxuma xətası:', error);
      setProducts(initialProducts);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      } catch (error) {
        console.error('LocalStorage yazma xətası:', error);
      }
    }
  }, [products, isLoaded]);

  const addReview = (
    productId: string,
    author: string,
    rating: number,
    comment: string
  ) => {
    const newReview: Review = {
      id: Date.now().toString(),
      author: author.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };

    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        String(product.id).trim() === String(productId).trim()
          ? { ...product, reviews: [newReview, ...(product.reviews ?? [])] }
          : product
      )
    );
  };

  const getProductById = (id: string) => {
    return products.find(
      (p) => String(p.id).trim() === String(id).trim()
    );
  };

  const resetProducts = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts(initialProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
  };

  return (
    <ProductContext.Provider
      value={{ products, addReview, getProductById, resetProducts }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error(
      'useProducts mütləq ProductProvider daxilində istifadə edilməlidir'
    );
  }
  return context;
};