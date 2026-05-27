export interface ZodiacSignDetails {
  name: string;
  glyph: string;
  dateRange: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  quality: 'Cardinal' | 'Fixed' | 'Mutable';
  rulingPlanet: string;
  color: string;
  number: string;
  stone: string;
  day: string;
  description: string;
}

export const ZODIAC_SIGNS: ZodiacSignDetails[] = [
  {
    name: 'Aries',
    glyph: '♈',
    dateRange: 'Mar 21 - Apr 19',
    element: 'Fire',
    quality: 'Cardinal',
    rulingPlanet: 'Mars',
    color: 'Bright Red',
    number: '1, 9',
    stone: 'Diamond',
    day: 'Tuesday',
    description: 'Pioneering, bold, and courageous. You lead with action and passion, always ready to start new journeys.'
  },
  {
    name: 'Taurus',
    glyph: '♉',
    dateRange: 'Apr 20 - May 20',
    element: 'Earth',
    quality: 'Fixed',
    rulingPlanet: 'Venus',
    color: 'Forest Green',
    number: '2, 6',
    stone: 'Emerald',
    day: 'Friday',
    description: 'Grounded, patient, and appreciative of beauty. You build stable foundations and value comfort and security.'
  },
  {
    name: 'Gemini',
    glyph: '♊',
    dateRange: 'May 21 - Jun 20',
    element: 'Air',
    quality: 'Mutable',
    rulingPlanet: 'Mercury',
    color: 'Bright Yellow',
    number: '5, 7',
    stone: 'Agate',
    day: 'Wednesday',
    description: 'Curious, versatile, and expressive. You love to learn, share ideas, and connect with people.'
  },
  {
    name: 'Cancer',
    glyph: '♋',
    dateRange: 'Jun 21 - Jul 22',
    element: 'Water',
    quality: 'Cardinal',
    rulingPlanet: 'Moon',
    color: 'Silver/White',
    number: '2, 7',
    stone: 'Pearl',
    day: 'Monday',
    description: 'Intuitive, nurturing, and protective. You feel deeply and are closely connected to home, family, and memory.'
  },
  {
    name: 'Leo',
    glyph: '♌',
    dateRange: 'Jul 23 - Aug 22',
    element: 'Fire',
    quality: 'Fixed',
    rulingPlanet: 'Sun',
    color: 'Gold/Orange',
    number: '1, 4',
    stone: 'Ruby',
    day: 'Sunday',
    description: 'Radiant, proud, and generous. You shine in the spotlight, express yourself with drama, and support others warmly.'
  },
  {
    name: 'Virgo',
    glyph: '♍',
    dateRange: 'Aug 23 - Sep 22',
    element: 'Earth',
    quality: 'Mutable',
    rulingPlanet: 'Mercury',
    color: 'Navy Blue/Grey',
    number: '3, 5',
    stone: 'Sapphire',
    day: 'Wednesday',
    description: 'Analytical, helpful, and precise. You find beauty in the details and seek to improve yourself and the world.'
  },
  {
    name: 'Libra',
    glyph: '♎',
    dateRange: 'Sep 23 - Oct 22',
    element: 'Air',
    quality: 'Cardinal',
    rulingPlanet: 'Venus',
    color: 'Rose Pink/Pastel Blue',
    number: '6, 9',
    stone: 'Opal',
    day: 'Friday',
    description: 'Harmonious, diplomatic, and artistic. You seek balance in all relationships and appreciate aesthetic design.'
  },
  {
    name: 'Scorpio',
    glyph: '♏',
    dateRange: 'Oct 23 - Nov 21',
    element: 'Water',
    quality: 'Fixed',
    rulingPlanet: 'Pluto/Mars',
    color: 'Deep Burgundy',
    number: '8, 11',
    stone: 'Obsidian',
    day: 'Tuesday',
    description: 'Passionate, magnetic, and transformative. You seek deep truths under the surface, showing intense strength and focus.'
  },
  {
    name: 'Sagittarius',
    glyph: '♐',
    dateRange: 'Nov 22 - Dec 21',
    element: 'Fire',
    quality: 'Mutable',
    rulingPlanet: 'Jupiter',
    color: 'Royal Purple',
    number: '3, 12',
    stone: 'Topaz',
    day: 'Thursday',
    description: 'Optimistic, adventurous, and philosophical. You seek truth, wisdom, and freedom, exploring new horizons.'
  },
  {
    name: 'Capricorn',
    glyph: '♑',
    dateRange: 'Dec 22 - Jan 19',
    element: 'Earth',
    quality: 'Cardinal',
    rulingPlanet: 'Saturn',
    color: 'Charcoal Black',
    number: '4, 8',
    stone: 'Garnet',
    day: 'Saturday',
    description: 'Disciplined, ambitious, and practical. You scale great heights step-by-step, valuing tradition and hard work.'
  },
  {
    name: 'Aquarius',
    glyph: '♒',
    dateRange: 'Jan 20 - Feb 18',
    element: 'Air',
    quality: 'Fixed',
    rulingPlanet: 'Uranus/Saturn',
    color: 'Electric Blue',
    number: '4, 22',
    stone: 'Amethyst',
    day: 'Saturday',
    description: 'Original, humanitarian, and intellectual. You look to the future, value individuality, and support progress.'
  },
  {
    name: 'Pisces',
    glyph: '♓',
    dateRange: 'Feb 19 - Mar 20',
    element: 'Water',
    quality: 'Mutable',
    rulingPlanet: 'Neptune/Jupiter',
    color: 'Sea Green/Aqua',
    number: '3, 7',
    stone: 'Aquamarine',
    day: 'Thursday',
    description: 'Empathetic, artistic, and dreamy. You feel connected to the spiritual, moving with flow and infinite imagination.'
  }
];

