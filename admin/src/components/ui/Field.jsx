import { forwardRef } from 'react';

const Field = forwardRef(function Field({ label, hint, error, className = '', id, ...props }, ref) {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <input ref={ref} id={inputId} className={`field ${error ? 'border-red-300' : ''}`} {...props} />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
});

export default Field;

export function Select({ label, hint, className = '', id, children, ...props }) {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <select id={inputId} className="field" {...props}>
        {children}
      </select>
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

export function Textarea({ label, hint, className = '', id, rows = 4, ...props }) {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <textarea id={inputId} rows={rows} className="field resize-y" {...props} />
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

export function Checkbox({ label, className = '', ...props }) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2 text-sm text-ink-soft ${className}`}>
      <input type="checkbox" {...props} />
      {label}
    </label>
  );
}
