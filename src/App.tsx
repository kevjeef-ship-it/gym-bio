/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, MessageCircle, MapPin, Instagram, Phone, Truck, 
  Clock, Sparkles, Send, Trash2, ShieldCheck, HelpCircle, 
  ChevronRight, X, Minus, Plus, Calendar, Star, Info, Dumbbell,
  ArrowLeft, Gift
} from 'lucide-react';
import { Product, Promo, Category } from './types';
import { PRODUCTS, STORE_INFO, FAQS } from './data';
import ProductCard from './components/ProductCard';
import Asesoramiento from './components/Asesoramiento';
import Promociones from './components/Promociones';

interface CartItem {
  product: Product;
  flavor: string;
  quantity: number;
}

export default function App() {
  const [currentView, setCurrentView] = useState<'menu' | 'catalogo' | 'asesoria' | 'promos' | 'info'>('menu');
  const [selectedCategory, setSelectedCategory] = useState<Category>('todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [whatsappPulsing, setWhatsappPulsing] = useState(true);

  // Filtered products list
  const filteredProducts = selectedCategory === 'todos' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  // Cart operations
  const handleAddToCart = (product: Product, flavor: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.product.id === product.id && item.flavor === flavor
      );
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id && item.flavor === flavor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, flavor, quantity: 1 }];
    });
    // Visual feedback action
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, flavor: string, amount: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.flavor === flavor) {
            const nextQty = item.quantity + amount;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string, flavor: string) => {
    setCart((prevCart) => prevCart.filter(item => !(item.product.id === productId && item.flavor === flavor)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-PY', {
      style: 'currency',
      currency: 'PYG',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value).replace('PYG', '₲');
  };

  // Generate WhatsApp link for complete cart checkout
  const getCartWhatsAppLink = () => {
    if (cart.length === 0) return '';
    
    let text = `¡Hola *${STORE_INFO.name}*! 🖐️🇵🇾 Me gustaría realizar el siguiente pedido desde su enlace biográfico:\n\n`;
    
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.product.name}*\n`;
      text += `   Sabor: ${item.flavor}\n`;
      text += `   Cantidad: ${item.quantity} x ${formatCurrency(item.product.price)}\n`;
      text += `   Subtotal: ${formatCurrency(item.product.price * item.quantity)}\n\n`;
    });
    
    text += `💰 *TOTAL A PAGAR:* ${formatCurrency(cartTotal)}\n`;
    text += `---------------------------------\n`;
    text += `📲 *Método de Envío/Entrega:* Por favor, coordinar por chat.\n`;
    text += `📍 Envíos rápidos a toda la República de Paraguay 🇵🇾\n`;
    
    return `https://wa.me/${STORE_INFO.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  // Turn off WhatsApp pulsing after interactions
  useEffect(() => {
    const timer = setTimeout(() => {
      setWhatsappPulsing(false);
    }, 15000); // 15 seconds pulse
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="app-viewport-container" className="min-h-screen bg-zinc-950 flex flex-col justify-start items-center py-4 sm:py-8 px-2 select-none relative overflow-x-hidden font-sans animate-fade-in">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-radial from-yellow-400/10 via-zinc-950 to-transparent pointer-events-none -z-10 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-yellow-500/5 pointer-events-none -z-10 blur-3xl rounded-full" />
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-emerald-500/5 pointer-events-none -z-10 blur-3xl rounded-full" />

      {/* Screen container chassis - designed to mimic a beautiful high-fidelity mobile device container on desktop with premium border details */}
      <div 
        id="phone-frame"
        className="w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-[44px] shadow-2xl relative overflow-hidden flex flex-col min-h-[92vh] sm:min-h-[850px] pb-24"
      >
        {/* Mobile top status bar simulator */}
        <div className="bg-zinc-950/90 border-b border-zinc-900 px-6 py-2.5 flex justify-between items-center text-[10px] font-mono text-zinc-500 relative z-30 select-none">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="text-emerald-400 animate-pulse">●</span>
            <span className="text-zinc-400">TIGO PY / PERSONAL</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-zinc-900 border border-zinc-800 px-1 py-0.25 rounded text-[9px] text-yellow-400 font-bold uppercase tracking-wider">
              MBA'ÉICHAPA 🇵🇾
            </span>
            <span className="font-semibold text-zinc-400">LTE</span>
          </div>
        </div>

        {/* Outer Header: Elegant logo and titles */}
        <header id="store-profile-header" className="px-5 pt-8 pb-4 text-center border-b border-zinc-900/60 relative z-20">
          
          {/* Stunning Brand Avatar Logo with pulsing golden energy */}
          <div className="relative w-22 h-22 mx-auto mb-3 group cursor-pointer">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
              className="absolute -inset-1.5 bg-gradient-to-tr from-yellow-400 via-rose-500 to-yellow-300 rounded-full blur-sm opacity-55 animate-pulse"
            />
            <div className="absolute -inset-1 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-full" />
            <div className="w-full h-full rounded-full overflow-hidden bg-black relative border-2 border-black z-10">
              <img
                src="/src/assets/images/store_logo_1780002547497.png"
                alt="Guaraní Max Logo"
                className="w-full h-full object-cover scale-[1.05]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Country Badge */}
            <span className="absolute bottom-0 right-1 bg-zinc-900 border-2 border-zinc-850 text-[10px] px-1.5 py-0.5 rounded-full z-20 flex items-center gap-0.5 font-black uppercase text-white shadow-md">
              <span>🇵🇾</span>
            </span>
          </div>

          {/* Glaring Yellow Title */}
          <h1 className="text-3xl font-black tracking-tighter uppercase font-display select-none">
            <span className="text-white">GUARANÍ</span>{' '}
            <span className="text-yellow-400 text-shadow-glow">MAX</span>
          </h1>

          <p className="text-[11px] font-mono font-bold tracking-widest text-zinc-500 uppercase mt-0.5">
            Suplementos Premium de Alto Impacto
          </p>

          <p className="text-xs text-zinc-400 mt-2 max-w-xs mx-auto leading-relaxed font-sans">
            🔥 Distribuidor de proteínas, creatinas y pre-entrenamientos con asesoría técnica 1:1. ENVIAMOS A TODO EL PAÍS.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-2 mt-3.5 bg-zinc-900/60 rounded-2xl p-2 md:p-2.5 border border-zinc-900/80">
            <div className="text-center">
              <div className="text-xs font-black text-yellow-400 font-mono">10K+</div>
              <div className="text-[9px] text-zinc-500 uppercase font-black tracking-wider">Atletas PY</div>
            </div>
            <div className="text-center border-x border-zinc-800/80">
              <div className="text-xs font-black text-yellow-400 font-mono">24/48hs</div>
              <div className="text-[9px] text-zinc-500 uppercase font-black tracking-wider">Envíos</div>
            </div>
            <div className="text-center">
              <div className="text-xs font-black text-yellow-400 font-mono">100%</div>
              <div className="text-[9px] text-zinc-500 uppercase font-black tracking-wider">Original</div>
            </div>
          </div>
        </header>

        {/* Dynamic Quick Buttons Section */}
        <section id="fast-action-buttons" className="px-5 py-3 relative z-20 border-b border-zinc-900/40 bg-zinc-950">
          <div className="grid grid-cols-2 gap-2">
            
            {/* Direct Instant WhatsApp Chat Button */}
            <a
              id="action-btn-whatsapp-direct"
              href={`https://wa.me/${STORE_INFO.phone.replace('+', '')}?text=¡Hola%20Guaraní%20Max!%20Vengo%20desde%20su%20enlace%20biográfico%20y%20quisiera%20más%20información.`}
              target="_blank"
              rel="noopener noreferrer"
              className={`py-2.5 px-4 rounded-2xl text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 border transition-all text-center ${
                whatsappPulsing
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                  : 'bg-zinc-900 hover:bg-zinc-850 border-zinc-850 hover:border-zinc-750 text-emerald-400'
              }`}
            >
              <MessageCircle size={13} className="fill-current stroke-[2.5]" />
              <span>WhatsApp Directo</span>
            </a>

            {/* Simulated Store Location Trigger */}
            <button
              id="action-btn-location"
              onClick={() => setShowLocationModal(true)}
              className="py-2.5 px-4 bg-zinc-950 hover:bg-zinc-900 border-2 border-zinc-850 rounded-2xl text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 text-zinc-300 transition-all cursor-pointer"
            >
              <MapPin size={13} className="text-yellow-400" />
              <span>Nuestras Tiendas</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2.5 text-[10px] text-zinc-500 mt-1.5">
            <span className="flex items-center gap-0.5">
              <Truck size={10} className="text-yellow-400" /> Envíos Seguros
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <span className="flex items-center gap-0.5">
              <ShieldCheck size={10} className="text-yellow-400" /> Garantía de Origen
            </span>
          </div>
        </section>

        {/* Dynamic Navigation Indicator - only visible in child views */}
        {currentView !== 'menu' && (
          <div id="subview-header-bar" className="bg-zinc-900/60 backdrop-blur-xs px-5 py-3 border-b border-zinc-900 sticky top-0 z-30 flex items-center">
            <button
              id="btn-return-to-menu-header"
              onClick={() => setCurrentView('menu')}
              className="text-yellow-400 font-mono font-black text-xs uppercase tracking-widest flex items-center gap-1.5 hover:text-yellow-300 transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} className="stroke-[2.5]" />
              <span>VOLVER AL MENÚ</span>
            </button>
          </div>
        )}

        {/* View Layout Switch Container */}
        <main id="app-dynamic-view" className="px-5 py-4 flex-1">
          <AnimatePresence mode="wait">
            
            {/* Landing UI: Simplified directory list of buttons */}
            {currentView === 'menu' && (
              <motion.div
                key="view-menu-landing"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-4 pt-2 select-none"
              >
                
                {/* BUTTON/BLOCK X1: CATALOG / PRODUCTOS */}
                <motion.button
                  id="landing-btn-productos"
                  onClick={() => setCurrentView('catalogo')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left bg-gradient-to-br from-zinc-900 to-zinc-950 border-2 border-zinc-800 hover:border-yellow-400/40 p-5 rounded-3xl relative overflow-hidden group shadow-xl transition-all duration-300 min-h-[110px] flex flex-col justify-center cursor-pointer"
                >
                  <div className="absolute inset-0 bg-radial from-yellow-400/5 to-transparent pointer-events-none transition-opacity opacity-0 group-hover:opacity-100 duration-500" />
                  
                  {/* Glowing line highlights on the left */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400" />

                  <div className="max-w-[70%]">
                    <span className="text-[10px] font-mono font-black text-rose-500 tracking-widest uppercase block mb-1">
                      PRODUCTOS ORIGINALES 🇺🇸
                    </span>
                    <h2 className="text-xl font-black text-yellow-400 tracking-tight uppercase group-hover:text-yellow-300 transition-colors">
                      CATÁLOGO FIT
                    </h2>
                    <p className="text-[11px] text-zinc-400 leading-snug mt-0.5">
                      Proteínas, Creatina y Pre-workouts al mejor precio.
                    </p>
                  </div>

                  {/* OVERLAPPING FLOATING SUPPLEMENT BOTTLE */}
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-28 h-28 pointer-events-none z-10 overflow-visible">
                    <motion.img
                      src="/src/assets/images/whey_protein_1780002494374.png"
                      alt="Whey Protein Floating"
                      animate={{
                        y: [-2, 4, -2],
                        rotate: [0, -3, 3, 0]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3.5,
                        ease: "easeInOut"
                      }}
                      className="w-full h-full object-contain filter drop-shadow-[0_10px_10px_rgba(234,179,8,0.2)] scale-[1.12]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.button>

                {/* BUTTON/BLOCK X2: ASESORÍA PERSONALIZADA */}
                <motion.button
                  id="landing-btn-asesoria"
                  onClick={() => setCurrentView('asesoria')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left bg-gradient-to-br from-zinc-900 to-zinc-950 border-2 border-zinc-800 hover:border-yellow-400/40 p-5 rounded-3xl relative overflow-hidden group shadow-xl transition-all duration-300 min-h-[110px] flex flex-col justify-center cursor-pointer"
                >
                  <div className="absolute inset-0 bg-radial from-yellow-400/5 to-transparent pointer-events-none transition-opacity opacity-0 group-hover:opacity-100 duration-500" />
                  
                  {/* Glowing line highlights on the left */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400" />

                  <div className="max-w-[70%]">
                    <span className="text-[10px] font-mono font-black text-emerald-500 tracking-widest uppercase block mb-1">
                      ASESORÍA GRATIS 🇵🇾
                    </span>
                    <h2 className="text-xl font-black text-yellow-400 tracking-tight uppercase group-hover:text-yellow-300 transition-colors">
                      SUGERIR COMBO
                    </h2>
                    <p className="text-[11px] text-zinc-400 leading-snug mt-0.5">
                      Respondé 4 preguntas y armamos tu plan sin costo.
                    </p>
                  </div>

                  {/* OVERLAPPING FLOATING INSTRUCTOR */}
                  <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-28 h-28 pointer-events-none z-10 overflow-visible">
                    <motion.img
                      src="/src/assets/images/instructor_smiling_1780002917009.png"
                      alt="Instructor Floating"
                      animate={{
                        y: [-2, 3, -2],
                        scale: [1, 1.03, 1]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 4,
                        ease: "easeInOut"
                      }}
                      className="w-full h-full object-contain filter drop-shadow-[0_10px_12px_rgba(234,179,8,0.15)] scale-[1.12] rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.button>

                {/* BUTTON/BLOCK X3: PROMOCIONES Y COMBOS */}
                <motion.button
                  id="landing-btn-promos"
                  onClick={() => setCurrentView('promos')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-left bg-gradient-to-br from-zinc-900 to-zinc-950 border-2 border-zinc-800 hover:border-yellow-400/40 p-5 rounded-3xl relative overflow-hidden group shadow-xl transition-all duration-300 min-h-[110px] flex flex-col justify-center cursor-pointer"
                >
                  <div className="absolute inset-0 bg-radial from-yellow-400/5 to-transparent pointer-events-none transition-opacity opacity-0 group-hover:opacity-100 duration-500" />
                  
                  {/* Glowing line highlights on the left */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400" />

                  <div className="max-w-[70%]">
                    <span className="text-[10px] font-mono font-black text-yellow-400 tracking-widest uppercase block mb-1">
                      CUPONES DIARIOS FIT ⚡
                    </span>
                    <h2 className="text-xl font-black text-yellow-400 tracking-tight uppercase group-hover:text-yellow-300 transition-colors">
                      PROMOCIONES
                    </h2>
                    <p className="text-[11px] text-zinc-400 leading-snug mt-0.5">
                      Raspa hoy tu cupón de descuento por WhatsApp.
                    </p>
                  </div>

                  {/* OVERLAPPING ROTATING JAGGED STICKER BADGE */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                    <motion.div
                      animate={{
                        rotate: [12, -12, 12],
                        scale: [1, 1.08, 1]
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: "linear"
                      }}
                      className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-amber-500 text-black font-black text-[10px] rounded-full flex flex-col items-center justify-center border-2 border-zinc-950 shadow-xl"
                    >
                      <span className="leading-none text-[8px] uppercase font-bold tracking-tight">OFERTA</span>
                      <span className="leading-none text-[15px] font-black leading-tight">-20%</span>
                      <span className="leading-none text-[7px] uppercase font-bold text-black/70">LIMITADO</span>
                    </motion.div>
                  </div>
                </motion.button>

                {/* FAQ AND FAQS QUICK TRIGGER BOX ON FOOTER OF PORTAL */}
                <div className="pt-2">
                  <button
                    id="landing-btn-delivery-info"
                    onClick={() => setCurrentView('info')}
                    className="w-full py-3 bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-900 rounded-2xl text-xs font-bold text-zinc-500 hover:text-yellow-400 tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Truck size={14} />
                    <span>¿Cómo funciona el envío & delivery? Ver FAQs</span>
                  </button>
                </div>

                <div className="text-center pt-4 opacity-50">
                  <span className="text-[10px] font-mono text-zinc-600 block">GUARANÍ MAX PORTAL • MBA'EICHAPA 🇵🇾</span>
                </div>

              </motion.div>
            )}

            {/* View 1: Catalog */}
            {currentView === 'catalogo' && (
              <motion.div
                key="view-catalogo"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Horizontal Category Switcher */}
                <div className="flex flex-wrap gap-1.5 pb-2">
                  {[
                    { id: 'todos', label: 'Todos' },
                    { id: 'musculo', label: '💪 Músculo' },
                    { id: 'rendimiento', label: '⚡ Energía' },
                    { id: 'perdida-peso', label: '🔥 Definición' },
                    { id: 'salud', label: '🌿 Salud' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      id={`cat-filter-${cat.id}`}
                      onClick={() => setSelectedCategory(cat.id as Category)}
                      className={`text-[10px] sm:text-xs px-3.5 py-1.5 font-bold uppercase rounded-lg transition-all border cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-yellow-400 text-black border-yellow-400 font-extrabold shadow-sm shadow-yellow-400/10'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Products List Rendering */}
                {filteredProducts.length > 0 ? (
                  <div className="space-y-1">
                    {filteredProducts.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        onAddToCart={handleAddToCart}
                        isInCart={cart.some(item => item.product.id === prod.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-zinc-600 flex flex-col items-center justify-center gap-2">
                    <Dumbbell size={28} className="stroke-[1.5]" />
                    <p className="text-xs font-mono">No hay suplementos en esta categoría todavía.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* View 2: Gym Consultation diagnostic */}
            {currentView === 'asesoria' && (
              <motion.div
                key="view-asesoria"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                <Asesoramiento />
              </motion.div>
            )}

            {/* View 3: Promociones exclusivas */}
            {currentView === 'promos' && (
              <motion.div
                key="view-promos"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                <Promociones />
              </motion.div>
            )}

            {/* View 4: Delivery / Info / FAQs */}
            {currentView === 'info' && (
              <motion.div
                key="view-info"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                
                {/* Delivery Information highlight banner */}
                <div className="bg-zinc-950/80 border-2 border-zinc-850 p-4 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 text-yellow-400 opacity-20">
                    <Truck size={40} />
                  </div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5 mb-1.5 font-display">
                    <Truck size={16} className="text-yellow-400" />
                    Envíos Seguros a Todo Paraguay
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Realizamos envíos diarios desde la terminal de Asunción a todo el país vía curier encomienda. ¡Tus suplementos listos en tu gimnasio habitual al siguiente día de tu compra!
                  </p>
                  
                  {/* Quick info badges */}
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-center">
                      <span className="text-[10px] text-zinc-500 font-mono block">Gran Asunción</span>
                      <span className="text-xs font-black text-yellow-300">Delivery Express</span>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-center">
                      <span className="text-[10px] text-zinc-500 font-mono block">Resto de Py</span>
                      <span className="text-xs font-black text-yellow-300">Encomiendas rápidas</span>
                    </div>
                  </div>
                </div>

                {/* FAQs Container */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-yellow-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                    <HelpCircle size={14} />
                    Preguntas Frecuentes
                  </h4>

                  <div className="space-y-2">
                    {FAQS.map((faq, index) => (
                      <div
                        key={index}
                        id={`faq-item-${index}`}
                        className="bg-zinc-900/40 border border-zinc-900 p-3.5 rounded-xl"
                      >
                        <h5 className="text-xs font-bold text-white uppercase tracking-wide leading-snug mb-1">
                          {faq.q}
                        </h5>
                        <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Brand Info */}
                <div className="text-center py-4 border-t border-zinc-900">
                  <p className="text-[10px] font-mono text-zinc-600 block">
                    GUARANÍ MAX • ASUNCIÓN - CIUDAD DEL ESTE
                  </p>
                  <p className="text-[9px] text-zinc-700 block mt-1 uppercase font-semibold">
                    Todos los derechos reservados © {new Date().getFullYear()}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Sticky Hovering Cart bar on bottom */}
        {cartItemCount > 0 && (
          <div id="sticky-cart-bar" className="absolute bottom-4 left-4 right-4 z-40">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ scale: 1.01 }}
              className="bg-yellow-400 text-black px-4 py-3.5 rounded-2xl shadow-xl flex items-center justify-between cursor-pointer border border-yellow-300"
              onClick={() => setIsCartOpen(true)}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-yellow-400 relative">
                  <ShoppingCart size={15} />
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white font-mono font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-yellow-400">
                    {cartItemCount}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider block leading-none">Mi Pedido</span>
                  <span className="text-xs font-black font-sans leading-none block mt-0.5">
                    Ver carrito de Selección ({formatCurrency(cartTotal)})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 font-black text-xs uppercase tracking-widest bg-black text-yellow-400 px-3 py-1.5 rounded-xl">
                <span>REVISAR</span>
                <ChevronRight size={14} className="stroke-[2.5]" />
              </div>
            </motion.div>
          </div>
        )}

        {/* Cart Review Bottom Drawer Modal */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              {/* Back backdrop filter */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="absolute inset-0 bg-black z-45"
              />

              {/* Slider panel drawer */}
              <motion.div
                id="cart-drawer-modal"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 22, stiffness: 200 }}
                className="absolute bottom-0 left-0 right-0 bg-zinc-950 border-t-2 border-zinc-800 rounded-t-[32px] p-5 pb-6 shadow-2xl z-50 text-white"
              >
                {/* Slider bar pill indicator */}
                <div className="w-12 h-1.5 bg-zinc-800 rounded-full mx-auto mb-4" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5">
                    <ShoppingCart className="text-yellow-400" size={18} />
                    <h3 className="text-base font-black uppercase tracking-wider font-display text-white">
                      Mi Carrito de Suplementos
                    </h3>
                  </div>
                  <button
                    id="btn-close-cart-drawer"
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Cart list content scroll space */}
                <div className="max-h-[250px] overflow-y-auto space-y-3 mb-5 pr-1 select-none">
                  {cart.length > 0 ? (
                    cart.map((item, id) => (
                      <div
                        key={id}
                        id={`cart-item-${item.product.id}-${item.flavor.replace(/\s+/g, '-').toLowerCase()}`}
                        className="bg-zinc-900 border border-zinc-850 p-3 rounded-xl flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-11 h-11 object-contain bg-black/30 rounded-lg p-0.5 border border-zinc-800"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="text-[11px] xs:text-xs font-black uppercase text-white leading-tight">
                              {item.product.name}
                            </h4>
                            <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">
                              Sabor: {item.flavor}
                            </span>
                            <span className="text-xs font-bold font-mono text-yellow-400 block mt-0.5">
                              {formatCurrency(item.product.price)} c/u
                            </span>
                          </div>
                        </div>

                        {/* Adjust and delete buttons */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-1.5 py-1 gap-2">
                            <button
                              id={`cart-minus-${item.product.id}-${item.flavor}`}
                              onClick={() => updateQuantity(item.product.id, item.flavor, -1)}
                              className="text-zinc-400 hover:text-white p-0.5 cursor-pointer"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-xs font-mono font-bold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              id={`cart-plus-${item.product.id}-${item.flavor}`}
                              onClick={() => updateQuantity(item.product.id, item.flavor, 1)}
                              className="text-zinc-400 hover:text-white p-0.5 cursor-pointer"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <button
                            id={`cart-remove-${item.product.id}-${item.flavor}`}
                            onClick={() => removeFromCart(item.product.id, item.flavor)}
                            className="p-2 bg-zinc-90 w-8 h-8 rounded-lg hover:bg-rose-500/10 text-zinc-650 hover:text-rose-400 transition-colors flex items-center justify-center cursor-pointer"
                            title="Eliminar del carrito"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-zinc-600 flex flex-col items-center justify-center gap-1">
                      <ShoppingCart size={24} className="stroke-[1.5]" />
                      <p className="text-xs">Tu carrito está completamente vacío.</p>
                    </div>
                  )}
                </div>

                {/* Subtotals & Final Actions */}
                {cart.length > 0 && (
                  <div className="border-t border-zinc-900 pt-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-mono">
                        Subtotal Neto:
                      </span>
                      <span className="text-xl font-mono font-black text-yellow-400">
                        {formatCurrency(cartTotal)}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      <button
                        id="btn-clear-cart"
                        onClick={clearCart}
                        className="col-span-1 border border-zinc-850 hover:border-zinc-700 rounded-xl flex items-center justify-center text-zinc-500 hover:text-white cursor-pointer transition-colors"
                        title="Vaciar Carrito"
                      >
                        <Trash2 size={16} />
                      </button>

                      <a
                        id="btn-complete-cart-whatsapp"
                        href={getCartWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-black font-black uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs"
                      >
                        <MessageCircle size={15} className="fill-black" />
                        <span>Hacer Pedido en WhatsApp</span>
                      </a>
                    </div>

                    <p className="text-[10px] text-zinc-500 text-center uppercase tracking-wider">
                      🇵🇾 ¡Te responderemos de inmediato para confirmar la entrega!
                    </p>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Location Popup Modal */}
        <AnimatePresence>
          {showLocationModal && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowLocationModal(false)}
                className="absolute inset-0 bg-black z-45"
              />

              <motion.div
                id="location-modal-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-5 m-auto max-h-[360px] bg-zinc-950 border border-zinc-850 rounded-[28px] p-5 shadow-2xl z-50 text-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-black uppercase tracking-wider font-display text-white flex items-center gap-1.5">
                      <MapPin className="text-yellow-400" size={16} />
                      Nuestras Sucursales
                    </h3>
                    <button
                      id="btn-close-location-modal"
                      onClick={() => setShowLocationModal(false)}
                      className="p-1 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="space-y-3.5 select-none text-xs">
                    {/* Branch 1 */}
                    <div className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl">
                      <h4 className="font-extrabold text-yellow-300 uppercase block mb-1">🔥 Sucursal Asunción (Central)</h4>
                      <p className="text-zinc-400 leading-snug">Avda. Mariscal López 1420 c/ Kubitschek</p>
                      <span className="text-[10px] text-zinc-500 block leading-snug mt-1 font-mono">Lunes a Sábado: 08:00 a 20:00 hs</span>
                    </div>

                    {/* Branch 2 */}
                    <div className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl">
                      <h4 className="font-extrabold text-yellow-300 uppercase block mb-1">⚡ Sucursal Ciudad del Este</h4>
                      <p className="text-zinc-400 leading-snug">Shopping París, Planta Baja, Local 42</p>
                      <span className="text-[10px] text-zinc-500 block leading-snug mt-1 font-mono">Lunes a Domingo: 09:00 a 19:30 hs</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-zinc-900 pt-3 flex justify-end">
                  <button
                    id="btn-dismiss-location"
                    onClick={() => setShowLocationModal(false)}
                    className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-black rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Entendido
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
