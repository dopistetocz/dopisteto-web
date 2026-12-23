interface Props {
  value: number;
  onChange(value: number): void;
  max?: number;
}

/** Hodnocení hvězdičkami – v deníku se vybarvují pastelkou, tady kliknutím. */
export function Stars({ value, onChange, max = 6 }: Props) {
  return (
    <div className="flex gap-1" role="group" aria-label="Naše hodnocení">
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n === value ? 0 : n)}
          aria-label={`${n} z ${max}`}
          aria-pressed={n <= value}
          className="p-0.5 text-accent"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill={n <= value ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17.1 6.6 20l1.1-6.1-4.5-4.3 6.1-.8z" />
          </svg>
        </button>
      ))}
    </div>
  );
}
