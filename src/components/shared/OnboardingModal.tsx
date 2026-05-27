'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppStore } from '../../store/useAppStore';
import { onboardingSchema, OnboardingInput } from '../../lib/validations/user';
import { Sparkles, Calendar, Clock, MapPin, User, Compass, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OnboardingModal() {
  const { onboardingOpen, setOnboardingOpen, updateBirthDetails } = useAppStore();
  const [loadingState, setLoadingState] = useState<'idle' | 'calculating' | 'completed'>('idle');
  const [loadingStep, setLoadingStep] = useState(0);
  const [computedSigns, setComputedSigns] = useState<{ sun: string, moon: string, rising: string } | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: '',
      birthDate: '',
      birthTime: '12:00',
      birthPlace: ''
    }
  });

  const loadingStepsText = [
    'Intersecting birth time with coordinates...',
    'Locating Sun and Moon positions...',
    'Calculating house transits & Ascendant degrees...',
    'Synthesizing celestial alignments...'
  ];

  const onSubmit = async (data: OnboardingInput) => {
    setLoadingState('calculating');
    
    // Cycle through calculation steps for immersive effect
    for (let i = 0; i < loadingStepsText.length; i++) {
      setLoadingStep(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    const updatedUser = await updateBirthDetails(data.name, data.birthDate, data.birthTime, data.birthPlace);
    
    setComputedSigns({
      sun: updatedUser.sunSign,
      moon: updatedUser.moonSign,
      rising: updatedUser.risingSign
    });
    setLoadingState('completed');
  };

  const handleFinish = () => {
    setLoadingState('idle');
    setOnboardingOpen(false);
  };

  if (!onboardingOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden my-8">
        {/* Sparkle background elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none"></div>

        <AnimatePresence mode="wait">
          {loadingState === 'idle' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <div className="w-12 h-12 rounded-2xl bg-brand-red flex items-center justify-center mx-auto mb-4 red-glow">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2 className="font-serif text-3xl font-bold tracking-wide text-zinc-100">
                  Rashi<span className="text-brand-red">app</span>
                </h2>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mt-1">Your Celestial Guide</p>
                <p className="text-sm text-zinc-400 mt-3 max-w-sm mx-auto">
                  Enter your details to calculate your unique birth chart, planet degrees, and daily cosmic forecast.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 block ml-1 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-500" />
                    <input 
                      type="text" 
                      placeholder="e.g. Arjun Sharma"
                      {...register('name')}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-cosmic-border rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/30 transition-all"
                    />
                  </div>
                  {errors.name && <p className="text-xs text-brand-red ml-1">{errors.name.message}</p>}
                </div>

                {/* Date of Birth & Time of Birth Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Birth Date */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 block ml-1 uppercase tracking-wider">
                      Date of Birth
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-500" />
                      <input 
                        type="date" 
                        {...register('birthDate')}
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-cosmic-border rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/30 transition-all"
                      />
                    </div>
                    {errors.birthDate && <p className="text-xs text-brand-red ml-1">{errors.birthDate.message}</p>}
                  </div>

                  {/* Birth Time */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 block ml-1 uppercase tracking-wider">
                      Time of Birth
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-500" />
                      <input 
                        type="time" 
                        {...register('birthTime')}
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-cosmic-border rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/30 transition-all"
                      />
                    </div>
                    {errors.birthTime && <p className="text-xs text-brand-red ml-1">{errors.birthTime.message}</p>}
                  </div>
                </div>

                {/* Place of Birth */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 block ml-1 uppercase tracking-wider">
                    Place of Birth
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-500" />
                    <input 
                      type="text" 
                      placeholder="City, Country (e.g. Mumbai, India)"
                      {...register('birthPlace')}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-cosmic-border rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-red/50 focus:ring-1 focus:ring-brand-red/30 transition-all"
                    />
                  </div>
                  {errors.birthPlace && <p className="text-xs text-brand-red ml-1">{errors.birthPlace.message}</p>}
                  <p className="text-[10px] text-zinc-500 ml-1 leading-relaxed">
                    Used to approximate your celestial ascendant and planet houses.
                  </p>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 mt-4 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-md red-glow"
                >
                  <Compass className="w-4 h-4 animate-spin-slow" />
                  <span>Begin Reading</span>
                </button>
              </form>
            </motion.div>
          )}

          {loadingState === 'calculating' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              {/* Spinner */}
              <div className="relative w-24 h-24 mb-8">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-brand-gold/40 animate-spin-slow"></div>
                {/* Inner glowing ring */}
                <div className="absolute inset-2 rounded-full border border-brand-red/60 animate-pulse"></div>
                {/* Astrolabe pointer */}
                <div className="absolute top-0 bottom-0 left-[47%] right-[47%] bg-gradient-to-t from-transparent to-brand-gold rounded-full origin-bottom animate-spin" style={{ animationDuration: '3s' }}></div>
                <div className="absolute inset-8 rounded-full bg-zinc-900 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-brand-gold animate-spin-slow" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-zinc-200">Aligning Your Stars</h3>
              <p className="text-xs text-zinc-400 mt-2 h-4 transition-all duration-300 font-sans italic">
                {loadingStepsText[loadingStep]}
              </p>
            </motion.div>
          )}

          {loadingState === 'completed' && computedSigns && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center py-4"
            >
              <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-2">Your Celestial Blueprint</h3>
              <p className="text-sm text-zinc-400 mb-8">Your astrological parameters have been decoded:</p>

              {/* Signs Display grid */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="p-4 rounded-xl bg-white/5 border border-cosmic-border">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">Sun Sign</span>
                  <span className="text-2xl block mb-1">☀️</span>
                  <span className="text-sm font-semibold text-brand-gold">{computedSigns.sun}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-cosmic-border">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">Moon Sign</span>
                  <span className="text-2xl block mb-1">🌙</span>
                  <span className="text-sm font-semibold text-brand-gold">{computedSigns.moon}</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-cosmic-border">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-1">Rising Sign</span>
                  <span className="text-2xl block mb-1">🌅</span>
                  <span className="text-sm font-semibold text-brand-gold">{computedSigns.rising}</span>
                </div>
              </div>

              <button
                onClick={handleFinish}
                className="w-full py-3 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl transition-all shadow-md red-glow"
              >
                Enter Your Sanctuary
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
