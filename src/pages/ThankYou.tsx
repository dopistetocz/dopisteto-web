import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { QrPayment } from '../components/checkout/QrPayment';
import { buttonClass } from '../components/ui/Button';
import { site } from '../data/site';
import { useCart } from '../features/cart/CartContext';
import { LAST_ORDER_KEY } from '../features/checkout/submitOrder';
import type { OrderConfirmation } from '../lib/types';

function loadLastOrder(): OrderConfirmation | null {
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? (JSON.parse(raw) as OrderConfirmation) : null;
  } catch {
    return null;
  }
}

/** Stránka po odeslání objednávky. Zvládá oba režimy: QR platbu i návrat ze Stripe. */
export function ThankYou() {
  const [params] = useSearchParams();
  const paidByCard = params.has('session_id');
  const [order] = useState(loadLastOrder);
  const { clear } = useCart();

  // Po návratu ze Stripe je zaplaceno, košík se může vyprázdnit.
  useEffect(() => {
    if (paidByCard) clear();
  }, [paidByCard, clear]);

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 sm:px-10">
      <h1 className="font-serif text-6xl italic text-accent">Děkujeme</h1>

      {paidByCard && (
        <p className="mt-6 text-lg leading-relaxed">
          Platba proběhla a objednávku jsme přijali. Potvrzení vám posíláme e-mailem a deník odešleme do dvou
          pracovních dnů.
        </p>
      )}

      {!paidByCard && order && (
        <>
          <p className="mt-6 text-lg leading-relaxed">
            Objednávku č. {order.orderNumber} jsme přijali. Zaplaťte ji prosím převodem, nejsnáz naskenováním QR
            kódu v bankovní aplikaci. Jakmile platba dorazí, deník odešleme.
          </p>
          <div className="mt-8">
            <QrPayment order={order} />
          </div>
          <p className="mt-6 text-muted">
            {order.emailSent
              ? 'Stejné údaje jsme vám poslali e-mailem.'
              : `Potvrzovací e-mail se nepodařilo odeslat. Platební údaje si prosím uložte; kdyby cokoli, napište na ${site.contact.email}.`}
          </p>
        </>
      )}

      {!paidByCard && !order && (
        <p className="mt-6 text-lg leading-relaxed">
          Tady se po objednání zobrazí platební údaje. Pokud jste objednávku právě odeslali a nic nevidíte, napište
          na {site.contact.email}.
        </p>
      )}

      <Link to="/" className={buttonClass('outline', 'mt-10')}>
        Zpět na deníky
      </Link>
    </section>
  );
}
