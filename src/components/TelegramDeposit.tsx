import { useState } from 'react';
import { AlertCircle, ArrowRight, Send, Star } from 'lucide-react';

export const MIN_DEPOSIT_AZN = 2;
// Approximate: 1 Telegram Star ≈ 0.034 AZN (~$0.02). The bot's invoice is the source of truth.
const STARS_PER_AZN = 30;
const botUsername = (import.meta.env.VITE_TELEGRAM_BOT_USERNAME as string | undefined)?.replace(/^@/, '').trim();

export function TelegramDeposit({ balance, onToast }: { balance: string; onToast: (message: string) => void }) {
  const [amount, setAmount] = useState('5');
  const [error, setError] = useState<string | null>(null);
  const numericAmount = Number.parseFloat(amount);
  const validAmount = Number.isFinite(numericAmount) && numericAmount >= MIN_DEPOSIT_AZN && numericAmount <= 5000;
  const stars = validAmount ? Math.ceil(numericAmount * STARS_PER_AZN) : 0;

  const pay = () => {
    if (!validAmount) return setError(`Minimum məbləğ ${MIN_DEPOSIT_AZN} AZN, maksimum 5000 AZN.`);
    if (!botUsername || !/^[A-Za-z0-9_]{5,32}$/.test(botUsername)) return setError('Telegram ödəniş botu hələ qoşulmayıb. VITE_TELEGRAM_BOT_USERNAME dəyişənini əlavə edin.');
    setError(null);
    const cents = Math.round(numericAmount * 100);
    window.open(`https://t.me/${botUsername}?start=deposit_${cents}`, '_blank', 'noopener,noreferrer');
    onToast(`${stars} Star üçün Telegram açıldı · balans təsdiqdən sonra yenilənəcək`);
  };

  return (
    <div className="deposit-content">
      <div className="deposit-balance"><span>Cari balansınız</span><strong>{balance}</strong></div>
      <div className="payment-grid">
        <button type="button" className="selected-method" aria-pressed="true">
          <Send size={23} />
          <span><strong>Telegram Stars</strong><small>Minimum {MIN_DEPOSIT_AZN} AZN · Ani köçürmə</small></span>
          <Star size={16} fill="currentColor" />
        </button>
      </div>
      <label className="amount-label">Məbləğ seçin (AZN)
        <div className="amount-options">
          {[2, 5, 10, 25].map((value) => (
            <button type="button" key={value} className={numericAmount === value ? 'active' : ''} onClick={() => { setAmount(String(value)); setError(null); }}>₼{value}</button>
          ))}
        </div>
      </label>
      <div className="account-form deposit-input">
        <label>Digər məbləğ / Custom amount
          <input type="number" min={MIN_DEPOSIT_AZN} max={5000} step="0.5" value={amount} onChange={(event) => { setAmount(event.target.value); setError(null); }} aria-describedby="stars-estimate" />
        </label>
      </div>
      <p className="stars-estimate" id="stars-estimate"><Star size={14} fill="currentColor" /> {validAmount ? `≈ ${stars} Telegram Stars` : `Minimum ${MIN_DEPOSIT_AZN} AZN`}</p>
      {error && <p className="form-error" role="alert"><AlertCircle size={14} /> {error}</p>}
      <button type="button" className="modal-submit" onClick={pay}>TELEGRAM İLƏ ÖDƏ / PAY WITH STARS <ArrowRight size={17} /></button>
    </div>
  );
}
