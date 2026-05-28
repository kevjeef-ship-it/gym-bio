/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Copy, Check, Timer, ChevronRight, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { PROMOS } from '../data';
import { Promo } from '../types';

export default function Promociones() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Custom scratcher/reveal states
  const [isRevealed, setIsRevealed] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [luckyCoupon, setLuckyCoupon] = useState<{ code: string; discount: string; description: string } | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const couponsPool = [
    { code: 'JAGUARETE20', discount: '20% OFF en Whey', description: 'Válido para tu primera compra de proteínas de la línea Gold Isolate.' },
    { code: 'CREAMIX10', discount: '₲25.000 Descuento', description: 'De regalo directo en la compra de cualquier creatina micronizada purísima.' },
    { code: 'SHAKERFREE', discount: 'Shaker de Regalo', description: 'Agrega un shaker mezclador metálico a cualquier compra superior a ₲200.000.' },
  ];

  const handleRevealCoupon = () => {
    if (isRevealed || revealing) return;
    setRevealing(true);
    
    // Simulate spin/processing
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * couponsPool.length);
      setLuckyCoupon(couponsPool[randomIndex]);
      setRevealing(false);
      setIsRevealed(true);
    }, 1500);
  };

  return (
    <div id="promo-container" className="space-y-6">
      {/* Gamified Promo Coupon Generator */}
      <div className="bg-gradient-to-br from-yellow-500/10 via-zinc-950 to-zinc-950 border-2 border-yellow-400 p-5 rounded-3xl relative overflow-hidden shadow-xl shadow-yellow-500/5">
        <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-yellow-400 fill-yellow-400 animate-pulse" size={16} />
          <span className="text-[10px] font-black tracking-widest text-yellow-400 font-mono uppercase bg-black/40 px-2 py-0.5 rounded border border-yellow-400/20">
            PROMO DIARIA SORPRESA
          </span>
        </div>

        <h3 className="text-lg font-black text-white uppercase tracking-tight leading-tight">
          ¡Cupón de la Suerte Guaraní!
        </h3>
        <p className="text-xs text-zinc-400 leading-snug mb-4">
          Tocá el reverso dorado para revelar una promoción secreta y exclusiva para canjear hoy mismo por WhatsApp.
        </p>

        {/* Coupon Interactive Arena */}
        <div className="relative min-h-[140px] flex items-center justify-center bg-zinc-900/40 rounded-2xl border border-zinc-800/80 p-4">
          <AnimatePresence mode="wait">
            {!isRevealed ? (
              <motion.button
                key="unrevealed"
                id="btn-reveal-coupon"
                onClick={handleRevealCoupon}
                disabled={revealing}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-[280px] h-[100px] border-2 border-dashed border-yellow-400 bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 hover:from-yellow-300 hover:to-amber-400 rounded-xl relative overflow-hidden group shadow-md shadow-yellow-400/20 cursor-pointer transition-all flex flex-col items-center justify-center text-center p-3"
              >
                {revealing ? (
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                    />
                    <span className="text-black text-[10px] font-black uppercase tracking-widest">Mezclando Fórmulas...</span>
                  </div>
                ) : (
                  <>
                    <Gift className="text-black animate-bounce mb-1" size={24} />
                    <span className="text-black text-xs font-black uppercase tracking-wider">RASPA / REVELAR HOY</span>
                    <span className="text-black/70 text-[9px] uppercase tracking-widest font-bold">Limitado a 1 por cliente</span>
                  </>
                )}
                {/* Visual scratch texture lines */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[size:10px_10px]" />
              </motion.button>
            ) : (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.4, type: 'spring' }}
                className="w-full text-center py-2"
              >
                <div className="inline-block bg-black/60 border border-yellow-400/30 px-3 py-1 rounded-full text-[10px] font-extrabold text-yellow-400 uppercase tracking-widest mb-2 font-mono">
                  {luckyCoupon?.discount}
                </div>
                
                <div className="text-xl font-black text-white uppercase tracking-tight mb-1">
                  CÓDIGO: {luckyCoupon?.code}
                </div>

                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed mb-4">
                  {luckyCoupon?.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                  <button
                    id="btn-copy-lucky-coupon"
                    onClick={() => luckyCoupon && copyToClipboard(luckyCoupon.code, 'lucky')}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto"
                  >
                    {copiedId === 'lucky' ? (
                      <>
                        <Check size={12} className="text-emerald-400" />
                        <span className="text-emerald-400">COPIADO</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>COPIAR CÓDIGO</span>
                      </>
                    )}
                  </button>

                  <a
                    id="link-use-lucky-coupon"
                    href={`https://wa.me/595981234567?text=¡Hola%20Guaraní%20Max!%20Utilizo%20mi%20cupón%20de%20la%20suerte%20*${luckyCoupon?.code}*%20para%20mi%2520pedido.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-black rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto"
                  >
                    <ShoppingBag size={12} />
                    <span>APLICAR POR WHATSAPP</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Static Active Promotions List */}
      <div className="space-y-3">
        <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider font-mono">
          Combos Activos & Promociones
        </h4>
        
        <div className="grid grid-cols-1 gap-3">
          {PROMOS.map((promo) => (
            <div
              key={promo.id}
              className="bg-zinc-950/80 border border-zinc-850 p-4 rounded-2xl relative transition-all duration-300 hover:border-zinc-750 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="p-1 rounded bg-zinc-900 border border-zinc-800 text-yellow-400">
                      <Gift size={12} />
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 font-mono">
                      Categoría: {promo.type}
                    </span>
                  </div>

                  {promo.expiresSoon && (
                    <div className="flex items-center text-rose-400 text-[10px] gap-1 font-bold font-mono uppercase bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/20">
                      <Timer size={10} className="animate-pulse" />
                      <span>EXPIRA PRONTO</span>
                    </div>
                  )}
                </div>

                <h5 className="text-xs font-extrabold uppercase tracking-tight text-white mb-1">
                  {promo.title}
                </h5>
                <p className="text-[11px] text-zinc-400 leading-snug">
                  {promo.description}
                </p>
              </div>

              {/* Promo Action */}
              <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between gap-1.5">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-600 block leading-none mb-0.5">Cupón del combo</span>
                  <code className="text-xs font-mono font-black text-yellow-300 bg-yellow-400/5 border border-yellow-400/10 px-1.5 py-0.5 rounded">
                    {promo.code}
                  </code>
                </div>

                <div className="flex gap-1.5">
                  <button
                    id={`btn-copy-code-${promo.id}`}
                    onClick={() => copyToClipboard(promo.code, promo.id)}
                    className="p-2 bg-zinc-90 w-10 h-10 border border-zinc-800 hover:border-zinc-750 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded-xl flex items-center justify-center transition-all"
                    title="Copiar código de cupón"
                  >
                    {copiedId === promo.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>

                  <a
                    id={`link-promo-use-${promo.id}`}
                    href={`https://wa.me/595981234567?text=¡Hola%20Guaraní%20Max!%20Me%20interesa%20la%20promoción%20*${promo.title}*%20con%20código%20*${promo.code}*.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 h-10 bg-yellow-400/5 hover:bg-yellow-400 border border-yellow-400/20 hover:border-yellow-400 text-yellow-400 hover:text-black rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-all"
                  >
                    <span>CANJEAR</span>
                    <ChevronRight size={12} className="stroke-[2.5]" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
