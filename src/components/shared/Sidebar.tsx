'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../lib/i18n';
import { 
  Sun, 
  Compass, 
  Heart, 
  TrendingUp, 
  User as UserIcon, 
  Settings as SettingsIcon,
  Crown,
  Calendar,
  Sparkles,
  ChevronRight,
  ChevronDown,
  LogOut,
  X
} from 'lucide-react';

export default function Sidebar() {
  const { 
    currentUser, 
    activeTab, 
    setActiveTab, 
    sidebarOpen, 
    setSidebarOpen, 
    setPremiumModalOpen,
    logoutUser
  } = useAppStore();
  const { t } = useTranslation();

  // Collapsible section states
  const [overviewOpen, setOverviewOpen] = useState(true);
  const [readingsOpen, setReadingsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  if (!currentUser) return null;

  const getActiveStyle = (tab: string) => {
    return activeTab === tab
      ? 'bg-[rgba(136,19,55,0.15)] text-brand-red border-l-4 border-brand-red font-medium cursor-pointer'
      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-4 border-transparent cursor-pointer transition-all duration-150';
  };

  const handleTabClick = (tab: any) => {
    setActiveTab(tab);
    setSidebarOpen(false); // close sidebar on mobile
  };

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-40 w-64 h-screen sticky top-0 bg-zinc-950/95 border-r border-cosmic-border flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 lg:bg-zinc-950/40
      ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      {/* Sidebar Content */}
      <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar p-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center red-glow group-hover:scale-105 transition-all">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wider">
              {t('sidebar.brand').substring(0, 5)}<span className="text-brand-red">{t('sidebar.brand').substring(5)}</span>
            </span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User profile card */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-cosmic-border mb-6 hover:border-white/10 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center text-white font-bold text-lg font-sans shadow-md">
            {currentUser.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold truncate text-zinc-100">{currentUser.name}</h4>
            <p className="text-xs text-zinc-400 flex items-center gap-1">
              <span>♏ {t(`zodiac.${currentUser.sunSign}.name`)}</span>
              <span className="text-zinc-600">•</span>
              <span>☽ {t(`zodiac.${currentUser.moonSign}.name`)}</span>
            </p>
          </div>
          {currentUser.isPremium && (
            <Crown className="w-4 h-4 text-brand-gold fill-brand-gold flex-shrink-0 animate-pulse-glow" />
          )}
        </div>

        {/* Navigation Groups */}
        <div className="space-y-4">
          {/* Group 1: Overview */}
          <div className="border-b border-white/5 pb-2">
            <button 
              onClick={() => setOverviewOpen(!overviewOpen)}
              className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 cursor-pointer text-left"
            >
              <span>{t('sidebar.overview')}</span>
              {overviewOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            {overviewOpen && (
              <div className="space-y-1 mt-1.5 pl-1">
                <button 
                  onClick={() => handleTabClick('today')}
                  className={`w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg ${getActiveStyle('today')}`}
                >
                  <Sun className="w-4 h-4" />
                  <span>{t('sidebar.tabs.today')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('birth-chart')}
                  className={`w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg ${getActiveStyle('birth-chart')}`}
                >
                  <Compass className="w-4 h-4" />
                  <span>{t('sidebar.tabs.birth_chart')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('compatibility')}
                  className={`w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg ${getActiveStyle('compatibility')}`}
                >
                  <Heart className="w-4 h-4" />
                  <span>{t('sidebar.tabs.compatibility')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('transits')}
                  className={`w-full flex items-center justify-between py-2 px-3 text-sm rounded-lg ${getActiveStyle('transits')}`}
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-4 h-4" />
                    <span>{t('sidebar.tabs.transits')}</span>
                  </div>
                  <span className="bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                </button>
              </div>
            )}
          </div>

          {/* Group 2: Readings */}
          <div className="border-b border-white/5 pb-2">
            <button 
              onClick={() => setReadingsOpen(!readingsOpen)}
              className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 cursor-pointer text-left"
            >
              <span>{t('sidebar.readings')}</span>
              {readingsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            {readingsOpen && (
              <div className="space-y-1 mt-1.5 pl-1">
                <button 
                  onClick={() => handleTabClick('today')} 
                  className="w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-4 border-transparent cursor-pointer transition-all duration-150"
                >
                  <Calendar className="w-4 h-4 text-zinc-500" />
                  <span>{t('transits.report_types.daily')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('transits')} 
                  className="w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-4 border-transparent cursor-pointer transition-all duration-150"
                >
                  <Calendar className="w-4 h-4 text-zinc-500" />
                  <span>{t('transits.report_types.weekly')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('transits')} 
                  className="w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/5 border-l-4 border-transparent cursor-pointer transition-all duration-150"
                >
                  <Calendar className="w-4 h-4 text-zinc-500" />
                  <span>{t('transits.report_types.monthly')}</span>
                </button>
              </div>
            )}
          </div>

          {/* Group 3: Account */}
          <div className="pb-2">
            <button 
              onClick={() => setAccountOpen(!accountOpen)}
              className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300 cursor-pointer text-left"
            >
              <span>{t('sidebar.account')}</span>
              {accountOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
            
            {accountOpen && (
              <div className="space-y-1 mt-1.5 pl-1">
                <button 
                  onClick={() => handleTabClick('settings')}
                  className={`w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg ${getActiveStyle('settings')}`}
                >
                  <UserIcon className="w-4 h-4" />
                  <span>{t('settings.birth_details.title')}</span>
                </button>
                <button 
                  onClick={() => handleTabClick('settings')}
                  className={`w-full flex items-center gap-3 py-2 px-3 text-sm rounded-lg ${getActiveStyle('settings')}`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  <span>{t('sidebar.tabs.settings')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-cosmic-border flex flex-col gap-4">
        {/* Go Premium Box */}
        {!currentUser.isPremium && (
          <div className="p-4 rounded-xl bg-gradient-to-b from-brand-red/10 to-transparent border border-brand-red/20 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-red/10 blur-xl opacity-50"></div>
            <h5 className="text-xs font-bold text-brand-gold flex items-center justify-center gap-1 mb-1">
              <Crown className="w-3.5 h-3.5 fill-brand-gold text-brand-gold animate-bounce" />
              {t('sidebar.go_premium')}
            </h5>
            <p className="text-[10px] text-zinc-400 mb-3 leading-relaxed">
              {t('sidebar.premium_desc')}
            </p>
            <button 
              onClick={() => setPremiumModalOpen(true)}
              className="w-full py-2 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-md red-glow cursor-pointer"
            >
              {t('sidebar.upgrade_now')}
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        )}

        {currentUser.isPremium && (
          <div className="p-3 rounded-xl bg-brand-gold/5 border border-brand-gold/20 text-center relative">
            <h5 className="text-xs font-bold text-brand-gold flex items-center justify-center gap-1">
              <Crown className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
              {t('sidebar.premium_active')}
            </h5>
            <p className="text-[9px] text-zinc-400 mt-1">{t('sidebar.premium_active_desc')}</p>
          </div>
        )}

        <button 
          onClick={logoutUser}
          className="w-full py-2 bg-transparent hover:bg-white/5 border border-white/10 text-zinc-400 hover:text-zinc-200 text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t('sidebar.sign_out')}</span>
        </button>
      </div>
    </aside>
  );
}
