'use client';

import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../lib/i18n';
import { Heart, Briefcase, Activity, DollarSign, Moon, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TodayReading() {
  const { currentUser, astrologicalProfile, setPremiumModalOpen } = useAppStore();
  const { t } = useTranslation();

  if (!currentUser || !astrologicalProfile) return null;

  const sunSign = astrologicalProfile.sunSign;
  
  // Fetch translated daily reading text directly from language dictionary
  const readingText = t(`today.readings.${sunSign.name}`, { defaultValue: t('today.readings.default') });

  // Energy Scores translated
  const energies = [
    { name: t('today.energy.Love'), score: astrologicalProfile.loveScore, icon: Heart, color: 'bg-brand-red' },
    { name: t('today.energy.Career'), score: astrologicalProfile.careerScore, icon: Briefcase, color: 'bg-brand-gold' },
    { name: t('today.energy.Health'), score: astrologicalProfile.healthScore, icon: Activity, color: 'bg-red-500' },
    { name: t('today.energy.Finance'), score: astrologicalProfile.financeScore, icon: DollarSign, color: 'bg-rose-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Section: Today's Reading and Side Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Card: Today's Reading */}
        <div className="xl:col-span-2 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden glass-card-scorpio">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">
              {t('today.reading_title')} • {t(`zodiac.${sunSign.name}.name`)}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-zinc-100 mt-2 mb-1 flex items-center gap-3">
              {t(`zodiac.${sunSign.name}.name`)}
              <span className="text-xl md:text-2xl text-brand-red font-sans">{sunSign.glyph}</span>
            </h2>
            <p className="text-xs text-zinc-400 font-sans tracking-wide">
              {t(`zodiac.${sunSign.name}.dateRange`)} 
              <span className="text-zinc-700 mx-2">•</span> 
              {t(`common.elements.${sunSign.element}`)} 
              <span className="text-zinc-700 mx-2">•</span> 
              {t(`common.qualities.${sunSign.quality}`)}
            </p>
            
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed mt-6 font-sans">
              {readingText}
            </p>
          </div>

          {/* Energy Metrics */}
          <div className="mt-8 border-t border-white/5 pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {energies.map((energy) => {
                const Icon = energy.icon;
                return (
                  <div key={energy.name} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400 flex items-center gap-1.5 uppercase font-bold tracking-wider text-[10px]">
                        <Icon className="w-3.5 h-3.5 text-zinc-500" />
                        {energy.name}
                      </span>
                      <span className="text-zinc-200 font-bold">{energy.score}/100</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${energy.score}%` }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className={`h-full ${energy.color} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Side Panel: Moon Phase & Lucky Elements */}
        <div className="flex flex-col gap-6">
          {/* Moon Phase Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-3">
              {t('today.moon_phase', { defaultValue: 'Moon Phase' })}
            </span>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold relative">
                <Moon className="w-6 h-6 animate-pulse-glow fill-brand-gold/30" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-zinc-200">{t('header.waning_gibbous').replace('☽ ', '')}</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  {t('header.moon_in_pisces')} • 71% {t('today.illumination', { defaultValue: 'illumination' })}
                </p>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-normal">
              {t('today.moon_phase_desc', { defaultValue: 'A time for release, reflection & letting go of what no longer serves. Allow intuitive currents to guide your choices.' })}
            </p>
          </div>

          {/* Lucky Elements Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex-1 bg-gradient-to-tr from-brand-gold/5 to-transparent border-brand-gold/10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-4">
              {t('today.lucky_elements', { defaultValue: 'Lucky Elements' })}
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">
                  {t('today.colour', { defaultValue: 'Colour' })}
                </span>
                <span className="text-brand-gold font-semibold">{t(`zodiac.${sunSign.name}.color`)}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">
                  {t('today.number', { defaultValue: 'Number' })}
                </span>
                <span className="text-zinc-200 font-semibold">{sunSign.number}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">
                  {t('today.stone', { defaultValue: 'Stone' })}
                </span>
                <span className="text-zinc-200 font-semibold">{t(`zodiac.${sunSign.name}.stone`)}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">
                  {t('today.day', { defaultValue: 'Day' })}
                </span>
                <span className="text-zinc-200 font-semibold">{t(`zodiac.${sunSign.name}.day`)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* At a Glance Section */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 block ml-1">
          {t('today.quick_stats')}
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Sun Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-yellow-500">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">
                {t('onboarding.decoded.sun')}
              </span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1">{t(`zodiac.${sunSign.name}.name`)}</h4>
              <span className="text-[10px] text-zinc-400">
                {t(`zodiac.${sunSign.name}.name`)} {astrologicalProfile.sunDegree}°
              </span>
            </div>
            <span className="text-2xl text-yellow-500 font-serif">{sunSign.glyph}</span>
          </div>

          {/* Moon Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-indigo-400">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">
                {t('onboarding.decoded.moon')}
              </span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1">
                {t(`zodiac.${astrologicalProfile.moonSign.name}.name`)}
              </h4>
              <span className="text-[10px] text-zinc-400">
                {t(`zodiac.${astrologicalProfile.moonSign.name}.name`)} {astrologicalProfile.moonDegree}°
              </span>
            </div>
            <span className="text-2xl text-indigo-400 font-serif">{astrologicalProfile.moonSign.glyph}</span>
          </div>

          {/* Rising Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-orange-400">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">
                {t('onboarding.decoded.rising')}
              </span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1 font-sans">
                {t(`zodiac.${astrologicalProfile.risingSign.name}.name`)}
              </h4>
              <span className="text-[10px] text-zinc-400">
                {t(`zodiac.${astrologicalProfile.risingSign.name}.name`)} {astrologicalProfile.risingDegree}°
              </span>
            </div>
            <span className="text-2xl text-orange-400 font-serif">{astrologicalProfile.risingSign.glyph}</span>
          </div>

          {/* Active Transits */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-brand-red">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">
                {t('today.transits_label')}
              </span>
              <h4 className="text-sm font-bold text-brand-red mt-1">
                {t('today.transit_count', { count: 3 })}
              </h4>
              <span className="text-[10px] text-zinc-400">{t('today.aspect_summary')}</span>
            </div>
            <span className="text-lg font-bold bg-brand-red/10 border border-brand-red/20 text-brand-red w-8 h-8 rounded-full flex items-center justify-center shadow-inner">
              3
            </span>
          </div>
        </div>
      </div>
      
    </div>
  );
}
