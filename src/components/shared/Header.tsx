'use client';

import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Menu, Search, Bell, Sparkles, Crown } from 'lucide-react';
import { useTranslation } from '../../lib/i18n';

export default function Header() {
  const { 
    currentUser, 
    setSidebarOpen, 
    togglePremium,
    activeTab
  } = useAppStore();
  const { t, locale } = useTranslation();

  if (!currentUser) return null;

  // Format current date dynamically based on selected locale
  const displayDate = new Date("2026-05-26T12:00:00").toLocaleDateString(
    locale === 'en' ? 'en-US' : locale === 'hi' ? 'hi-IN' : 'es-ES',
    { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
  );
  
  const displayMoonSign = t('header.moon_in_pisces');

  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return t('header.greeting.morning');
    if (hr < 17) return t('header.greeting.afternoon');
    return t('header.greeting.evening');
  };

  return (
    <header className="py-5 px-6 border-b border-cosmic-border flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950/10 backdrop-blur-sm sticky top-0 z-30">
      {/* Left side: Greetings */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-cosmic-border text-zinc-400 hover:text-zinc-200"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-serif font-bold text-zinc-100 flex items-center gap-2">
            {getGreeting()}, {currentUser.name.split(' ')[0]}
            {currentUser.isPremium && (
              <Crown className="w-4.5 h-4.5 text-brand-gold fill-brand-gold animate-pulse-glow" />
            )}
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            {displayDate} <span className="text-zinc-600 mx-1.5">•</span> <span className="text-brand-gold">{displayMoonSign}</span>
          </p>
        </div>
      </div>

      {/* Right side: Search, Moon info & Utilities */}
      <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder={t('header.search_placeholder')} 
            className="w-full pl-9 pr-4 py-2 bg-white/5 border border-cosmic-border rounded-full text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/30 transition-all"
          />
        </div>

        {/* Quick Moon Phase indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-cosmic-border rounded-full text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse-glow"></span>
          <span>{t('header.waning_gibbous')}</span>
        </div>

        {/* Notifications and Premium Toggle */}
        <div className="flex items-center gap-3 ml-auto md:ml-0">
          {/* Quick Premium Simulator Toggle (Highly helpful for testing premium features!) */}
          <button 
            onClick={togglePremium}
            title={t('header.simulate_tooltip')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border
              ${currentUser.isPremium 
                ? 'bg-brand-gold/10 border-brand-gold/30 text-brand-gold' 
                : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-zinc-200'
              }
            `}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">
              {currentUser.isPremium ? t('header.premium_active') : t('header.simulate_premium')}
            </span>
          </button>

          <button className="p-2 rounded-lg bg-white/5 border border-cosmic-border text-zinc-400 hover:text-zinc-200 relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-brand-red rounded-full red-glow"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