export interface PlanetPlacement {
  planet: string;
  sign: string;
  glyph: string;
  degree: number;
  house: number;
  description: string;
}

export interface AstrologicalProfile {
  sunSign: ZodiacSignDetails;
  moonSign: ZodiacSignDetails;
  risingSign: ZodiacSignDetails;
  sunDegree: number;
  moonDegree: number;
  risingDegree: number;
  placements: PlanetPlacement[];
  loveScore: number;
  careerScore: number;
  healthScore: number;
  financeScore: number;
}

// Helper to find sign index from longitude
function getSignIndexFromLongitude(longitude: number): number {
  return Math.floor((longitude % 360) / 30);
}

// Calculate Sun Sign based on month & day
export function getSunSign(date: Date): { sign: ZodiacSignDetails; degree: number; index: number } {
  const month = date.getMonth() + 1; // 1-indexed
  const day = date.getDate();

  let index = 0;
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) index = 0; // Aries
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) index = 1; // Taurus
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) index = 2; // Gemini
  else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) index = 3; // Cancer
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) index = 4; // Leo
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) index = 5; // Virgo
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) index = 6; // Libra
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) index = 7; // Scorpio
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) index = 8; // Sagittarius
  else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) index = 9; // Capricorn
  else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) index = 10; // Aquarius
  else index = 11; // Pisces

  // Approximate degree in sign
  const daysInSign = 30; // Average
  let dayOfSign = 15; // default
  if (day >= 21) dayOfSign = day - 21;
  else dayOfSign = day + 9;
  const degree = Math.round((dayOfSign / daysInSign) * 30);

  return { sign: ZODIAC_SIGNS[index], degree: Math.max(1, Math.min(29, degree)), index };
}

// Approximate Moon Sign based on reference epoch
export function getMoonSign(date: Date): { sign: ZodiacSignDetails; degree: number; index: number } {
  // Epoch: Jan 1, 2000 (Moon Longitude ~213.9 degrees)
  const epoch = new Date('2000-01-01T00:00:00Z');
  const diffTime = date.getTime() - epoch.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  // Moon average sidereal cycle is 27.32166 days.
  // Daily motion ~13.176358 degrees
  const initialLong = 213.9;
  let currentLong = (initialLong + diffDays * 13.176358) % 360;
  if (currentLong < 0) currentLong += 360;

  const index = getSignIndexFromLongitude(currentLong);
  const degree = Math.round(currentLong % 30);

  return { sign: ZODIAC_SIGNS[index], degree: Math.max(1, Math.min(29, degree)), index };
}

// Approximate Rising Sign based on Sun sign and birth time
export function getRisingSign(sunIndex: number, timeStr: string): { sign: ZodiacSignDetails; degree: number; index: number } {
  // Parse timeStr in "HH:MM" (24h)
  const parts = timeStr.split(':');
  const hours = parts[0] ? parseInt(parts[0]) : 12;
  const minutes = parts[1] ? parseInt(parts[1]) : 0;
  
  const birthHour = hours + minutes / 60;
  
  // Assume sunrise is at 06:00 AM on average
  const sunriseHour = 6.0;
  
  // Earth rotates 15 degrees per hour, 1 sign (30 degrees) every 2 hours.
  let hourDiff = birthHour - sunriseHour;
  if (hourDiff < 0) hourDiff += 24;
  
  // Sign moves 1 sign every 2 hours.
  const signShift = Math.floor(hourDiff / 2);
  const index = (sunIndex + signShift) % 12;
  
  // Degree is how far into that 2-hour window we are (0-30 degrees)
  const remainingMinutes = (hourDiff % 2) * 60; // 0 to 120 minutes
  const degree = Math.round((remainingMinutes / 120) * 30);

  return { sign: ZODIAC_SIGNS[index], degree: Math.max(1, Math.min(29, degree)), index };
}

