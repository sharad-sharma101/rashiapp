'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { searchIndex, getLabelForItem, getDescriptionForItem, SearchItem } from '../../lib/search-data';
import { useTranslation } from '../../lib/i18n';
import { Search, Command, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GlobalSearch() {
  const { globalSearchOpen, setGlobalSearchOpen, setActiveTab, setSidebarOpen } = useAppStore();
  const { t, locale } = useTranslation();
  const [queryState, setQueryState] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef(globalSearchOpen);

  useEffect(() => {
    openRef.current = globalSearchOpen;
  }, [globalSearchOpen]);

  const filteredItems = useMemo(() => {
    const q = queryState.trim().toLowerCase();
    if (q === '') return searchIndex;
    return searchIndex.filter((item) => {
      const label = getLabelForItem(item, locale).toLowerCase();
      const desc = getDescriptionForItem(item, locale).toLowerCase();
      const keywords = item.keywords.map((k) => k.toLowerCase());
      return (
        label.includes(q) ||
        desc.includes(q) ||
        keywords.some((k) => k.includes(q))
      );
    });
  }, [queryState, locale]);

  const safeSelectedIndex = useMemo(() => {
    if (filteredItems.length === 0) return 0;
    if (selectedIndex >= filteredItems.length) return 0;
    return selectedIndex;
  }, [selectedIndex, filteredItems.length]);

  const handleSelect = useCallback((item: SearchItem) => {
    if (item.tab) {
      setActiveTab(item.tab);
    }
    setGlobalSearchOpen(false);
    setSidebarOpen(false);
  }, [setActiveTab, setGlobalSearchOpen, setSidebarOpen]);

  useEffect(() => {
    if (!globalSearchOpen) {
      return;
    }
    const handleFocus = () => {
      inputRef.current?.focus({ preventScroll: true });
    };
    const timer = window.setTimeout(handleFocus, 50);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [globalSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isModK = (e.metaKey || e.ctrlKey) && e.key === 'k';
      if (isModK) {
        e.preventDefault();
        setGlobalSearchOpen(!openRef.current);
        if (!openRef.current) {
          setQueryState('');
          setSelectedIndex(0);
        }
        return;
      }
      if (!openRef.current) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setGlobalSearchOpen(false);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const target = filteredItems[safeSelectedIndex];
        if (target) {
          handleSelect(target);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredItems, safeSelectedIndex, handleSelect, setGlobalSearchOpen, setSidebarOpen]);

  return (
    <AnimatePresence>
      {globalSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setGlobalSearchOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#0d0d12] border border-cosmic-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-cosmic-border bg-white/[0.02]">
              <Search className="w-4 h-4 text-zinc-500 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={queryState}
                onChange={(e) => setQueryState(e.target.value)}
                placeholder={t('search.placeholder')}
                className="flex-1 bg-transparent text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none"
              />
              <kbd className="hidden md:inline-flex items-center gap-1 border border-cosmic-border rounded-md px-2 py-1 text-[10px] font-mono text-zinc-500 bg-white/[0.03]">
                <span className="flex items-center gap-1">
                  <Command className="w-3 h-3" />
                  K
                </span>
              </kbd>
              <button
                onClick={() => setGlobalSearchOpen(false)}
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
              {filteredItems.length === 0 ? (
                <div className="py-10 text-center text-xs text-zinc-500">
                  {t('search.empty')}
                </div>
              ) : (
                filteredItems.map((item, index) => {
                  const isSelected = index === safeSelectedIndex;
                  const label = getLabelForItem(item, locale);
                  const desc = getDescriptionForItem(item, locale);

                  return (
                    <button
                      key={item.id}
                      data-selected={isSelected ? 'true' : 'false'}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer group
                        ${isSelected ? 'bg-white/[0.06] border border-white/10' : 'hover:bg-white/[0.03] border border-transparent'}
                      `}
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-cosmic-border flex items-center justify-center text-zinc-400">
                        <Search className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-sm font-medium ${isSelected ? 'text-zinc-100' : 'text-zinc-300'}`}>
                            {label}
                          </span>
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border ${getCategoryColor(item.category)}`}>
                            {getCategoryLabel(item.category, t)}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                          {desc}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="flex-shrink-0">
                          <span className="flex items-center gap-1 text-[10px] text-brand-gold bg-brand-gold/10 border border-brand-gold/20 rounded-md px-1.5 py-0.5">
                            {t('search.open')}
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-cosmic-border bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-3 text-[10px] text-zinc-600">
                <span className="flex items-center gap-1.5">
                  <kbd className="border border-cosmic-border rounded px-1.5 py-0.5 text-[9px] font-mono bg-white/[0.03]">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="border border-cosmic-border rounded px-1.5 py-0.5 text-[9px] font-mono bg-white/[0.03]">↵</kbd>
                  Open
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="border border-cosmic-border rounded px-1.5 py-0.5 text-[9px] font-mono bg-white/[0.03]">esc</kbd>
                  Close
                </span>
              </div>
              <span className="text-[10px] text-zinc-600">
                {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function getCategoryLabel(cat: SearchItem['category'], t: (key: string) => string) {
  switch (cat) {
    case 'route':
      return t('search.category.route');
    case 'section':
      return t('search.category.section');
    case 'setting':
      return t('search.category.setting');
    case 'zodiac':
      return t('search.category.zodiac');
    default:
      return cat;
  }
}

function getCategoryColor(cat: SearchItem['category']) {
  switch (cat) {
    case 'route':
      return 'bg-brand-red/10 text-brand-red border-brand-red/30';
    case 'section':
      return 'bg-brand-gold/10 text-brand-gold border-brand-gold/30';
    case 'setting':
      return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30';
    case 'zodiac':
      return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
    default:
      return 'bg-zinc-500/10 text-zinc-300 border-zinc-600';
  }
}
