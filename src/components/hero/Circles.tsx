/** Dva protnuté kruhy z obálky deníku. S animate se při načtení přiblíží k sobě. */
export function Circles({ animate = false, className = '' }: { animate?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 300 210" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="105"
        cy="105"
        r="100"
        stroke="currentColor"
        strokeWidth="1"
        className={animate ? 'circle-left' : undefined}
      />
      <circle
        cx="195"
        cy="105"
        r="100"
        stroke="currentColor"
        strokeWidth="1"
        className={animate ? 'circle-right' : undefined}
      />
    </svg>
  );
}
