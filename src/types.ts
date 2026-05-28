/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number; // In Paraguayan Guaraníes (₲)
  originalPrice?: number;
  description: string;
  category: 'musculo' | 'rendimiento' | 'perdida-peso' | 'salud';
  image: string;
  rating: number;
  tags: string[];
  features: string[];
  popOutOffset: string; // Tailwind class or custom factor for making the product jump out of limits
  flavorOptions: string[];
}

export interface Promo {
  id: string;
  title: string;
  discount: string;
  code: string;
  description: string;
  expiresSoon: boolean;
  type: 'descuento' | 'regalo' | 'envio-gratis';
}

export type Category = 'todos' | 'musculo' | 'rendimiento' | 'perdida-peso' | 'salud';

export interface ConsultationAnswers {
  goal: string;
  experience: string;
  trainingDays: string;
  name: string;
}
