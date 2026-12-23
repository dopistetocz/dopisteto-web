import type { Variant } from '../../lib/types';

interface Props {
  variants: Variant[];
  selectedId: string;
  onSelect(id: string): void;
}

/** Výběr barvy obálky. Po kliknutí se přebarví celý web. */
export function VariantPicker({ variants, selectedId, onSelect }: Props) {
  if (variants.length < 2) return null;

  return (
    <fieldset>
      <legend className="text-sm text-muted">Barva obálky</legend>
      <div className="mt-2 flex flex-wrap gap-3">
        {variants.map((v) => {
          const selected = v.id === selectedId;
          return (
            <button
              key={v.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(v.id)}
              className={`flex items-center gap-2 border px-3 py-2 text-sm ${
                selected ? 'border-accent text-ink' : 'border-line text-muted hover:border-muted'
              }`}
            >
              <span
                className="h-4 w-4 rounded-full"
                style={{ background: v.colors.accent, boxShadow: `0 0 0 2px ${v.colors.paper}, 0 0 0 3px ${v.colors.accent}` }}
              />
              {v.name}
              {!v.inStock && <span className="text-muted">(připravujeme)</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
