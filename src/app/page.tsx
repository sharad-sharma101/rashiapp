'use client';

import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import Sidebar from '../components/shared/Sidebar';
import Header from '../components/shared/Header';
import OnboardingModal from '../components/shared/OnboardingModal';
import PremiumModal from '../components/shared/PremiumModal';
import GlobalSearch from '../components/shared/GlobalSearch';

// Panels
import TodayReading from '../components/feature-specific/TodayReading';
import NatalChartDetail from '../components/feature-specific/NatalChartDetail';
import CompatibilityCard from '../components/feature-specific/CompatibilityCard';
import TransitsPanel from '../components/feature-specific/TransitsPanel';
import SettingsPanel from '../components/feature-specific/SettingsPanel';

import { Sparkles, Sun, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { 
    currentUser, 
    activeTab, 
    onboardingOpen, 
    setOnboardingOpen 
  } = useAppStore();

  // If there is no user logged in, open onboarding automatically
  useEffect(() => {
    if (!currentUser) {
      setOnboardingOpen(true);
    }
  }, [currentUser, setOnboardingOpen]);

  const renderActivePanel = () => {
    switch (activeTab) {
      case 'today':
        return <TodayReading />;
      case 'birth-chart':
        return <NatalChartDetail />;
      case 'compatibility':
        return <CompatibilityCard />;
      case 'transits':
        return <TransitsPanel />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <TodayReading />;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'today':
        return 'Daily Cosmic Forecast';
      case 'birth-chart':
        return 'Your Natal Birth Chart';
      case 'compatibility':
        return 'Synastry & Compatibility';
      case 'transits':
        return 'Current Planetary Transits';
      case 'settings':
        return 'Sanctuary Settings';
      default:
        return 'Daily Cosmic Forecast';
    }
  };

  // Render a clean landing layout if user is not loaded yet and modal is closed (should not happen, but fallback)
  if (!currentUser && !onboardingOpen) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-zinc-950">
        <div className="w-16 h-16 rounded-2xl bg-brand-red flex items-center justify-center mb-6 red-glow">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-wide mb-2">RashiApp</h1>
        <p className="text-sm text-zinc-400 max-w-sm mb-6">Your personal sanctuary for astrology, chart reading, and cosmic tracking.</p>
        <button 
          onClick={() => setOnboardingOpen(true)}
          className="px-6 py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-xl transition-all shadow-md red-glow"
        >
          Initialize Sanctuary
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex min-h-screen bg-zinc-950/40 relative">
      
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Header */}
        <Header />

        {/* Scrollable Panel Container */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {/* View Header with Page Title */}
            <div className="flex justify-between items-center pl-1 border-b border-white/5 pb-4">
              <h2 className="text-base font-serif font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                {activeTab === 'today' && <Sun className="w-4.5 h-4.5 text-brand-gold animate-spin-slow" />}
                {activeTab === 'birth-chart' && <Compass className="w-4.5 h-4.5 text-brand-gold animate-pulse-glow" />}
                {getPageTitle()}
              </h2>
            </div>

            {/* Dynamic Panel with page transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderActivePanel()}
              </motion.div>
            </AnimatePresence>

          </div>
        </main>
      </div>

      {/* Global Modals */}
      <OnboardingModal />
      <PremiumModal />
      <GlobalSearch />

    </div>
  );
}
