'use client';

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Settings, Bell, Clock, MapPin, Globe, Shield, RefreshCw } from 'lucide-react';

export default function SettingsPanel() {
  const { currentUser, setOnboardingOpen, togglePremium } = useAppStore();
  const [notifications, setNotifications] = useState(true);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [language, setLanguage] = useState('English');

  if (!currentUser) return null;

  // Format date for visual presentation
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Birth Details Card */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-4">
          Birth Details
        </span>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider">Date of Birth</span>
            <p className="text-xs font-bold text-zinc-200 mt-1">{formatDate(currentUser.birthDate)}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider">Time of Birth</span>
            <p className="text-xs font-bold text-zinc-200 mt-1">{currentUser.birthTime} AM/PM</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-wider">Place of Birth</span>
            <p className="text-xs font-bold text-zinc-200 mt-1 truncate">{currentUser.birthPlace}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setOnboardingOpen(true)}
            className="px-4 py-2 bg-transparent hover:bg-white/5 border border-white/10 text-xs font-bold text-zinc-200 rounded-lg transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Edit Birth Details</span>
          </button>
        </div>
      </div>

      {/* App Preferences */}
      <div className="glass-panel rounded-3xl p-6">
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-4">
          System Settings
        </span>

        <div className="space-y-4">
          {/* Notifications Toggle */}
          <div className="flex items-center justify-between py-2.5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-zinc-400" />
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Push Notifications</h5>
                <p className="text-[10px] text-zinc-500 mt-0.5">Receive daily horoscope alerts and planetary transits.</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-10 h-5 rounded-full p-0.5 transition-all
                ${notifications ? 'bg-brand-red flex justify-end' : 'bg-zinc-800 flex justify-start'}
              `}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-md"></span>
            </button>
          </div>

          {/* Daily Reminder Time */}
          <div className="flex items-center justify-between py-2.5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-zinc-400" />
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Daily Reminder Time</h5>
                <p className="text-[10px] text-zinc-500 mt-0.5">Choose when your daily reading notifications fire.</p>
              </div>
            </div>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="px-2 py-1 bg-white/5 border border-cosmic-border rounded text-xs text-zinc-200 focus:outline-none focus:border-brand-gold/50"
            />
          </div>

          {/* Language selection */}
          <div className="flex items-center justify-between py-2.5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-zinc-400" />
              <div>
                <h5 className="text-xs font-bold text-zinc-200">App Language</h5>
                <p className="text-[10px] text-zinc-500 mt-0.5">Default localized vocabulary for reports.</p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-2 py-1 bg-white/5 border border-cosmic-border rounded text-xs text-zinc-200 focus:outline-none focus:border-brand-gold/50"
            >
              <option value="English" className="bg-zinc-950">English</option>
              <option value="Hindi" className="bg-zinc-950">Hindi</option>
              <option value="Spanish" className="bg-zinc-950 font-sans">Español</option>
            </select>
          </div>

          {/* Premium Testing toggle */}
          <div className="flex items-center justify-between py-2.5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-zinc-400" />
              <div>
                <h5 className="text-xs font-bold text-zinc-200">Premium Membership Status</h5>
                <p className="text-[10px] text-zinc-500 mt-0.5">Toggle to test premium views and paywalls instantly.</p>
              </div>
            </div>
            <button
              onClick={togglePremium}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all
                ${currentUser.isPremium 
                  ? 'bg-brand-gold/10 border-brand-gold/30 text-brand-gold' 
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }
              `}
            >
              {currentUser.isPremium ? 'Premium Subscribed' : 'Free Account'}
            </button>
          </div>
        </div>
      </div>

      {/* Support & Legal Links */}
      <div className="glass-panel rounded-3xl p-5 flex gap-4 justify-between items-center text-xs">
        <a href="#privacy" className="text-zinc-500 hover:text-zinc-300 font-bold uppercase tracking-wider text-[9px]">Privacy Policy</a>
        <span className="text-zinc-700">•</span>
        <a href="#terms" className="text-zinc-500 hover:text-zinc-300 font-bold uppercase tracking-wider text-[9px]">Terms of Service</a>
        <span className="text-zinc-700">•</span>
        <span className="text-zinc-600 text-[10px] font-sans">RashiApp v1.0.0</span>
      </div>

    </div>
  );
}
