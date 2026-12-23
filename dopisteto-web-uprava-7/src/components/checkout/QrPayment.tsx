import { QRCodeSVG } from 'qrcode.react';
import { site } from '../../data/site';
import { formatCzk } from '../../lib/pricing';
import type { OrderConfirmation } from '../../lib/types';

/** Platební údaje a QR kód (formát SPAYD), který přečte každá česká bankovní aplikace. */
export function QrPayment({ order }: { order: OrderConfirmation }) {
  const { bank, dueDays } = site.payments;

  return (
    <div className="grid gap-8 border border-line p-6 sm:grid-cols-[auto_1fr] sm:p-8">
      {order.spayd ? (
        <div className="h-fit w-fit bg-white p-4">
          <QRCodeSVG value={order.spayd} size={184} level="M" />
        </div>
      ) : (
        <p className="max-w-[14rem] text-sm text-muted">
          QR kód se zobrazí, až bude v nastavení obchodu doplněný IBAN. Platební údaje vám pošleme e-mailem.
        </p>
      )}

      <dl className="space-y-3">
        <div>
          <dt className="text-sm text-muted">Částka</dt>
          <dd className="font-serif text-3xl font-bold text-accent">{formatCzk(order.totalCzk)}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Číslo účtu</dt>
          <dd className="text-lg">{bank.accountDisplay || bank.iban || 'pošleme e-mailem'}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Variabilní symbol</dt>
          <dd className="text-lg">{order.orderNumber}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Splatnost</dt>
          <dd>{dueDays} dní od objednávky</dd>
        </div>
      </dl>
    </div>
  );
}
