'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { TrendingUp, Sparkles, Orbit, AlertTriangle, Compass, ArrowRight } from 'lucide-react';

export default function TransitsPanel() {
  const { currentUser, setPremiumModalOpen } = useAppStore();
  const [insightTab, setInsightTab] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');

  if (!currentUser) return null;

  const currentTransits = [
    {
      planet: 'Mercury Rx',
      sign: 'Scorpio',
      degree: '7° 55\'',
      status: 'Retrograde',
      statusColor: 'text-brand-red bg-brand-red/10 border-brand-red/20',
      description: 'Mercury is retrograde in Scorpio. Communication turns inward; secrets may come to light. Be cautious with written agreements, review financial contracts, and avoid quick conclusions.'
    },
    {
      planet: 'Saturn',
      sign: 'Pisces',
      degree: '19° 42\'',
      status: 'Direct',
      statusColor: 'text-brand-gold bg-brand-gold/10 border-brand-gold/20',
      description: 'Saturn in Pisces requests emotional maturity and structural discipline. Your dreams are being structured. It is time to manifest creative visions into tangible realities with patience.'
    },
    {
      planet: 'Venus',
      sign: 'Libra',
      degree: '23° 08\'',
      status: 'Direct',
      statusColor: 'text-green-400 bg-green-500/10 border-green-500/20',
      description: 'Venus resides in its home sign of Libra. Affection is harmonious, beauty is highlighted, and relationship balance is restored. A perfect time for resolving social tensions.'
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
            className={`py-3 px-6 text-xs font-bold uppercase tracking-wider border-b-2 transition-all
              ${insightTab === tab
                ? 'border-brand-red text-brand-red'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }
            `}
          >
            {tab} Report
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
              Active Transits
            </span>
            <h3 className="font-serif text-2xl font-bold text-zinc-200 mt-2 mb-4 flex items-center gap-2">
              Planetary Alignments Today
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans mb-6">
              How the current positioning of the solar system intersects with the zodiac. These configurations drive the overall emotional and spiritual climate for the current period.
            </p>

            {/* Retrograde Alert Banner */}
            <div className="p-3.5 rounded-xl bg-brand-red/10 border border-brand-red/20 flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-brand-red uppercase tracking-wider">Mercury in Retrograde</h5>
                <p className="text-[10.5px] text-zinc-400 mt-0.5 leading-relaxed">
                  Mercury is currently retrograde in Scorpio. Avoid major technology purchases, sign contracts only after double-checking, and expect minor travel delays. Focus instead on introspection, reviewing past projects, and deep emotional healing.
                </p>
              </div>
            </div>
          </div>

          {/* Individual Transits cards */}
          {currentTransits.map((transit, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 flex gap-4">
              {/* Orbit representation */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 text-lg font-bold flex-shrink-0">
                <Orbit className="w-6 h-6 text-brand-gold animate-spin-slow" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-200 flex items-center gap-1.5">
                      {transit.planet}
                      <span className="text-xs text-zinc-500 font-sans font-medium">in {transit.sign} {transit.degree}</span>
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
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Yearly Forecast Lock Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden bg-gradient-to-b from-brand-red/10 to-transparent border-brand-red/20 text-center">
            <div className="absolute top-0 left-0 w-full h-24 bg-brand-red/10 blur-2xl"></div>
            
            <div className="w-12 h-12 rounded-full bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center mx-auto mb-4 text-brand-gold">
              <Sparkles className="w-6 h-6 animate-pulse-glow" />
            </div>

            <h4 className="font-serif text-lg font-bold text-zinc-200">Yearly Cosmic Outlook</h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Unlock a complete month-by-month breakdown of the 2026 transits detailing career growth spikes, romance windows, and financial changes.
            </p>

            {!currentUser.isPremium ? (
              <div className="mt-6 space-y-3">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-left text-[11px] space-y-1">
                  <div className="flex items-center justify-between font-bold text-zinc-300">
                    <span>2026 Solar Returns</span>
                    <span className="text-brand-gold">Locked</span>
                  </div>
                  <p className="text-[10px] text-zinc-500">Analysis of the Sun return degree relative to birth chart houses.</p>
                </div>
                
                <button
                  onClick={() => setPremiumModalOpen(true)}
                  className="w-full py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-xl transition-all shadow-md red-glow"
                >
                  Unlock 2026 Forecast
                </button>
              </div>
            ) : (
              <div className="mt-6 p-4 rounded-xl bg-brand-gold/5 border border-brand-gold/20 text-left text-xs text-zinc-300 space-y-2">
                <h5 className="font-bold text-brand-gold">✓ Premium Insights Unlocked</h5>
                <p className="text-[11.5px] leading-relaxed">
                  Your 2026 forecast indicates a major professional transformation in October when Pluto enters Aquarius, aspecting your native Scorpio stellium. Prepare for leadership expansion.
                </p>
                <a href="#yearly-pdf" className="text-brand-gold hover:underline flex items-center gap-1 font-bold text-[10.5px] pt-1">
                  Download PDF Report <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