// Calculate the full Astrological Profile
export function calculateAstrologicalProfile(
  name: string,
  birthDate: string, // YYYY-MM-DD
  birthTime: string, // HH:MM
  birthPlace: string
): AstrologicalProfile {
  const dateObj = new Date(`${birthDate}T${birthTime}:00`);
  
  const sun = getSunSign(dateObj);
  const moon = getMoonSign(dateObj);
  const rising = getRisingSign(sun.index, birthTime);

  // Generate planetary placements based on orbital periods from Jan 1, 2000
  const epoch = new Date('2000-01-01T00:00:00Z');
  const diffDays = (dateObj.getTime() - epoch.getTime()) / (1000 * 60 * 60 * 24);

  // Planet average periods and initial positions
  const planetsDef = [
    { name: 'Mercury', glyph: '☿', period: 87.97, initLong: 250, desc: 'Rules intelligence, communication, and analytical thinking.' },
    { name: 'Venus', glyph: '♀', period: 224.7, initLong: 220, desc: 'Rules love, beauty, values, and artistic expression.' },
    { name: 'Mars', glyph: '♂', period: 686.98, initLong: 320, desc: 'Rules action, drive, physical energy, and assertiveness.' },
    { name: 'Jupiter', glyph: '♃', period: 4332.59, initLong: 25, desc: 'Rules growth, expansion, good fortune, and philosophy.' },
    { name: 'Saturn', glyph: '♄', period: 10759.22, initLong: 42, desc: 'Rules discipline, structure, responsibility, and career lessons.' },
    { name: 'Uranus', glyph: '♅', period: 30687.15, initLong: 315, desc: 'Rules innovation, rebellion, sudden change, and individuality.' },
    { name: 'Neptune', glyph: '♆', period: 60190.03, initLong: 303, desc: 'Rules intuition, dreams, spiritual connection, and illusion.' }
  ];

  const placements: PlanetPlacement[] = [
    {
      planet: 'Sun',
      sign: sun.sign.name,
      glyph: '☉',
      degree: sun.degree,
      house: 1, // Sun is in 1st house in native coordinates for simplicity or custom calculations
      description: 'Represents your core ego, identity, and main life force energy.'
    },
    {
      planet: 'Moon',
      sign: moon.sign.name,
      glyph: '☽',
      degree: moon.degree,
      house: 8, // Represent deep emotional house
      description: 'Represents your subconscious mind, emotional reactions, and what makes you feel secure.'
    }
  ];

  // Assign houses based on Rising Sign
  // If Rising is 1st house, then each sign represents 1 house (Equal House system)
  // House index of a planet = (Planet Sign Index - Rising Sign Index + 12) % 12 + 1
  
  planetsDef.forEach((p, idx) => {
    let long = (p.initLong + diffDays * (360 / p.period)) % 360;
    if (long < 0) long += 360;
    const signIdx = getSignIndexFromLongitude(long);
    const signObj = ZODIAC_SIGNS[signIdx];
    const degree = Math.round(long % 30);
    const house = ((signIdx - rising.index + 12) % 12) + 1;

    placements.push({
      planet: p.name,
      sign: signObj.name,
      glyph: p.glyph,
      degree: Math.max(1, Math.min(29, degree)),
      house,
      description: p.desc
    });
  });

  // Calculate scores based on placements or zodiac indices (somewhat deterministic but looking varied)
  const loveScore = Math.round(70 + ((sun.index + moon.index) % 31));
  const careerScore = Math.round(65 + ((sun.index + rising.index) % 36));
  const healthScore = Math.round(60 + ((moon.index + rising.index) % 41));
  const financeScore = Math.round(55 + ((sun.index * 3 + rising.index * 7) % 46));

  return {
    sunSign: sun.sign,
    moonSign: moon.sign,
    risingSign: rising.sign,
    sunDegree: sun.degree,
    moonDegree: moon.degree,
    risingDegree: rising.degree,
    placements,
    loveScore,
    careerScore,
    healthScore,
    financeScore
  };
}

