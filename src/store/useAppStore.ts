import { create } from 'zustand';
import { calculateAstrologicalProfile, AstrologicalProfile } from '../lib/astrology/engine';
import { logger } from '../lib/logger';

export interface UserProfile {
  id: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  birthPlace: string;
  sunSign: string;
  moonSign: string;
  risingSign: string;
  isPremium: boolean;
}

interface AppState {
  // Navigation & UI States
  sidebarOpen: boolean;
  activeTab: 'today' | 'birth-chart' | 'compatibility' | 'transits' | 'settings';
  premiumModalOpen: boolean;
  onboardingOpen: boolean;
  language: 'en' | 'hi' | 'es';
  globalSearchOpen: boolean;
  
  // User Profile States
  currentUser: UserProfile | null;
  astrologicalProfile: AstrologicalProfile | null;
  
  // Actions
  setSidebarOpen: (open: boolean) => void;
  setActiveTab: (tab: 'today' | 'birth-chart' | 'compatibility' | 'transits' | 'settings') => void;
  setPremiumModalOpen: (open: boolean) => void;
  setOnboardingOpen: (open: boolean) => void;
  setLanguage: (lang: 'en' | 'hi' | 'es') => void;
  setCurrentUser: (user: UserProfile | null) => void;
  setGlobalSearchOpen: (open: boolean) => void;
  
  // High-level Actions
  loginUser: (user: UserProfile) => void;
  logoutUser: () => void;
  togglePremium: () => void;
  updateBirthDetails: (name: string, date: string, time: string, place: string) => Promise<UserProfile>;
}

// Initial default user: Arjun Sharma
const defaultUser: UserProfile = {
  id: 'arjun_sharma',
  name: 'Arjun Sharma',
  birthDate: '1994-11-12',
  birthTime: '06:42',
  birthPlace: 'Mumbai',
  sunSign: 'Scorpio',
  moonSign: 'Pisces',
  risingSign: 'Leo',
  isPremium: false
};

const initialProfile = calculateAstrologicalProfile(
  defaultUser.name,
  defaultUser.birthDate,
  defaultUser.birthTime,
  defaultUser.birthPlace
);

export const useAppStore = create<AppState>((set, get) => ({
  sidebarOpen: false,
  activeTab: 'today',
  premiumModalOpen: false,
  onboardingOpen: false,
  language: 'en',
  globalSearchOpen: false,
  
  currentUser: defaultUser,
  astrologicalProfile: initialProfile,
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setPremiumModalOpen: (open) => set({ premiumModalOpen: open }),
  setOnboardingOpen: (open) => set({ onboardingOpen: open }),
  setLanguage: (lang) => set({ language: lang }),
  setGlobalSearchOpen: (open) => set({ globalSearchOpen: open }),
  
  setCurrentUser: (user) => {
    if (user) {
      const profile = calculateAstrologicalProfile(user.name, user.birthDate, user.birthTime, user.birthPlace);
      set({ currentUser: user, astrologicalProfile: profile });
    } else {
      set({ currentUser: null, astrologicalProfile: null });
    }
  },
  
  loginUser: (user) => {
    logger.info(`Zustand: Logged in user ${user.name}`);
    const profile = calculateAstrologicalProfile(user.name, user.birthDate, user.birthTime, user.birthPlace);
    set({ currentUser: user, astrologicalProfile: profile, onboardingOpen: false });
  },
  
  logoutUser: () => {
    logger.info('Zustand: Logged out current user');
    set({ currentUser: null, astrologicalProfile: null, activeTab: 'today', onboardingOpen: true });
  },
  
  togglePremium: () => {
    const user = get().currentUser;
    if (user) {
      const updatedUser = { ...user, isPremium: !user.isPremium };
      logger.info(`Zustand: Toggled premium status for ${user.name} to ${updatedUser.isPremium}`);
      set({ currentUser: updatedUser });
      
      // Update in server session if we were using actual fetch APIs,
      // for now it runs reactively in the store
    }
  },
  
  updateBirthDetails: async (name, date, time, place) => {
    logger.info(`Zustand: Updating birth details for ${name}`);
    
    // Compute signs
    const profile = calculateAstrologicalProfile(name, date, time, place);
    
    const updatedUser: UserProfile = {
      id: get().currentUser?.id || 'user_' + Date.now(),
      name,
      birthDate: date,
      birthTime: time,
      birthPlace: place,
      sunSign: profile.sunSign.name,
      moonSign: profile.moonSign.name,
      risingSign: profile.risingSign.name,
      isPremium: get().currentUser?.isPremium || false
    };
    
    set({
      currentUser: updatedUser,
      astrologicalProfile: profile,
      onboardingOpen: false
    });
    
    return updatedUser;
  }
}));
export default useAppStore;
