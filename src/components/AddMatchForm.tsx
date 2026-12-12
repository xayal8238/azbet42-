import { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { leagues, teamCode, type League, type Match, type MatchStatus } from '../data/matches';

const oddFields = [
  { key: 'home', label: '1' },
  { key: 'draw', label: 'X' },
  { key: 'away', label: '2' },
  { key: 'under', label: 'ALT 2.5' },
  { key: 'over', label: 'ÜST 2.5' },
  { key: 'bttsYes', label: 'HƏM' },
  { key: 'bttsNo', label: 'YOX' },
] as const;
type OddKey = (typeof oddFields)[number]['key'];

function defaultKickoff() {
  const date = new Date(Date.now() + 3 * 60 * 60 * 1000);
  date.setMinutes(0, 0, 0);
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function AddMatchForm({ onAdd }: { onAdd: (match: Match) => void }) {
  const [home, setHome] = useState('');
  const [away, setAway] = useState('');
  const [league, setLeague] = useState<League>('Premier League');
  const [status, setStatus] = useState<MatchStatus>('upcoming');
  const [kickoff, setKickoff] = useState(defaultKickoff);
  const [minute, setMinute] = useState('1');
  const [homeScore, setHomeScore] = useState('0');
  const [awayScore, setAwayScore] = useState('0');
  const [odds, setOdds] = useState<Record<OddKey, string>>({ home: '2.10', draw: '3.40', away: '3.20', under: '1.85', over: '1.95', bttsYes: '1.80', bttsNo: '1.95' });
  const [error, setError] = useState<string | null>(null);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const homeName = home.trim();
    const awayName = away.trim();
    if (!homeName || !awayName) return setError('Hər iki komandanın adını daxil edin.');
    if (homeName.toLowerCase() === awayName.toLowerCase()) return setError('Komandalar fərqli olmalıdır.');
    const parsedOdds = oddFields.map(({ key }) => Number.parseFloat(odds[key]));
    if (parsedOdds.some((odd) => !Number.isFinite(odd) || odd < 1.01 || odd > 100)) return setError('Əmsallar 1.01 ilə 100 arasında olmalıdır.');

    let kickoffTime = Date.now();
    let liveMinute: number | undefined;
    let score: [number, number] | undefined;
    if (status === 'upcoming') {
      kickoffTime = new Date(kickoff).getTime();
      if (!Number.isFinite(kickoffTime) || kickoffTime < Date.now()) return setError('Başlama vaxtı gələcəkdə olmalıdır.');
    } else {
      liveMinute = Number.parseInt(minute, 10);
      const scores = [Number.parseInt(homeScore, 10), Number.parseInt(awayScore, 10)];
      if (!Number.isInteger(liveMinute) || liveMinute < 1 || liveMinute > 90) return setError('Dəqiqə 1 ilə 90 arasında olmalıdır.');
      if (scores.some((value) => !Number.isInteger(value) || value < 0 || value > 20)) return setError('Hesab 0 ilə 20 arasında olmalıdır.');
      kickoffTime = Date.now() - liveMinute * 60000;
      score = [scores[0], scores[1]];
    }

    onAdd({
      id: Date.now(),
      home: homeName,
      away: awayName,
      homeCode: teamCode(homeName),
      awayCode: teamCode(awayName),
      league,
      status,
      kickoff: kickoffTime,
      minute: liveMinute,
      score,
      odds: parsedOdds.map((odd) => odd.toFixed(2)),
      marketsCount: 40 + Math.floor(Math.random() * 80),
    });
  };

  return (
    <form className="account-form add-match-form" onSubmit={submit} noValidate>
      <div className="form-pair">
        <label>Ev sahibi / Home<input value={home} onChange={(event) => setHome(event.target.value)} placeholder="Qarabağ" maxLength={40} required /></label>
        <label>Qonaq / Away<input value={away} onChange={(event) => setAway(event.target.value)} placeholder="Neftçi" maxLength={40} required /></label>
      </div>
      <div className="form-pair">
        <label>Liqa / League
          <select value={league} onChange={(event) => setLeague(event.target.value as League)}>
            {leagues.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label>Status
          <select value={status} onChange={(event) => setStatus(event.target.value as MatchStatus)}>
            <option value="upcoming">Gələcək / Upcoming</option>
            <option value="live">Canlı / Live</option>
          </select>
        </label>
      </div>
      {status === 'upcoming' ? (
        <label>Başlama vaxtı / Kick-off<input type="datetime-local" value={kickoff} onChange={(event) => setKickoff(event.target.value)} required /></label>
      ) : (
        <div className="form-trio">
          <label>Dəqiqə / Minute<input type="number" min="1" max="90" value={minute} onChange={(event) => setMinute(event.target.value)} /></label>
          <label>Ev qolları<input type="number" min="0" max="20" value={homeScore} onChange={(event) => setHomeScore(event.target.value)} /></label>
          <label>Qonaq qolları<input type="number" min="0" max="20" value={awayScore} onChange={(event) => setAwayScore(event.target.value)} /></label>
        </div>
      )}
      <fieldset className="odds-fieldset">
        <legend>Əmsallar / Odds · 1X2 · Alt/Üst 2.5 · Qol-Qol</legend>
        <div className="odds-inputs">
          {oddFields.map(({ key, label }) => (
            <label key={key}>{label}
              <input type="number" inputMode="decimal" step="0.01" min="1.01" max="100" value={odds[key]} onChange={(event) => setOdds((current) => ({ ...current, [key]: event.target.value }))} aria-label={'Əmsal ' + label} />
            </label>
          ))}
        </div>
      </fieldset>
      {error && <p className="form-error" role="alert"><AlertCircle size={14} /> {error}</p>}
      <button className="modal-submit" type="submit">MATÇ ƏLAVƏ ET / ADD MATCH <ArrowRight size={17} /></button>
    </form>
  );
}
