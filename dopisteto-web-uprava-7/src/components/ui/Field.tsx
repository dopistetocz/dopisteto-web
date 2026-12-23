import { useId, type InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/** Textové pole s popiskem. Vypadá jako linka v deníku. */
export function Field({ label, hint, error, className = '', ...rest }: Props) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm text-muted">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        className={`mt-1 w-full border-0 border-b bg-transparent py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none ${error ? 'border-accent' : 'border-line'}`}
        {...rest}
      />
      {error && <p className="mt-1 text-sm text-accent">{error}</p>}
      {hint && !error && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}
