const TONES = {
  neutral: 'bg-cream-200 text-ink-soft border border-ink-line',
  gold: 'bg-warm-gold/15 text-warm-brown border border-warm-gold/30',
  green: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  red: 'bg-red-50 text-red-700 border border-red-200',
  blue: 'bg-sky-50 text-sky-800 border border-sky-200',
  amber: 'bg-amber-50 text-amber-800 border border-amber-200',
  rose: 'bg-rose-50 text-rose-800 border border-rose-200',
  dark: 'bg-noir text-cream-50 border border-noir',
};

export default function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium leading-5 ${TONES[tone] || TONES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

export const TIER_TONES = {
  sweet: 'green',
  premium: 'blue',
  excellente: 'amber',
  elite: 'rose',
};
