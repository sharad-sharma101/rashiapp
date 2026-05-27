'use client';

import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { getDailyReadingText } from '../../lib/astrology/engine';
import { Heart, Briefcase, Activity, DollarSign, Moon, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TodayReading() {
  const { currentUser, astrologicalProfile, setPremiumModalOpen } = useAppStore();

  if (!currentUser || !astrologicalProfile) return null;

  const sunSign = astrologicalProfile.sunSign;
  const readingText = getDailyReadingText(sunSign.name, astrologicalProfile.moonSign.name);

  // Energy Scores
  const energies = [
    { name: 'Love', score: astrologicalProfile.loveScore, icon: Heart, color: 'bg-brand-red' },
    { name: 'Career', score: astrologicalProfile.careerScore, icon: Briefcase, color: 'bg-brand-gold' },
    { name: 'Health', score: astrologicalProfile.healthScore, icon: Activity, color: 'bg-red-500' },
    { name: 'Finance', score: astrologicalProfile.financeScore, icon: DollarSign, color: 'bg-rose-500' }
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
              Today's Reading • {sunSign.name}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-zinc-100 mt-2 mb-1 flex items-center gap-3">
              {sunSign.name}
              <span className="text-xl md:text-2xl text-brand-red font-sans">{sunSign.glyph}</span>
            </h2>
            <p className="text-xs text-zinc-400 font-sans tracking-wide">
              {sunSign.dateRange} <span className="text-zinc-700 mx-2">•</span> {sunSign.element} <span className="text-zinc-700 mx-2">•</span> {sunSign.quality}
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
              Moon Phase
            </span>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold relative">
                <Moon className="w-6 h-6 animate-pulse-glow fill-brand-gold/30" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-zinc-200">Waning Gibbous</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">Moon in Pisces • 71% illumination</p>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed leading-normal">
              A time for release, reflection & letting go of what no longer serves. Allow intuitive currents to guide your choices.
            </p>
          </div>

          {/* Lucky Elements Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex-1 bg-gradient-to-tr from-brand-gold/5 to-transparent border-brand-gold/10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-4">
              Lucky Elements
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">Colour</span>
                <span className="text-brand-gold font-semibold">{sunSign.color}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">Number</span>
                <span className="text-zinc-200 font-semibold">{sunSign.number}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">Stone</span>
                <span className="text-zinc-200 font-semibold">{sunSign.stone}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-wider font-bold">Day</span>
                <span className="text-zinc-200 font-semibold">{sunSign.day}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* At a Glance Section */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 block ml-1">
          At a Glance
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Sun Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-yellow-500">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">Sun Sign</span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1">{sunSign.name}</h4>
              <span className="text-[10px] text-zinc-400">{sunSign.name} {astrologicalProfile.sunDegree}°</span>
            </div>
            <span className="text-2xl text-yellow-500 font-serif">{sunSign.glyph}</span>
          </div>

          {/* Moon Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-indigo-400">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">Moon Sign</span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1">{astrologicalProfile.moonSign.name}</h4>
              <span className="text-[10px] text-zinc-400">{astrologicalProfile.moonSign.name} {astrologicalProfile.moonDegree}°</span>
            </div>
            <span className="text-2xl text-indigo-400 font-serif">{astrologicalProfile.moonSign.glyph}</span>
          </div>

          {/* Rising Sign */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-orange-400">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">Rising Sign</span>
              <h4 className="text-sm font-bold text-zinc-200 mt-1">{astrologicalProfile.risingSign.name}</h4>
              <span className="text-[10px] text-zinc-400">{astrologicalProfile.risingSign.name} {astrologicalProfile.risingDegree}°</span>
            </div>
            <span className="text-2xl text-orange-400 font-serif">{astrologicalProfile.risingSign.glyph}</span>
          </div>

          {/* Active Transits */}
          <div className="glass-panel rounded-2xl p-4 flex justify-between items-center border-l-4 border-l-brand-red">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 block">Active Transits</span>
              <h4 className="text-sm font-bold text-brand-red mt-1">3 Transits</h4>
              <span className="text-[10px] text-zinc-400">Mercury Rx • Saturn • Venus</span>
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
