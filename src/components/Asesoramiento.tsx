/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Check, ArrowRight, ArrowLeft, RefreshCw, Sparkles, User, Dumbbell, Target, CalendarDays, Award } from 'lucide-react';
import { ConsultationAnswers } from '../types';
import { STORE_INFO } from '../data';

export default function Asesoramiento() {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<ConsultationAnswers>({
    goal: '',
    experience: '',
    trainingDays: '',
    name: '',
  });

  const goals = [
    { value: 'masa', label: 'Ganar Masa Muscular ᕦ(ò_ó)ᕤ', desc: 'Aumento de masa limpia y tamaño muscular.', icon: Dumbbell },
    { value: 'definicion', label: 'Definición & Pérdida de Peso ⚡', desc: 'Bajar porcentaje de grasa reteniendo músculo.', icon: Target },
    { value: 'energia', label: 'Energía Absoluta & Fuerza 🔋', desc: 'Mayor rendimiento en entrenamientos pesados.', icon: Sparkles },
    { value: 'salud', label: 'Salud, Vitalidad & Bienestar 🌿', desc: 'Vitaminas, minerales y longevidad celular.', icon: Award },
  ];

  const experienceLevels = [
    { value: 'principiante', label: 'Principiante', desc: 'Recién empiezo o llevo menos de 6 meses.' },
    { value: 'intermedio', label: 'Intermedio', desc: 'Levo de 6 meses a 2 años con disciplina.' },
    { value: 'avanzado', label: 'Avanzado', desc: '¡Más de 2 años de entrenamiento constante!' },
  ];

  const weeklyDays = [
    { value: 'pocas', label: '1 a 2 días a la semana' },
    { value: 'moderadas', label: '3 a 4 días a la semana' },
    { value: 'intensas', label: '5 a 7 días a la semana' },
  ];

  const handleSelectGoal = (val: string) => {
    setAnswers((prev) => ({ ...prev, goal: val }));
    setStep(2);
  };

  const handleSelectExperience = (val: string) => {
    setAnswers((prev) => ({ ...prev, experience: val }));
    setStep(3);
  };

  const handleSelectDays = (val: string) => {
    setAnswers((prev) => ({ ...prev, trainingDays: val }));
    setStep(4);
  };

  const handleNext = () => {
    if (step < 5) setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleRestart = () => {
    setAnswers({ goal: '', experience: '', trainingDays: '', name: '' });
    setStep(1);
  };

  const getGoalLabel = (val: string) => goals.find((g) => g.value === val)?.label || val;
  const getExperienceLabel = (val: string) => experienceLevels.find((e) => e.value === val)?.label || val;
  const getDaysLabel = (val: string) => weeklyDays.find((d) => d.value === val)?.label || val;

  const getWhatsAppLink = () => {
    const goalText = getGoalLabel(answers.goal);
    const expText = getExperienceLabel(answers.experience);
    const daysText = getDaysLabel(answers.trainingDays);
    const nameGreeting = answers.name ? `Me llamo *${answers.name}* y qu` : 'Qu';

    const text = `¡Hola *${STORE_INFO.name}*! 🇵🇾\n\n${nameGreeting}isiera recibir un *Asesoramiento Gratuito de Suplementos* personalizado.\n\nAquí mis detalles:\n🎯 *Objetivo Físico:* ${goalText}\n💪 *Experiencia:* ${expText}\n📅 *Entreno:* ${daysText}\n\n¿Qué suplementos, dosificación y combos me recomiendan según mi enfoque? ¡Muchas gracias!`;
    
    return `https://wa.me/${STORE_INFO.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  // Quick advice output helper client-side
  const getClientRecommendation = () => {
    switch (answers.goal) {
      case 'masa':
        return {
          title: 'Combo Máxima Masa 🦍',
          items: ['Whey Protein Gold Isolate', 'Creatina Micronizada Pura'],
          text: 'Este combo aumentará drásticamente la síntesis de proteínas y la fuerza explosiva celular. ¡Envía el WhatsApp para armar tu dosis diaria!'
        };
      case 'definicion':
        return {
          title: 'Combo Definición Extrema ⚡',
          items: ['Whey Protein Gold Isolate', 'L-Carnitina 3000 Líquida'],
          text: 'La proteína mantendrá intacta tu masa mientras que la carnitina facilitará la quema de lípidos como combustible principal.'
        };
      case 'energia':
        return {
          title: 'Combo Fuerza Indomable 🌋',
          items: ['C4 Jagua-Rete Blast', 'Creatina Micronizada Pura'],
          text: 'Beta-Alanina + Creatina para romper marcas personales en el gym y retrasar la fatiga muscular.'
        };
      case 'salud':
      default:
        return {
          title: 'Pack Bienestar Atleta 🌿',
          items: ['Pack Vitaminas Guaraní Fit', 'Proteína Aislada'],
          text: 'Regulación inmunológica, energía celular óptima y aporte equilibrado de macronutrientes esenciales.'
        };
    }
  };

  const currentRecommendation = answers.goal ? getClientRecommendation() : null;

  return (
    <div id="asesoramiento-wrapper" className="bg-zinc-950/80 border-2 border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
      {/* Visual glowing border or background effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl pointer-events-none" />
      
      {/* Title */}
      <div className="mb-4">
        <span className="text-[10px] font-black tracking-widest text-yellow-400 font-mono uppercase bg-yellow-400/10 px-2.5 py-1 rounded-md border border-yellow-400/20 inline-block mb-1.5">
          100% PERSONALIZADO 🇵🇾
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
          Asesoramiento Gratuito
        </h2>
        <p className="text-xs text-zinc-400 leading-snug">
          Completá 4 preguntas rápidas y nuestro experto paraguayo te armará el combo ideal por WhatsApp.
        </p>
      </div>

      {/* Progress Line */}
      <div className="w-full bg-zinc-900 h-1.5 rounded-full mb-6 overflow-hidden flex">
        <motion.div
          animate={{ width: `${(step / 5) * 100}%` }}
          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full shadow-sm shadow-yellow-400"
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step Container (using Framer Motion for rich transitions) */}
      <div className="min-h-[220px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <h3 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Target size={14} />
                1. ¿Cuál es tu objetivo físico actual?
              </h3>
              <div className="grid grid-cols-1 gap-2 pt-1">
                {goals.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.value}
                      id={`opt-goal-${item.value}`}
                      onClick={() => handleSelectGoal(item.value)}
                      className={`w-full p-3 rounded-2xl text-left border-2 text-xs flex items-start gap-3 transition-all cursor-pointer ${
                        answers.goal === item.value
                          ? 'bg-yellow-400/10 border-yellow-400 text-white'
                          : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg ${answers.goal === item.value ? 'bg-yellow-400 text-black' : 'bg-zinc-800 text-yellow-400'}`}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="font-bold text-sm leading-tight">{item.label}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <h3 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Award size={14} />
                2. ¿Cuánto tiempo llevás entrenando?
              </h3>
              <div className="grid grid-cols-1 gap-2 pt-1">
                {experienceLevels.map((item) => (
                  <button
                    key={item.value}
                    id={`opt-exp-${item.value}`}
                    onClick={() => handleSelectExperience(item.value)}
                    className={`w-full p-3 rounded-2xl text-left border-2 text-xs flex items-start gap-3 transition-all cursor-pointer ${
                      answers.experience === item.value
                        ? 'bg-yellow-400/10 border-yellow-400 text-white'
                        : 'bg-zinc-900 border-zinc-850 hover:border-zinc-750 text-zinc-300 hover:text-white'
                    }`}
                  >
                    <div className="p-1 items-center justify-center flex">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${answers.experience === item.value ? 'border-yellow-400 bg-yellow-400 text-black' : 'border-zinc-750'}`}>
                        {answers.experience === item.value && <div className="w-1.5 h-1.5 rounded-full bg-black mx-auto" />}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-sm leading-tight">{item.label}</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">{item.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <h3 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <CalendarDays size={14} />
                3. ¿Cuántos días entrenás por semana?
              </h3>
              <div className="space-y-2 pt-1">
                {weeklyDays.map((item) => (
                  <button
                    key={item.value}
                    id={`opt-days-${item.value}`}
                    onClick={() => handleSelectDays(item.value)}
                    className={`w-full p-3.5 rounded-2xl text-left border-2 text-xs font-bold transition-all cursor-pointer flex justify-between items-center ${
                      answers.trainingDays === item.value
                        ? 'bg-yellow-400/10 border-yellow-400 text-white'
                        : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {answers.trainingDays === item.value && <Check size={14} className="text-yellow-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <h3 className="text-sm font-extrabold text-yellow-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                <User size={14} />
                4. ¿Cuál es tu nombre?
              </h3>
              <div className="pt-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Nombre para saludarte:</label>
                <input
                  type="text"
                  id="advisor-name-input"
                  placeholder="Ej. Kev, Jeef, María..."
                  value={answers.name}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  id="btn-confirm-step4"
                  onClick={handleNext}
                  disabled={!answers.name.trim()}
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                    answers.name.trim()
                      ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-500/10 cursor-pointer'
                      : 'bg-zinc-900 text-zinc-600 border border-zinc-950 cursor-not-allowed'
                  }`}
                >
                  <span>Ver Recomendación</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {currentRecommendation && (
                <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl relative">
                  {/* Absolute shiny details */}
                  <div className="absolute top-1 right-2 animate-bounce">
                    <Sparkles size={16} className="text-yellow-400 fill-yellow-400" />
                  </div>
                  
                  <span className="text-[9px] font-black text-yellow-400 tracking-widest uppercase font-mono block mb-1">RECOMENDACIÓN DE ENTRADA</span>
                  <h4 className="text-base font-black text-white uppercase">{currentRecommendation.title}</h4>
                  
                  <ul className="my-2.5 space-y-1">
                    {currentRecommendation.items.map((item, id) => (
                      <li key={id} className="text-xs text-zinc-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                        <span className="font-semibold">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[11px] leading-snug text-zinc-500 italic mt-2 border-t border-zinc-800 pt-2">
                    "{currentRecommendation.text}"
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <a
                  id="btn-send-whatsapp-consultation"
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-black font-black uppercase tracking-wider py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/15 text-sm transition-all text-center cursor-pointer font-sans"
                >
                  <MessageCircle size={18} className="fill-black" />
                  <span>Consultar por WhatsApp</span>
                </a>

                <button
                  id="btn-restart-consultation"
                  onClick={handleRestart}
                  className="w-full py-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-zinc-900 transition-all cursor-pointer"
                >
                  <RefreshCw size={12} />
                  <span>Empezar de nuevo</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Control Buttons (only visible steps 1-4) */}
        {step < 5 && (
          <div className="flex items-center justify-between border-t border-zinc-900 pt-4 mt-6">
            <button
              id="btn-prev-step"
              onClick={handleBack}
              disabled={step === 1}
              className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                step === 1 ? 'text-zinc-700 cursor-not-allowed' : 'text-zinc-400 hover:text-white cursor-pointer'
              }`}
            >
              <ArrowLeft size={14} />
              <span>Atrás</span>
            </button>

            {step < 4 && (
              <span className="text-xs font-mono font-bold text-zinc-600">
                Paso {step} de 4
              </span>
            )}

            {/* Next buttons only if they have prefilled option */}
            {step < 4 && (
              <button
                id="btn-next-step"
                onClick={handleNext}
                disabled={
                  (step === 1 && !answers.goal) ||
                  (step === 2 && !answers.experience) ||
                  (step === 3 && !answers.trainingDays)
                }
                className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                  ((step === 1 && !answers.goal) ||
                    (step === 2 && !answers.experience) ||
                    (step === 3 && !answers.trainingDays))
                    ? 'text-zinc-700 cursor-not-allowed'
                    : 'text-yellow-400 hover:text-yellow-300 font-extrabold cursor-pointer'
                }`}
              >
                <span>Siguiente</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
