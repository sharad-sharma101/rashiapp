'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { PlanetPlacement } from '../../lib/astrology/engine';
import ChartWheel from '../shared/ChartWheel';
import { Compass, Info, ShieldAlert, Award } from 'lucide-react';

export default function NatalChartDetail() {
  const { currentUser, astrologicalProfile, setPremiumModalOpen } = useAppStore();
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetPlacement | null>(null);

  if (!currentUser || !astrologicalProfile) return null;

  const placements = astrologicalProfile.placements;
  const currentSelection = selectedPlanet || placements[0]; // default to Sun

  const handleSelectPlanet = (planet: PlanetPlacement) => {
    setSelectedPlanet(planet);
  };

  // Astrological description mappings based on sign and planet
  const getExtendedInterpretation = (planet: string, sign: string, house: number) => {
    const interpretations: Record<string, string> = {
      'Sun_Scorpio': 'Your Sun in Scorpio drives you to seek intensity, truth, and psychological depth. You possess incredible willpower and regenerative strength. In the 1st House, this core identity is highly visible; you project a magnetic, private, and powerful presence.',
      'Moon_Pisces': 'Your Moon in Pisces grants you a deep emotional ocean. You are extremely sensitive, empathetic, and psychic. In the 8th House, your emotional reactions are tied to themes of transformation, intimacy, and the spiritual mysteries of life.',
      'Mercury_Scorpio': 'Mercury in Scorpio sharpens your intellect into a laser. You speak with precision and investigate like a detective, uncovering hidden motives. Your mind is analytical, suspicious, and highly focused.',
      'Venus_Libra': 'Venus is in its home sign of Libra, making you a lover of beauty, harmony, and relationship equilibrium. You value aesthetics and seek diplomatic, peaceful partnerships.',
      'Mars_Aquarius': 'Mars in Aquarius directs your physical energy toward progressive actions, intellectual pursuits, and collaborative group goals. You act independently and fight for ideals.',
      'Jupiter_Aries': 'Jupiter in Aries brings luck through pioneering action. You are brave, self-reliant, and expand your horizons by initiating new projects and trusting your gut instincts.',
      'Saturn_Taurus': 'Saturn in Taurus brings challenges and lessons related to material security, financial stability, and self-worth. You build structures slowly but permanently.',
      'Uranus_Aquarius': 'Uranus in its home sign of Aquarius sparks a generation of innovators. You embrace eccentricity, revolution, and advanced technological solutions.',
      'Neptune_Aquarius': 'Neptune in Aquarius blends high ideals with group consciousness. You dream of a unified, highly spiritualized society where humanity supports one another.'
    };

    const key = `${planet}_${sign}`;
    return interpretations[key] || `Your ${planet} in ${sign} in the ${house} House indicates unique energetic lessons. It shapes how you process ${planet.toLowerCase()} archetypes, pushing you to integrate its lessons into your daily life.`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Left Column: Chart Wheel Visualizer (lg:col-span-5) */}
      <div className="lg:col-span-5 glass-panel rounded-3xl p-4 flex flex-col items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 self-start pl-2">
          Interactive Birth Wheel
        </span>
        <ChartWheel 
          placements={placements}
          risingSignName={currentUser.risingSign}
          risingDegree={astrologicalProfile.risingDegree}
          onSelectPlanet={handleSelectPlanet}
          selectedPlanetName={currentSelection.planet}
        />
        
        {/* Quick buttons selection matching the screenshot bottom buttons */}
        <div className="flex flex-wrap gap-1.5 justify-center mt-4 max-w-sm px-2">
          {placements.slice(0, 5).map((p) => (
            <button
              key={p.planet}
              onClick={() => handleSelectPlanet(p)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold border transition-all flex items-center gap-1
                ${currentSelection.planet === p.planet
                  ? 'bg-brand-red/10 border-brand-red text-brand-red red-glow'
                  : 'bg-white/2 border-white/5 text-zinc-400 hover:text-zinc-200'
                }
              `}
            >
              <span>{p.glyph}</span>
              <span>{p.planet} in {p.sign}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Placements Detail and List (lg:col-span-7) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Selected Planet Interpretation Box */}
        <div className="glass-panel rounded-3xl p-6 relative overflow-hidden bg-gradient-to-br from-white/2 to-transparent">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold text-xl font-bold">
                {currentSelection.glyph}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-zinc-200">{currentSelection.planet} Placement</h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  {currentSelection.sign} {currentSelection.degree}° <span className="text-zinc-600 mx-1">•</span> House {currentSelection.house}
                </p>
              </div>
            </div>
            
            <div className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[9px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
              <Compass className="w-3 h-3 text-brand-gold" />
              House {currentSelection.house} Cusp
            </div>
          </div>

          <p className="text-xs text-zinc-400 italic mb-3 leading-relaxed">
            {currentSelection.description}
          </p>

          <p className="text-sm text-zinc-200 leading-relaxed font-sans pt-3 border-t border-white/5">
            {getExtendedInterpretation(currentSelection.planet, currentSelection.sign, currentSelection.house)}
          </p>
        </div>

        {/* Premium Lock for Outer Planets if user is not premium */}
        {!currentUser.isPremium && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-gold/10 to-transparent border border-brand-gold/20 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-brand-gold/10 text-brand-gold mt-0.5">
                <Award className="w-5 h-5 fill-brand-gold text-brand-gold" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider">Unlock Advanced House Aspects</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  Your profile is locked to standard placements. Upgrade to reveal deep astronomical charts and planetary relationships.
                </p>
              </div>
            </div>
            <button
              onClick={() => setPremiumModalOpen(true)}
              className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-hover text-zinc-950 text-xs font-extrabold rounded-lg transition-all shadow-md flex-shrink-0"
            >
              Unlock Now
            </button>
          </div>
        )}

        {/* Placements List Table */}
        <div className="glass-panel rounded-3xl p-5 overflow-hidden">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block pl-1">
            Zodiac Alignment List
          </span>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-2 px-3">Planet</th>
                  <th className="py-2 px-3">Glyph</th>
                  <th className="py-2 px-3">Sign</th>
                  <th className="py-2 px-3">Degree</th>
                  <th className="py-2 px-3">House</th>
                  <th className="py-2 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {placements.map((p, idx) => {
                  const isPlanetPremium = idx > 4; // limit outer planets for demo if not premium
                  const isSelectable = !isPlanetPremium || currentUser.isPremium;

                  return (
                    <tr 
                      key={p.planet}
                      onClick={() => isSelectable && handleSelectPlanet(p)}
                      className={`transition-all duration-150 border-transparent
                        ${currentSelection.planet === p.planet ? 'bg-white/5 text-zinc-100 font-semibold' : ''}
                        ${isSelectable ? 'cursor-pointer hover:bg-white/2 hover:text-zinc-200' : 'opacity-40'}
                      `}
                    >
                      <td className="py-2.5 px-3 font-semibold">{p.planet}</td>
                      <td className="py-2.5 px-3 text-brand-gold text-sm">{p.glyph}</td>
                      <td className="py-2.5 px-3 text-zinc-400">{p.sign}</td>
                      <td className="py-2.5 px-3">{p.degree}°</td>
                      <td className="py-2.5 px-3">House {p.house}</td>
                      <td className="py-2.5 px-3 text-right">
                        {isPlanetPremium && !currentUser.isPremium ? (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-gold/10 border border-brand-gold/20 text-brand-gold uppercase tracking-wider font-extrabold">
                            Premium
                          </span>
                        ) : (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 uppercase tracking-wider font-bold">
                            Active
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
