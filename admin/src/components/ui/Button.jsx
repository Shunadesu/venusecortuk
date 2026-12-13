const VARIANTS = {
  primary:
    'bg-noir text-cream-50 border border-noir hover:bg-noir-light focus-visible:ring-noir/30',
  gold:
    'bg-warm-gold text-noir border border-warm-gold hover:bg-warm-amber focus-visible:ring-warm-gold/40',
  outline:
    'bg-white text-ink border border-ink-line hover:border-ink-muted/60 hover:bg-cream-100 focus-visible:ring-warm-gold/20',
  ghost:
    'bg-transparent text-ink-soft border border-transparent hover:bg-cream-200 focus-visible:ring-warm-gold/20',
  danger:
    'bg-white text-red-700 border border-red-200 hover:bg-red-50 focus-visible:ring-red-300',
};

const SIZES = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2',
};

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50';
  return (
    <Tag className={`${base} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
