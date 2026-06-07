'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { ZODIAC_SIGNS, getCompatibilityDetails } from '../../lib/astrology/engine';
import { useTranslation } from '../../lib/i18n';
import { Heart, Sparkles, HelpCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CompatibilityCard() {
  const { currentUser, setPremiumModalOpen } = useAppStore();
  const [signA, setSignA] = useState<string>('Scorpio');
  const [signB, setSignB] = useState<string>('Cancer');
  const [matchData, setMatchData] = useState<any>(null);
  const { t, locale } = useTranslation();

  useEffect(() => {
    const details = getCompatibilityDetails(signA, signB);
    setMatchData(details);
  }, [signA, signB]);

  if (!currentUser || !matchData) return null;

  const glyphA = ZODIAC_SIGNS.find(s => s.name === signA)?.glyph || '';
  const glyphB = ZODIAC_SIGNS.find(s => s.name === signB)?.glyph || '';

  const categories = [
    { name: 'Emotional', score: matchData.emotional, color: 'bg-brand-red' },
    { name: 'Intellect', score: matchData.intellect, color: 'bg-brand-gold' },
    { name: 'Physical', score: matchData.physical, color: 'bg-red-500' },
    { name: 'Values', score: matchData.values, color: 'bg-rose-500' }
  ];

  const otherMatches = [
    { sign: 'Taurus', score: 83, element: 'Earth' },
    { sign: 'Capricorn', score: 79, element: 'Earth' },
    { sign: 'Pisces', score: 92, element: 'Water' }
  ];

  const getLocalizedDescription = () => {
    const score = matchData.overallScore;
    let range = 'low';
    if (score >= 85) range = 'high';
    else if (score >= 75) range = 'medium';
    
    return t(`compatibility.descriptions.${range}`, {
      signA: t(`zodiac.${signA}.name`),
      signB: t(`zodiac.${signB}.name`)
    });
  };

  const elementA = ZODIAC_SIGNS.find(s => s.name === signA)?.element || 'Fire';
  const elementB = ZODIAC_SIGNS.find(s => s.name === signB)?.element || 'Fire';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Left Column: Sign Selection & Match Ring (lg:col-span-5) */}
      <div className="lg:col-span-5 glass-panel rounded-3xl p-6 flex flex-col items-center justify-center text-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-6 self-start pl-1">
          {t('compatibility.selector_title')}
        </span>

        {/* Selection Dropdowns */}
        <div className="flex items-center gap-3 w-full mb-8">
          <div className="flex-1 space-y-1 text-left">
            <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider pl-1 font-sans">
              {t('compatibility.label_sign_a')}
            </label>
            <select
              value={signA}
              onChange={(e) => setSignA(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-cosmic-border rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-brand-gold/50"
            >
              {ZODIAC_SIGNS.map(s => (
                <option key={s.name} value={s.name} className="bg-zinc-950 text-zinc-200">
                  {s.glyph} {t(`zodiac.${s.name}.name`)}
                </option>
              ))}
            </select>
          </div>

          <div className="text-zinc-600 mt-4 font-bold text-sm">+</div>

          <div className="flex-1 space-y-1 text-left">
            <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider pl-1 font-sans">
              {t('compatibility.label_sign_b')}
            </label>
            <select
              value={signB}
              onChange={(e) => setSignB(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-cosmic-border rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-brand-gold/50"
            >
              {ZODIAC_SIGNS.map(s => (
                <option key={s.name} value={s.name} className="bg-zinc-950 text-zinc-200">
                  {s.glyph} {t(`zodiac.${s.name}.name`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Big Compatibility Ring */}
        <div className="relative w-44 h-44 rounded-full border border-dashed border-brand-gold/20 flex items-center justify-center mb-6">
          <div className="absolute inset-4 rounded-full border border-brand-red/10 bg-brand-red/2 flex flex-col items-center justify-center">
            
            {/* Display overall score */}
            <motion.span 
              key={matchData.overallScore}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-bold text-zinc-100 font-serif"
            >
              {matchData.overallScore}
            </motion.span>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-brand-gold mt-1 font-sans">
              {t('compatibility.overall_match')}
            </span>
          </div>

          {/* Slices representation */}
          <div className="absolute top-1 left-1 text-lg font-serif text-brand-red">{glyphA}</div>
          <div className="absolute bottom-1 right-1 text-lg font-serif text-brand-gold">{glyphB}</div>
        </div>

        <div className="text-zinc-400 text-xs px-2 leading-relaxed">
          {t('compatibility.element_compare', {
            elemA: t(`common.elements.${elementA}`),
            elemB: t(`common.elements.${elementB}`)
          })}
        </div>
      </div>

      {/* Right Column: Energy Scores & Analysis (lg:col-span-7) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Dynamic Analysis Card */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden glass-card-scorpio">
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand-red/5 rounded-full blur-2xl pointer-events-none"></div>

          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
            {t('compatibility.analysis_title')}
          </span>
          <h3 className="font-serif text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
            {t('compatibility.compatibility_header', {
              signA: t(`zodiac.${signA}.name`),
              signB: t(`zodiac.${signB}.name`)
            })}
          </h3>

          <p className="text-sm text-zinc-300 leading-relaxed font-sans mb-6">
            {getLocalizedDescription()}
          </p>

          {/* Category Progress Bars */}
          <div className="space-y-4 pt-6 border-t border-white/5">
            {categories.map((cat) => (
              <div key={cat.name} className="space-y-1.5 font-sans">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                    {t(`compatibility.categories.${cat.name}`)}
                  </span>
                  <span className="text-zinc-200 font-bold">{cat.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    key={`${signA}_${signB}_${cat.name}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.score}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full ${cat.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Matches suggestion matches the mockup */}
        <div className="glass-panel rounded-3xl p-5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block pl-1">
            {t('compatibility.other_matches_title', { sign: t(`zodiac.${signA}.name`) })}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {otherMatches.map((m) => (
              <div 
                key={m.sign}
                onClick={() => setSignB(m.sign)}
                className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-gold/30 hover:bg-white/10 transition-all cursor-pointer flex justify-between items-center"
              >
                <div>
                  <h5 className="text-xs font-bold text-zinc-200 font-sans">
                    {t(`zodiac.${signA}.name`)} + {t(`zodiac.${m.sign}.name`)}
                  </h5>
                  <span className="text-[9px] text-zinc-500 font-sans">
                    {t('compatibility.other_match_element', { element: t(`common.elements.${m.element}`) })}
                  </span>
                </div>
                <span className="text-xs font-bold text-brand-gold font-sans">
                  {t('compatibility.other_match_percentage', { score: m.score })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Lock Banner for Advanced Synastry */}
        {!currentUser.isPremium && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-gold/10 to-transparent border border-brand-gold/20 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-brand-gold/10 text-brand-gold mt-0.5">
                <Heart className="w-5 h-5 fill-brand-gold text-brand-gold" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider">{t('compatibility.premium_lock.title')}</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  {t('compatibility.premium_lock.desc')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setPremiumModalOpen(true)}
              className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-hover text-zinc-950 text-xs font-extrabold rounded-lg transition-all shadow-md flex-shrink-0"
            >
              {t('compatibility.premium_lock.btn')}
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
