export type MatchStatus = 'live' | 'upcoming';

export type Match = {
  id: number;
  home: string;
  away: string;
  homeCode: string;
  awayCode: string;
  league: League;
  status: MatchStatus;
  kickoff: number;
  minute?: number;
  score?: [number, number];
  odds: string[];
  marketsCount: number;
};

export const leagues = ['Premier League', 'Champions League', 'La Liga', 'Bundesliga', 'Azerbaijan Premier League'] as const;
export type League = (typeof leagues)[number];

const HOUR = 60 * 60 * 1000;

function atTime(dayOffset: number, hours: number, minutes: number) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hours, minutes, 0, 0);
  return date.getTime();
}

function upcomingToday(hours: number, minutes: number) {
  const kickoff = atTime(0, hours, minutes);
  return kickoff > Date.now() ? kickoff : Date.now() + 2 * HOUR;
}

export function teamCode(name: string) {
  const cleaned = name.replace(/[^\p{L}\p{N} ]/gu, '').trim();
  const words = cleaned.split(/\s+/).filter((word) => word.length > 2);
  if (words.length >= 2) return (words[0][0] + words[1].slice(0, 2)).toUpperCase();
  return cleaned.slice(0, 3).toUpperCase();
}

// Odds order: 1, X, 2, Under 2.5 (ALT), Over 2.5 (ÜST), BTTS Yes (HƏM), BTTS No (YOX)
export const initialMatches: Match[] = [
  { id: 1, home: 'Arsenal', away: 'Tottenham', homeCode: 'ARS', awayCode: 'TOT', league: 'Premier League', status: 'live', kickoff: Date.now() - 67 * 60 * 1000, minute: 67, score: [2, 1], odds: ['1.22', '5.60', '13.00', '2.05', '1.72', '1.55', '2.35'], marketsCount: 96 },
  { id: 2, home: 'Real Madrid', away: 'Manchester City', homeCode: 'RMA', awayCode: 'MCI', league: 'Champions League', status: 'live', kickoff: Date.now() - 34 * 60 * 1000, minute: 34, score: [0, 0], odds: ['2.60', '2.95', '3.10', '1.62', '2.25', '1.98', '1.78'], marketsCount: 124 },
  { id: 3, home: 'Qarabağ', away: 'Neftçi', homeCode: 'QAR', awayCode: 'NEF', league: 'Azerbaijan Premier League', status: 'live', kickoff: Date.now() - 52 * 60 * 1000, minute: 52, score: [1, 0], odds: ['1.30', '4.75', '9.50', '1.90', '1.85', '2.40', '1.52'], marketsCount: 64 },
  { id: 4, home: 'Bayer Leverkusen', away: 'Borussia Dortmund', homeCode: 'B04', awayCode: 'BVB', league: 'Bundesliga', status: 'live', kickoff: Date.now() - 18 * 60 * 1000, minute: 18, score: [1, 1], odds: ['2.15', '3.60', '3.30', '3.40', '1.30', '1.25', '3.70'], marketsCount: 110 },
  { id: 5, home: 'Liverpool', away: 'Chelsea', homeCode: 'LIV', awayCode: 'CHE', league: 'Premier League', status: 'upcoming', kickoff: upcomingToday(20, 0), odds: ['1.78', '4.00', '4.20', '2.30', '1.62', '1.57', '2.30'], marketsCount: 158 },
  { id: 6, home: 'FC Barcelona', away: 'Atlético Madrid', homeCode: 'BAR', awayCode: 'ATM', league: 'La Liga', status: 'upcoming', kickoff: upcomingToday(22, 0), odds: ['1.85', '3.75', '4.10', '1.95', '1.85', '1.72', '2.05'], marketsCount: 146 },
  { id: 7, home: 'Bayern München', away: 'Inter', homeCode: 'BAY', awayCode: 'INT', league: 'Champions League', status: 'upcoming', kickoff: upcomingToday(23, 0), odds: ['1.70', '4.10', '4.60', '2.25', '1.65', '1.60', '2.25'], marketsCount: 162 },
  { id: 8, home: 'Sabah', away: 'Zirə', homeCode: 'SAB', awayCode: 'ZİR', league: 'Azerbaijan Premier League', status: 'upcoming', kickoff: upcomingToday(19, 0), odds: ['1.95', '3.30', '3.80', '1.68', '2.10', '1.95', '1.80'], marketsCount: 58 },
  { id: 9, home: 'Manchester United', away: 'Newcastle United', homeCode: 'MUN', awayCode: 'NEW', league: 'Premier League', status: 'upcoming', kickoff: atTime(1, 17, 30), odds: ['2.45', '3.50', '2.80', '2.10', '1.75', '1.62', '2.20'], marketsCount: 150 },
  { id: 10, home: 'Real Sociedad', away: 'Sevilla', homeCode: 'RSO', awayCode: 'SEV', league: 'La Liga', status: 'upcoming', kickoff: atTime(1, 20, 0), odds: ['2.05', '3.30', '3.75', '1.62', '2.25', '1.98', '1.78'], marketsCount: 118 },
  { id: 11, home: 'RB Leipzig', away: 'VfB Stuttgart', homeCode: 'RBL', awayCode: 'VFB', league: 'Bundesliga', status: 'upcoming', kickoff: atTime(1, 18, 30), odds: ['1.92', '3.90', '3.60', '2.55', '1.50', '1.45', '2.65'], marketsCount: 128 },
  { id: 12, home: 'Turan Tovuz', away: 'Sumqayıt', homeCode: 'TUR', awayCode: 'SUM', league: 'Azerbaijan Premier League', status: 'upcoming', kickoff: atTime(1, 16, 0), odds: ['2.20', '3.10', '3.30', '1.58', '2.30', '2.05', '1.72'], marketsCount: 52 },
  { id: 13, home: 'Paris Saint-Germain', away: 'Arsenal', homeCode: 'PSG', awayCode: 'ARS', league: 'Champions League', status: 'upcoming', kickoff: atTime(2, 23, 0), odds: ['2.30', '3.60', '2.95', '2.15', '1.70', '1.58', '2.25'], marketsCount: 166 },
  { id: 14, home: 'Real Betis', away: 'Villarreal', homeCode: 'BET', awayCode: 'VIL', league: 'La Liga', status: 'upcoming', kickoff: atTime(2, 21, 0), odds: ['2.25', '3.45', '3.05', '1.95', '1.85', '1.68', '2.10'], marketsCount: 112 },
];

