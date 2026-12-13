export default function Card({ className = '', children, ...props }) {
  return (
    <div className={`rounded-xl border border-ink-line bg-white shadow-card ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-4 border-b border-ink-line px-5 py-4 ${className}`}>
      <div className="min-w-0">
        <h2 className="font-serif text-lg leading-tight text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ className = '', children }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>;
}
