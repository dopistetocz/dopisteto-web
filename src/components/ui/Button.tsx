import type { ButtonHTMLAttributes } from 'react';

type Variant = 'solid' | 'outline';

/** Třídy tlačítka – dají se použít i na <Link> nebo <a>. */
export function buttonClass(variant: Variant = 'solid', extra = ''): string {
  const base =
    'inline-flex items-center justify-center px-6 py-3 font-sans text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';
  const look =
    variant === 'solid'
      ? 'bg-accent text-paper hover:bg-ink'
      : 'border border-accent text-accent hover:bg-accent hover:text-paper';
  return `${base} ${look} ${extra}`;
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = 'solid', className = '', type = 'button', ...rest }: Props) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}
