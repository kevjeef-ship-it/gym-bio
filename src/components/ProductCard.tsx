/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, MessageCircle, Star, ThumbsUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { STORE_INFO } from '../data';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart: (product: Product, flavor: string) => void;
  isInCart: boolean;
}

export default function ProductCard({ product, onAddToCart, isInCart }: ProductCardProps) {
  const [selectedFlavor, setSelectedFlavor] = useState<string>(product.flavorOptions[0] || 'Sabor Natural');
  const [isHovered, setIsHovered] = useState(false);

  const formattedPrice = new Intl.NumberFormat('es-PY', {
    style: 'currency',
    currency: 'PYG',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(product.price).replace('PYG', '₲');

  const formattedOriginalPrice = product.originalPrice
    ? new Intl.NumberFormat('es-PY', {
        style: 'currency',
        currency: 'PYG',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(product.originalPrice).replace('PYG', '₲')
    : null;

  // Custom WhatsApp message for this product
  const getWhatsAppLink = () => {
    const text = `¡Hola ${STORE_INFO.name}! Me interesa el suplemento *${product.name}* (Sabor: ${selectedFlavor}) de ₲${product.price.toLocaleString('es-PY')}. ¿Tienen stock disponible para entrega?`;
    return `https://wa.me/${STORE_INFO.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      className="relative flex flex-col justify-between bg-zinc-900/95 border-2 border-zinc-800 rounded-3xl p-5 pt-8 sm:p-6 sm:pt-10 hover:border-yellow-400/50 transition-all duration-300 shadow-xl mt-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
    >
      {/* Background radial glow when hovered */}
      <div className={`absolute inset-0 bg-radial from-yellow-400/5 to-transparent rounded-3xl pointer-events-none transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

      {/* Pop-Out Product Image */}
      <div className="absolute right-0 top-0 pointer-events-none w-32 h-32 sm:w-36 sm:h-36 z-20">
        <motion.div
          animate={{
            y: isHovered ? -25 : [0, -6, 0],
            scale: isHovered ? 1.15 : 1,
            rotate: isHovered ? -5 : [0, 1, -1, 0]
          }}
          transition={{
            y: isHovered 
              ? { type: 'spring', stiffness: 120, damping: 10 } 
              : { repeat: Infinity, duration: 4, ease: "easeInOut" },
            scale: { type: 'spring', stiffness: 120, damping: 10 },
            rotate: isHovered
              ? { type: 'spring', stiffness: 120 }
              : { repeat: Infinity, duration: 6, ease: "easeInOut" }
          }}
          className="absolute right-2 -top-12 xs:-top-16 sm:-top-20 w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 drop-shadow-[0_15px_15px_rgba(234,179,8,0.25)] flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            className="object-contain max-h-full max-w-full select-none transform hover:brightness-110 transition-all filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Card Content split into logical layers */}
      <div className="flex-1 w-full relative z-10 pr-24 xs:pr-28 sm:pr-32">
        {/* Rating and Badges */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          {product.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[9px] font-black tracking-widest bg-yellow-400 text-black px-2 py-0.5 rounded-md uppercase"
            >
              {tag}
            </span>
          ))}
          <div className="flex items-center text-yellow-400 text-xs gap-0.5 ml-1 bg-black/40 backdrop-blur-xs px-1.5 py-0.5 rounded-full">
            <Star size={10} className="fill-yellow-400" />
            <span className="font-bold text-[10px] sm:text-xs text-yellow-300 font-mono">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-black text-white leading-tight uppercase tracking-tight mb-2 hover:text-yellow-400 transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-zinc-400 line-clamp-3 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Bullet Specs */}
        <ul className="space-y-1 mb-4 hidden xs:block">
          {product.features.slice(0, 2).map((feat, index) => (
            <li key={index} className="text-[10px] text-zinc-500 flex items-center gap-1">
              <CheckCircle2 size={10} className="text-yellow-400" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Controls & Ordering Area */}
      <div className="relative z-10 mt-4 pt-4 border-t border-zinc-800/60 w-full">
        {/* Flavor Selection */}
        {product.flavorOptions.length > 1 && (
          <div className="mb-3">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono font-bold block mb-1">
              Seleccionar Sabor:
            </span>
            <div className="flex flex-wrap gap-1">
              {product.flavorOptions.map((flavor) => (
                <button
                  key={flavor}
                  id={`flavor-${product.id}-${flavor.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedFlavor(flavor)}
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold transition-all duration-200 border ${
                    selectedFlavor === flavor
                      ? 'bg-yellow-400/10 border-yellow-400 text-yellow-300 shadow-sm shadow-yellow-400/20'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price Tag with Glamorous Yellow */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl sm:text-3xl font-black text-yellow-400 tracking-tight drop-shadow-[0_2px_10px_rgba(234,179,8,0.15)] font-mono">
            {formattedPrice}
          </span>
          {formattedOriginalPrice && (
            <span className="text-xs text-zinc-500 line-through font-mono">
              {formattedOriginalPrice}
            </span>
          )}
        </div>

        {/* Action Buttons: Add to Cart & Direct WhatsApp Consultation */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          {/* Add to Cart / Interest */}
          <button
            id={`btn-add-${product.id}`}
            onClick={() => onAddToCart(product, selectedFlavor)}
            className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
              isInCart
                ? 'bg-zinc-800 border-2 border-zinc-700 text-zinc-400 hover:bg-zinc-800/80'
                : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black shadow-lg shadow-yellow-500/20 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            <ShoppingCart size={14} className="stroke-[2.5]" />
            <span>{isInCart ? 'En Carrito' : 'Agregar'}</span>
          </button>

          {/* Instant WhatsApp Advisor link */}
          <a
            id={`link-wa-product-${product.id}`}
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-emerald-600/10 hover:bg-emerald-600 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MessageCircle size={14} />
            <span>Asesorar</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
