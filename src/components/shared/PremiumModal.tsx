'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../lib/i18n';
import { X, Crown, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PremiumModal() {
  const { premiumModalOpen, setPremiumModalOpen, togglePremium, currentUser } = useAppStore();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');
  const { t } = useTranslation();

  if (!premiumModalOpen) return null;

  const handleSubscribe = () => {
    // Upgrades user state immediately to simulate a payment gateway
    if (currentUser && !currentUser.isPremium) {
      togglePremium();
    }
    setPremiumModalOpen(false);
  };

  const features = [
    { title: t('premium.features.0.title'), desc: t('premium.features.0.desc') },
    { title: t('premium.features.1.title'), desc: t('premium.features.1.desc') },
    { title: t('premium.features.2.title'), desc: t('premium.features.2.desc') },
    { title: t('premium.features.3.title'), desc: t('premium.features.3.desc') }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden my-8 border-brand-gold/30">
        
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-brand-gold/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header Close */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-1 text-brand-gold">
            <Crown className="w-4 h-4 fill-brand-gold text-brand-gold" />
            <span className="text-xs font-bold uppercase tracking-widest font-sans">{t('sidebar.go_premium')}</span>
          </div>
          <button 
            onClick={() => setPremiumModalOpen(false)}
            className="p-1 rounded-full hover:bg-white/5 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-zinc-100">
            {t('premium.title')}
          </h3>
          <p className="text-xs text-zinc-400 mt-1.5">{t('premium.desc')}</p>
        </div>

        {/* Feature List */}
        <div className="space-y-4 mb-6">
          {features.map((f, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="w-5 h-5 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-gold flex-shrink-0 mt-0.5 border border-brand-gold/20">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-200">{f.title}</h4>
                <p className="text-[10.5px] text-zinc-400 leading-normal">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Subscription Plan Toggle */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {/* Monthly */}
          <div 
            onClick={() => setSelectedPlan('monthly')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedPlan === 'monthly'
                ? 'border-brand-red bg-[rgba(136,19,55,0.05)]'
                : 'border-cosmic-border bg-white/2'
            }`}
          >
            <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">
              {t('premium.plans.monthly.title')}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-zinc-200">{t('premium.plans.monthly.price')}</span>
              <span className="text-[10px] text-zinc-500">/mo</span>
            </div>
            <span className="text-[9px] text-zinc-400 block mt-1">{t('premium.plans.monthly.desc')}</span>
          </div>

          {/* Annual */}
          <div 
            onClick={() => setSelectedPlan('annual')}
            className={`p-4 rounded-xl border cursor-pointer relative transition-all ${
              selectedPlan === 'annual'
                ? 'border-brand-gold bg-[rgba(217,119,6,0.05)] gold-glow'
                : 'border-cosmic-border bg-white/2'
            }`}
          >
            <span className="absolute top-2 right-2 px-1.5 py-0.5 bg-brand-gold text-zinc-950 text-[8px] font-extrabold rounded-full uppercase tracking-wider">
              {t('premium.plans.annual.badge')}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">
              {t('premium.plans.annual.title')}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-brand-gold">{t('premium.plans.annual.price')}</span>
              <span className="text-[10px] text-zinc-500">/mo</span>
            </div>
            <span className="text-[9px] text-zinc-400 block mt-1">{t('premium.plans.annual.desc')}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleSubscribe}
          className="w-full py-3 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md red-glow"
        >
          <Sparkles className="w-4 h-4 fill-white text-white animate-pulse-glow" />
          <span>
            {selectedPlan === 'annual' 
              ? t('premium.cta.annual') 
              : t('premium.cta.monthly')
            }
          </span>
        </button>

        <p className="text-[9px] text-zinc-500 text-center mt-3 leading-relaxed">
          {t('premium.security')}
        </p>

      </div>
    </div>
  );
}
