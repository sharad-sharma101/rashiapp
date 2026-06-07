'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../lib/i18n';
import { TrendingUp, Sparkles, Orbit, AlertTriangle, Compass, ArrowRight } from 'lucide-react';

export default function TransitsPanel() {
  const { currentUser, setPremiumModalOpen } = useAppStore();
  const [insightTab, setInsightTab] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');
  const { t, locale } = useTranslation();

  if (!currentUser) return null;

  const currentTransits = [
    {
      planet: t('transits.items.Mercury Rx.planet'),
      sign: t('zodiac.Scorpio.name'),
      degree: t('transits.items.Mercury Rx.degree'),
      status: t('transits.items.Mercury Rx.status'),
      statusColor: 'text-brand-red bg-brand-red/10 border-brand-red/20',
      description: t('transits.items.Mercury Rx.desc')
    },
    {
      planet: t('transits.items.Saturn.planet'),
      sign: t('zodiac.Pisces.name'),
      degree: t('transits.items.Saturn.degree'),
      status: t('transits.items.Saturn.status'),
      statusColor: 'text-brand-gold bg-brand-gold/10 border-brand-gold/20',
      description: t('transits.items.Saturn.desc')
    },
    {
      planet: t('transits.items.Venus.planet'),
      sign: t('zodiac.Libra.name'),
      degree: t('transits.items.Venus.degree'),
      status: t('transits.items.Venus.status'),
      statusColor: 'text-green-400 bg-green-500/10 border-green-500/20',
      description: t('transits.items.Venus.desc')
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Tabs */}
      <div className="flex border-b border-cosmic-border">
        {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setInsightTab(tab)}
            className={`py-3 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all font-sans
              ${insightTab === tab
                ? 'border-brand-red text-brand-red'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }
            `}
          >
            {t(`transits.report_types.${tab}`)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Active Transits List (lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Header */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">
              {t('transits.active_transits_title')}
            </span>
            <h3 className="font-serif text-2xl font-bold text-zinc-200 mt-2 mb-4 flex items-center gap-2">
              {t('transits.alignments_today')}
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-6">
              {t('transits.subheading')}
            </p>

            {/* Retrograde Alert Banner */}
            <div className="p-3.5 rounded-xl bg-brand-red/10 border border-brand-red/20 flex gap-3 items-start font-sans">
              <AlertTriangle className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-brand-red uppercase tracking-wider">{t('transits.retrograde_alert.title')}</h5>
                <p className="text-[10.5px] text-zinc-400 mt-0.5 leading-relaxed">
                  {t('transits.retrograde_alert.desc')}
                </p>
              </div>
            </div>
          </div>

          {/* Individual Transits cards */}
          {currentTransits.map((transit, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 flex gap-4 font-sans">
              {/* Orbit representation */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 text-lg font-bold flex-shrink-0">
                <Orbit className="w-6 h-6 text-brand-gold animate-spin-slow" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-200 flex items-center gap-1.5">
                      {transit.planet}
                      <span className="text-xs text-zinc-500 font-sans font-medium">
                        {locale === 'hi' ? `${transit.sign} में ${transit.degree}` : locale === 'es' ? `en ${transit.sign} ${transit.degree}` : `in ${transit.sign} ${transit.degree}`}
                      </span>
                    </h4>
                  </div>
                  <span className={`px-2 py-0.5 text-[8.5px] font-bold uppercase rounded-md border ${transit.statusColor}`}>
                    {transit.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {transit.description}
                </p>
              </div>
            </div>
          ))}

        </div>

        {/* Right Column: Premium Yearly Insights (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-6 font-sans">
          
          {/* Yearly Forecast Lock Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden bg-gradient-to-b from-brand-red/10 to-transparent border-brand-red/20 text-center">
            <div className="absolute top-0 left-0 w-full h-24 bg-brand-red/10 blur-2xl"></div>
            
            <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center mx-auto mb-4 text-brand-gold">
              <Sparkles className="w-6 h-6 animate-pulse-glow" />
            </div>

            <h4 className="font-serif text-lg font-bold text-zinc-200">{t('transits.premium_lock.title')}</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              {t('transits.premium_lock.desc')}
            </p>

            {!currentUser.isPremium ? (
              <div className="mt-6 space-y-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-left text-[11px] space-y-1">
                  <div className="flex items-center justify-between font-bold text-zinc-300">
                    <span>{t('transits.premium_lock.locked_banner')}</span>
                    <span className="text-brand-gold">{t('transits.premium_lock.locked_label')}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500">{t('transits.premium_lock.locked_desc')}</p>
                </div>
                
                <button
                  onClick={() => setPremiumModalOpen(true)}
                  className="w-full py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-xl transition-all shadow-md red-glow"
                >
                  {t('transits.premium_lock.btn')}
                </button>
              </div>
            ) : (
              <div className="mt-6 p-4 rounded-xl bg-brand-gold/5 border border-brand-gold/20 text-left text-xs text-zinc-300 space-y-2">
                <h5 className="font-bold text-brand-gold">{t('transits.premium_lock.unlocked_title')}</h5>
                <p className="text-[11.5px] leading-relaxed">
                  {t('transits.premium_lock.unlocked_desc')}
                </p>
                <a href="#yearly-pdf" className="text-brand-gold hover:underline flex items-center gap-1 font-bold text-[10.5px] pt-1">
                  {t('transits.premium_lock.download_pdf')} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