export function kickoffLabel(match: Match) {
  if (match.status === 'live') return `${match.minute ?? 0}'`;
  const date = new Date(match.kickoff);
  const today = new Date();
  const dayDiff = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date(today).setHours(0, 0, 0, 0)) / (24 * HOUR));
  const time = date.toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit', hour12: false });
  if (dayDiff === 0) return 'Bu gün ' + time;
  if (dayDiff === 1) return 'Sabah ' + time;
  return date.toLocaleDateString('az-AZ', { day: '2-digit', month: '2-digit' }) + ' ' + time;
}

export function dayOffset(match: Match) {
  const start = new Date().setHours(0, 0, 0, 0);
  const day = new Date(match.kickoff).setHours(0, 0, 0, 0);
  return Math.round((day - start) / (24 * HOUR));
}

function drift(value: string) {
  const next = Number.parseFloat(value) * (1 + (Math.random() - 0.5) * 0.06);
  return Math.min(100, Math.max(1.01, next)).toFixed(2);
}

export function tickLiveMatches(matches: Match[]) {
  return matches.map((match) => {
    if (match.status !== 'live') return match;
    const minute = Math.min(90, Math.floor((Date.now() - match.kickoff) / 60000));
    return { ...match, minute, odds: match.odds.map(drift) };
  });
}
