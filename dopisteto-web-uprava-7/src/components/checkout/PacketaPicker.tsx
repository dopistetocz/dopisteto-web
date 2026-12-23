import { useState } from 'react';
import { Button } from '../ui/Button';
import { MapPickupField } from './MapPickupField';

const WIDGET_URL = 'https://widget.packeta.com/v6/www/js/library.js';
const API_KEY = import.meta.env.VITE_PACKETA_API_KEY;

export interface PickupPoint {
  id: string;
  name: string;
}

interface Props {
  value: PickupPoint | undefined;
  onChange(point: PickupPoint | undefined): void;
  onBlur?(): void;
  error?: string;
}

function loadWidget(): Promise<void> {
  if (window.Packeta) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = WIDGET_URL;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Widget Zásilkovny se nenačetl.'));
    document.head.appendChild(script);
  });
}

/**
 * Výběr výdejního místa / Z-BOXu přes oficiální widget Zásilkovny.
 * Bez klíče VITE_PACKETA_API_KEY (nebo když se widget nenačte) se zobrazí textové pole.
 */
export function PacketaPicker({ value, onChange, onBlur, error }: Props) {
  const [fallback, setFallback] = useState(!API_KEY);

  async function openWidget() {
    try {
      await loadWidget();
      window.Packeta!.Widget.pick(
        API_KEY!,
        (point) => {
          if (!point) return;
          const address = [point.street, point.zip, point.city].filter(Boolean).join(', ');
          onChange({ id: String(point.id), name: address ? `${point.name} (${address})` : point.name });
        },
        { country: 'cz', language: 'cs' },
      );
    } catch {
      setFallback(true);
    }
  }

  if (fallback) {
    return (
      <MapPickupField
        mapUrl="https://mapy.com/cs/zakladni?q=Z%C3%A1silkovna"
        mapLabel="Otevřít mapu Zásilkovny"
        what="výdejní místo nebo Z-BOX"
        label="Adresa výdejního místa nebo Z-BOXu"
        value={value?.name ?? ''}
        onChange={(v) => onChange(v ? { id: '', name: v } : undefined)}
        onBlur={onBlur}
        error={error}
      />
    );
  }

  return (
    <div>
      {value ? (
        <p className="border-l-2 border-accent pl-4">{value.name}</p>
      ) : (
        <p className="text-muted">Zatím není vybrané žádné místo.</p>
      )}
      <Button variant="outline" className="mt-3 w-full sm:w-auto" onClick={openWidget}>
        {value ? 'Změnit výdejní místo' : 'Vybrat výdejní místo na mapě'}
      </Button>
      {error && !value && <p className="mt-2 text-sm text-accent">{error}</p>}
    </div>
  );
}
