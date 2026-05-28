/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Promo } from './types';

export const STORE_INFO = {
  name: 'Guaraní Max',
  tagline: 'Suplementos Premium en Paraguay',
  address: 'Avda. Mariscal López 1420, Asunción, Paraguay',
  phone: '+595981234567', // Standard format or customizable
  instagram: 'guaranimax_py',
  deliveryText: 'Envíos rápidos a todo el país vía encomienda o delivery 🇵🇾',
};

export const PRODUCTS: Product[] = [
  {
    id: 'whey-protein',
    name: 'Whey Protein Gold Isolate',
    price: 320000,
    originalPrice: 380000,
    description: 'Proteína aislada de máxima absorción para ganar masa muscular limpia y acelerar tu recuperación.',
    category: 'musculo',
    image: '/src/assets/images/whey_protein_1780002494374.png',
    rating: 4.9,
    tags: ['MÁS VENDIDO', 'MÁXIMA PUREZA'],
    features: ['25g Proteína por scoop', '5.5g BCAA nativos', 'Bajo en carbohidratos'],
    popOutOffset: '-top-16 right-2 sm:right-4 w-28 sm:w-32', // positions for breaking the container upper limits
    flavorOptions: ['Chocolate Suizo', 'Vainilla Real', 'Frutilla Silvestre'],
  },
  {
    id: 'creatina',
    name: 'Creatina Micronizada Pura',
    price: 190000,
    originalPrice: 240000,
    description: 'Aumenta tu fuerza, potencia e hidratación muscular para entrenamientos de máxima intensidad.',
    category: 'musculo',
    image: '/src/assets/images/creatine_1780002509135.png',
    rating: 4.8,
    tags: ['SÚPER FUERZA', 'CREAPURE'],
    features: ['100% Monohidrato puro', 'Nutrición celular directa', 'Sin sabores añadidos'],
    popOutOffset: '-top-14 right-1 sm:right-3 w-26 sm:w-30',
    flavorOptions: ['Sabor Natural'],
  },
  {
    id: 'pre-workout',
    name: 'C4 Jagua-Rete Blast Pre-workout',
    price: 215000,
    description: 'Energía explosiva, enfoque mental afilado y bombeo muscular extremo para demoler tu rutina.',
    category: 'rendimiento',
    image: '/src/assets/images/pre_workout_1780002524245.png',
    rating: 4.9,
    tags: ['ENERGÍA EXTREMA', 'FOCO NEOFITO'],
    features: ['320mg Cafeína anhidra', '3.2g Beta-Alanina para el pump', 'L-Arginina precursora'],
    popOutOffset: '-top-16 right-2 sm:right-4 w-28 sm:w-32',
    flavorOptions: ['Manzana Verde Eléctrica', 'Azul Trueno', 'Pomelo Guaraní'],
  },
  {
    id: 'l-carnitina',
    name: 'L-Carnitina 3000 Líquida',
    price: 165000,
    originalPrice: 195000,
    description: 'Transforma la grasa acumulada en energía activa. Favorece la resistencia y el rendimiento aeróbico.',
    category: 'perdida-peso',
    image: 'https://picsum.photos/seed/burn/400/400', // high quality backup standard
    rating: 4.7,
    tags: ['QUEMADOR', '100% ESTIMULANTE'],
    features: ['3000mg L-Carnitina', 'Sabor cítrico delicioso', 'Metabolizador de lípidos'],
    popOutOffset: '-top-12 right-2 w-24',
    flavorOptions: ['Naranja Splash', 'Limón Punche'],
  },
  {
    id: 'multivitaminas',
    name: 'Pack Vitaminas Guaraní Fit',
    price: 130000,
    description: 'Complejo multivitamínico de alta potencia adaptado para atletas de alto rendimiento.',
    category: 'salud',
    image: 'https://picsum.photos/seed/vitamins/400/400',
    rating: 4.9,
    tags: ['SALUD & VITALIDAD'],
    features: ['Complejo B completo', 'Antioxidantes Vitamina C & E', 'Zinc y Magnesio quelado'],
    popOutOffset: '-top-12 right-3 w-24',
    flavorOptions: ['Sin sabor (Cápsulas)'],
  }
];

export const PROMOS: Promo[] = [
  {
    id: 'promo-1',
    title: 'Super Combos de Invierno/Primavera',
    discount: '15% OFF',
    code: 'PROMO15',
    description: 'Comprando Whey Protein + Creatina, llevás un Shaker Premium gratis y un 15% de descuento en el total.',
    expiresSoon: true,
    type: 'descuento'
  },
  {
    id: 'promo-2',
    title: 'Asesoramiento Totalmente Gratuito',
    discount: '₲0',
    code: 'ASESORAMIENTO_FREE',
    description: 'Nuestros profes te arman el combo perfecto según tu presupuesto y objetivos actuales.',
    expiresSoon: false,
    type: 'regalo'
  },
  {
    id: 'promo-3',
    title: 'Delivery Gratis en Asunción',
    discount: 'ENVÍO GRATIS',
    code: 'DELIVERYASI',
    description: 'Para compras superiores a ₲300.000 enviamos gratis a cualquier punto de Asunción y Gran Asunción.',
    expiresSoon: false,
    type: 'envio-gratis'
  }
];

export const FAQS = [
  {
    q: '¿Cómo hago mi pedido?',
    a: 'Seleccioná tus productos en el catálogo interactivo más abajo, tocá el botón de "Hacer Pedido por WhatsApp", y se generará automáticamente tu carrito para que hables con un asesor instantáneamente.'
  },
  {
    q: '¿Cuáles son las formas de pago?',
    a: 'Aceptamos transferencias bancarias (Itaú, GNB, Continental), giros (Tigo, Personal, Claro) y efectivo contra entrega.'
  },
  {
    q: '¿Realizan envíos al interior?',
    a: 'Sí, enviamos a todo el territorio paraguayo por Asunción Express, Transportadora Alborada, contra-entrega o retiro en terminales. ¡Llega en 24 a 48 hs!'
  }
];
