import { LIMITS } from '../../lib/order';
import { Field } from '../ui/Field';

interface Props {
  /** Odkaz na mapu s výdejními místy (otevře se v nové záložce). */
  mapUrl: string;
  mapLabel: string;
  /** Co zákazník vybírá, např. „AlzaBox“. */
  what: string;
  label: string;
  value: string;
  onChange(value: string): void;
  onBlur?(): void;
  error?: string;
}

/**
 * Výběr výdejního místa přes externí mapu: zákazník si místo najde, zkopíruje adresu a vloží ji sem.
 * Používá se pro AlzaBox a pro Zásilkovnu, dokud není nastavený klíč k jejímu widgetu.
 */
export function MapPickupField({ mapUrl, mapLabel, what, label, value, onChange, onBlur, error }: Props) {
  return (
    <div className="border border-line p-5 sm:p-6">
      <ol className="space-y-2 text-sm leading-relaxed">
        <li>
          <span className="mr-2 font-serif text-accent">1.</span>Otevřete mapu a najděte nejbližší {what}.
        </li>
        <li>
          <span className="mr-2 font-serif text-accent">2.</span>Zkopírujte jeho adresu.
        </li>
        <li>
          <span className="mr-2 font-serif text-accent">3.</span>Vložte ji do řádku níže.
        </li>
      </ol>
      <a
        href={mapUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 flex w-full items-center justify-center border border-accent px-5 py-3 text-accent hover:bg-accent hover:text-paper sm:inline-flex sm:w-auto"
      >
        {mapLabel} ↗
      </a>
      <Field
        label={label}
        placeholder="Budějovická 615/47, Praha 4"
        autoComplete="off"
        maxLength={LIMITS.pickup}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        error={error}
        className="mt-5"
      />
    </div>
  );
}
