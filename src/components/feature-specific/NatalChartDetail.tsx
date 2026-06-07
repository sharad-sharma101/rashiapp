'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { PlanetPlacement } from '../../lib/astrology/engine';
import { useTranslation } from '../../lib/i18n';
import ChartWheel from '../shared/ChartWheel';
import { Compass, Info, ShieldAlert, Award } from 'lucide-react';

export default function NatalChartDetail() {
  const { currentUser, astrologicalProfile, setPremiumModalOpen } = useAppStore();
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetPlacement | null>(null);
  const { t, locale } = useTranslation();

  if (!currentUser || !astrologicalProfile) return null;

  const placements = astrologicalProfile.placements;
  const currentSelection = selectedPlanet || placements[0]; // default to Sun

  const handleSelectPlanet = (planet: PlanetPlacement) => {
    setSelectedPlanet(planet);
  };

  // Astrological description mappings based on sign and planet
  const getExtendedInterpretation = (planet: string, sign: string, house: number) => {
    const key = `${planet}_${sign}`;
    const defaultText = t('natal.interpretations.default_planet', {
      planet: t(`planets.${planet}.name`),
      sign: t(`zodiac.${sign}.name`),
      house: t(`natal.house_number`, { number: house })
    });
    return t(`natal.interpretations.${key}`, { defaultValue: defaultText });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Left Column: Chart Wheel Visualizer (lg:col-span-5) */}
      <div className="lg:col-span-5 glass-panel rounded-3xl p-4 flex flex-col items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 self-start pl-2">
          {t('natal.chart_wheel_title', { defaultValue: 'Interactive Birth Wheel' })}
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
              <span>
                {t('natal.placement_in_sign', {
                  defaultValue: `${t(`planets.${p.planet}.name`)} in ${t(`zodiac.${p.sign}.name`)}`,
                  planet: t(`planets.${p.planet}.name`),
                  sign: t(`zodiac.${p.sign}.name`)
                })}
              </span>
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
                <h3 className="font-serif text-lg font-bold text-zinc-200">
                  {t('natal.placement_title', {
                    defaultValue: `${t(`planets.${currentSelection.planet}.name`)} Placement`,
                    planet: t(`planets.${currentSelection.planet}.name`)
                  })}
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5 font-sans">
                  {t(`zodiac.${currentSelection.sign}.name`)} {currentSelection.degree}° 
                  <span className="text-zinc-600 mx-1">•</span> 
                  {t('natal.house_number', { number: currentSelection.house })}
                </p>
              </div>
            </div>
            
            <div className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[9px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1 font-sans">
              <Compass className="w-3 h-3 text-brand-gold" />
              {t('natal.house_cusp', {
                defaultValue: `House ${currentSelection.house} Cusp`,
                number: currentSelection.house
              })}
            </div>
          </div>

          <p className="text-xs text-zinc-400 italic mb-3 leading-relaxed">
            {t(`planets.${currentSelection.planet}.description`, { defaultValue: currentSelection.description })}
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
                <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider">{t('natal.premium_lock.title')}</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  {t('natal.premium_lock.desc')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setPremiumModalOpen(true)}
              className="px-4 py-2 bg-brand-gold hover:bg-brand-gold-hover text-zinc-950 text-xs font-extrabold rounded-lg transition-all shadow-md flex-shrink-0"
            >
              {t('sidebar.upgrade_now')}
            </button>
          </div>
        )}

        {/* Placements List Table */}
        <div className="glass-panel rounded-3xl p-5 overflow-hidden">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block pl-1">
            {t('natal.table_title', { defaultValue: 'Zodiac Alignment List' })}
          </span>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-2 px-3">{t('natal.table.planet')}</th>
                  <th className="py-2 px-3">{t('natal.table.glyph', { defaultValue: 'Glyph' })}</th>
                  <th className="py-2 px-3">{t('natal.table.sign')}</th>
                  <th className="py-2 px-3">{t('natal.table.position')}</th>
                  <th className="py-2 px-3">{t('natal.table.house')}</th>
                  <th className="py-2 px-3 text-right">{t('natal.table.details')}</th>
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
                      <td className="py-2.5 px-3 font-semibold">{t(`planets.${p.planet}.name`)}</td>
                      <td className="py-2.5 px-3 text-brand-gold text-sm">{p.glyph}</td>
                      <td className="py-2.5 px-3 text-zinc-400">{t(`zodiac.${p.sign}.name`)}</td>
                      <td className="py-2.5 px-3">{p.degree}°</td>
                      <td className="py-2.5 px-3">{t('natal.house_number', { number: p.house })}</td>
                      <td className="py-2.5 px-3 text-right">
                        {isPlanetPremium && !currentUser.isPremium ? (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-gold/10 border border-brand-gold/20 text-brand-gold uppercase tracking-wider font-extrabold font-sans">
                            {t('common.locked')}
                          </span>
                        ) : (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 uppercase tracking-wider font-bold font-sans">
                            {t('common.unlocked')}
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