// Generate Today's Reading text
export function getDailyReadingText(sunName: string, moonName: string): string {
  const readings: Record<string, string> = {
    'Scorpio': 'The Moon in Pisces amplifies your already considerable intuition today. What lies beneath the surface is yours to perceive — trust the undercurrent you sense in conversations and silences alike. A long-held tension reaches its natural resolution toward evening.',
    'Aries': 'Your ruling planet Mars is sparking a wave of creative ambition. Don’t hold back from taking the initiative on a project you have been putting off. The cosmic alignments suggest swift rewards for those bold enough to act.',
    'Taurus': 'A peaceful grounding energy surrounds you today. Connect with nature or focus on slow, deliberate work. Financial insights will emerge if you review your long-term goals rather than looking for quick gains.',
    'Gemini': 'Your mental speed is unmatched today, but be careful not to scatter your energy. Focus on one major task instead of juggling five. A message from a distance brings interesting opportunities.',
    'Cancer': 'You are feeling highly protective of your energy and home. Take time to recharge. Lunar currents are highlighting your intuitive abilities; let your feelings guide your decision making today.',
    'Leo': 'Your solar charm is shining bright today. Your charisma is high, making it a perfect day for presentations, networking, or speaking your mind. Others are naturally drawn to your leadership and positive outlook.',
    'Virgo': 'Focus on organization and optimization today. Your ability to spot small details will save the day on a project at work. Avoid self-criticism and focus instead on practical improvements.',
    'Libra': 'Harmonious transits are smoothing over any relationship bumps. It is a wonderful day to collaborate, compromise, and appreciate the finer things. A creative idea holds significant promise.',
    'Sagittarius': 'Your desire for adventure is heightened. Expand your horizons through reading, planning a trip, or engaging in deep philosophical discussions. Seek truth above all else today.',
    'Capricorn': 'A disciplined, pragmatic focus is helping you smash your targets today. Professional ambitions are highly favored. Keep climbing steadily; your dedication is noticed by key influencers.',
    'Aquarius': 'Your unique insights and humanitarian goals are highlighted. Think outside the box and propose innovative solutions. Connecting with a group or community will bring mutual benefits.',
    'Pisces': 'You are swimming in a sea of intense imagination and spiritual flow. Artistic pursuits and deep meditation are highly favored. Your dreams might hold key messages tonight.'
  };

  return readings[sunName] || `The cosmic energies today are aligning in your favor. Trust the flow and let your inner guide direct your choices. A beautiful alignment between your Sun sign and the current moon phase indicates a period of harmony.`;
}

// Generate Compatibility Match details
export function getCompatibilityDetails(signA: string, signB: string) {
  const indexA = ZODIAC_SIGNS.findIndex(s => s.name === signA);
  const indexB = ZODIAC_SIGNS.findIndex(s => s.name === signB);
  
  if (indexA === -1 || indexB === -1) {
    return {
      overallScore: 75,
      emotional: 70,
      intellect: 80,
      physical: 75,
      values: 75,
      description: 'A promising connection that has potential with effort and open communication.'
    };
  }

  const sA = ZODIAC_SIGNS[indexA];
  const sB = ZODIAC_SIGNS[indexB];

  // Logic: same element gets very high scores, compatible elements (Fire+Air, Earth+Water) get high scores
  let baseScore = 70;
  if (sA.element === sB.element) {
    baseScore = 88;
  } else if (
    (sA.element === 'Fire' && sB.element === 'Air') ||
    (sA.element === 'Air' && sB.element === 'Fire') ||
    (sA.element === 'Earth' && sB.element === 'Water') ||
    (sA.element === 'Water' && sB.element === 'Earth')
  ) {
    baseScore = 83;
  } else {
    // Incompatible elements (e.g. Fire+Water, Air+Earth)
    baseScore = 65;
  }

  // Add deterministic variations based on names
  const overallScore = Math.max(50, Math.min(99, baseScore + ((indexA * 3 + indexB * 7) % 11)));
  const emotional = Math.max(50, Math.min(99, overallScore + (sA.element === 'Water' || sB.element === 'Water' ? 5 : -4)));
  const intellect = Math.max(50, Math.min(99, overallScore + (sA.element === 'Air' || sB.element === 'Air' ? 7 : -3)));
  const physical = Math.max(50, Math.min(99, overallScore + (sA.element === 'Fire' || sB.element === 'Fire' ? 6 : -5)));
  const values = Math.max(50, Math.min(99, overallScore + (sA.element === 'Earth' || sB.element === 'Earth' ? 5 : -4)));

  let desc = '';
  if (overallScore >= 85) {
    desc = `A profound pairing. ${signA} and ${signB} share deep emotional understanding and an instinctive appreciation of each other's unspoken needs. They feed each other's passions and inspire personal transformation, creating a durable bond built on mutual respect and shared dreams.`;
  } else if (overallScore >= 75) {
    desc = `A dynamic and stimulating matchup. ${signA} and ${signB} challenge each other to grow and explore new dimensions. While they may have different approaches to life, their mental connection is strong, and their differences often feel complementary rather than contradictory.`;
  } else {
    desc = `A connection that requires patience and growth. ${signA} and ${signB} operate on different wavelengths, which can lead to misunderstandings if they don't explicitly express their needs. However, if both are willing to learn from the other's distinct perspective, they can form a highly rewarding and balanced partnership.`;
  }

  return {
    overallScore,
    emotional,
    intellect,
    physical,
    values,
    description: desc
  };
}
