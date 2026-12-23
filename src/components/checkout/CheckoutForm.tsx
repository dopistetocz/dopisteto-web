import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { site } from '../../data/site';
import { useCart } from '../../features/cart/CartContext';
import { submitOrder } from '../../features/checkout/submitOrder';
import { LIMITS, validateFields, validateOrder, type FieldKey } from '../../lib/order';
import { calcTotals, findShippingMethod, formatCzk, resolveLines } from '../../lib/pricing';
import type { OrderInput } from '../../lib/types';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { MapPickupField } from './MapPickupField';
import { PacketaPicker, type PickupPoint } from './PacketaPicker';

const emptyCustomer: OrderInput['customer'] = { name: '', email: '', phone: '', street: '', city: '', zip: '' };

/** Objednávkový formulář. Stejný pro oba platební režimy, liší se jen poslední krok. */
export function CheckoutForm() {
  const cart = useCart();
  const navigate = useNavigate();
  const isStripe = site.payments.mode === 'stripe';

  const [customer, setCustomer] = useState(emptyCustomer);
  const [shippingMethodId, setShippingMethodId] = useState(site.shipping.methods[0].id);
  const [pickupPoint, setPickupPoint] = useState<PickupPoint | undefined>();
  const [note, setNote] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<FieldKey>>(new Set());

  const lines = resolveLines(cart.items);
  const totals = calcTotals(lines, shippingMethodId);
  const method = findShippingMethod(shippingMethodId);

  const set = (key: keyof OrderInput['customer']) => (e: { target: { value: string } }) =>
    setCustomer((c) => ({ ...c, [key]: e.target.value }));

  const draft: OrderInput = {
    items: cart.items,
    customer,
    shippingMethodId,
    pickupPoint: method?.requiresPickupPoint ? pickupPoint : undefined,
    note,
    termsAccepted,
  };
  const fieldErrors = validateFields(draft);
  /** Chybu u pole ukážeme, až ho zákazník opustí nebo zkusí objednávku odeslat. */
  const err = (k: FieldKey) => (submitted || touched.has(k) ? fieldErrors[k] : undefined);
  const touch = (k: FieldKey) => () => setTouched((t) => new Set(t).add(k));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const input: OrderInput = { ...draft, note: note.trim().slice(0, LIMITS.note) };

    const problems = validateOrder(input);
    if (problems.length) {
      const hasFieldErrors = Object.keys(validateFields(input)).length > 0;
      setErrors(hasFieldErrors ? ['Zkontrolujte prosím červeně označená pole.'] : problems);
      document.querySelector('[aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors([]);
    setSending(true);
    const result = await submitOrder(input);
    setSending(false);

    if (!result.ok) return setErrors(result.errors);
    if (result.external) {
      window.location.assign(result.redirectTo);
    } else {
      cart.clear();
      navigate(result.redirectTo);
    }
  }

  if (lines.length === 0) {
    return (
      <p className="text-lg text-muted">
        Košík je prázdný.{' '}
        <Link to="/" className="text-accent underline underline-offset-4">
          Zpět na deníky
        </Link>
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-14 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="space-y-12">
        <fieldset>
          <legend className="font-serif text-2xl font-bold">Kontaktní údaje</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field
              label="Jméno a příjmení"
              autoComplete="name"
              autoCapitalize="words"
              maxLength={LIMITS.name}
              placeholder="Jana Nováková"
              value={customer.name}
              onChange={set('name')}
              onBlur={touch('name')}
              error={err('name')}
              className="sm:col-span-2"
            />
            <Field
              label="E-mail"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              maxLength={LIMITS.email}
              placeholder="jana@email.cz"
              value={customer.email}
              onChange={set('email')}
              onBlur={touch('email')}
              error={err('email')}
            />
            <Field
              label="Telefon"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={LIMITS.phone}
              placeholder="777 123 456"
              value={customer.phone}
              onChange={set('phone')}
              onBlur={touch('phone')}
              error={err('phone')}
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-2xl font-bold">Doprava</legend>
          <div className="mt-5 border-t border-line">
            {site.shipping.methods.map((m) => (
              <label key={m.id} className="flex cursor-pointer items-center gap-4 border-b border-line py-4">
                <input
                  type="radio"
                  name="shipping"
                  className="h-4 w-4 accent-[var(--accent)]"
                  checked={m.id === shippingMethodId}
                  onChange={() => {
                    setShippingMethodId(m.id);
                    setPickupPoint(undefined);
                  }}
                />
                <span className="grow">{m.name}</span>
                <span className="whitespace-nowrap text-muted">{totals.freeShipping ? 'zdarma' : formatCzk(m.priceCzk)}</span>
              </label>
            ))}
          </div>

          <div className="mt-6">
            {method?.requiresPickupPoint && method.pickupProvider === 'alzabox' ? (
              <MapPickupField
                mapUrl="https://mapy.com/cs/zakladni?q=AlzaBox"
                mapLabel="Otevřít mapu AlzaBoxů"
                what="AlzaBox"
                label="Adresa AlzaBoxu"
                value={pickupPoint?.name ?? ''}
                onChange={(v) => setPickupPoint(v ? { id: '', name: v } : undefined)}
                onBlur={touch('pickup')}
                error={err('pickup')}
              />
            ) : method?.requiresPickupPoint ? (
              <PacketaPicker value={pickupPoint} onChange={setPickupPoint} onBlur={touch('pickup')} error={err('pickup')} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-3">
                <Field label="Ulice a číslo" autoComplete="street-address" maxLength={80} value={customer.street} onChange={set('street')} onBlur={touch('street')} error={err('street')} className="sm:col-span-3" />
                <Field label="Město" autoComplete="address-level2" maxLength={60} value={customer.city} onChange={set('city')} onBlur={touch('city')} error={err('city')} className="sm:col-span-2" />
                <Field label="PSČ" autoComplete="postal-code" inputMode="numeric" maxLength={6} value={customer.zip} onChange={set('zip')} onBlur={touch('zip')} error={err('zip')} />
              </div>
            )}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-2xl font-bold">Poznámka</legend>
          <Field label="Chcete nám něco vzkázat? (nepovinné)" maxLength={LIMITS.note} value={note} onChange={(e) => setNote(e.target.value)} className="mt-5" />
        </fieldset>
      </div>

      <aside className="h-fit border border-line p-6 sm:p-8 md:sticky md:top-24">
        <h2 className="font-serif text-2xl font-bold">Shrnutí</h2>
        <ul className="mt-4 border-t border-line">
          {lines.map((l) => (
            <li key={`${l.slug}-${l.variantId}`} className="flex justify-between gap-4 border-b border-line py-3">
              <span>
                {l.qty}× {l.name} <span className="text-muted">({l.variantName})</span>
              </span>
              <span>{formatCzk(l.lineTotalCzk)}</span>
            </li>
          ))}
          <li className="flex justify-between gap-4 border-b border-line py-3">
            <span>Doprava</span>
            <span>{totals.shippingCzk === 0 ? 'zdarma' : formatCzk(totals.shippingCzk)}</span>
          </li>
        </ul>
        <p className="mt-4 flex items-baseline justify-between">
          <span className="text-lg">Celkem</span>
          <span className="font-serif text-3xl font-bold text-accent">{formatCzk(totals.totalCzk)}</span>
        </p>

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-[var(--accent)]"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
          />
          <span>
            Souhlasím s{' '}
            <Link to="/obchodni-podminky" target="_blank" className="text-accent underline underline-offset-4">
              obchodními podmínkami
            </Link>{' '}
            a beru na vědomí{' '}
            <Link to="/ochrana-osobnich-udaju" target="_blank" className="text-accent underline underline-offset-4">
              zpracování osobních údajů
            </Link>
            .
          </span>
        </label>
        {err('terms') && <p className="mt-2 text-sm text-accent">{err('terms')}</p>}

        {errors.length > 0 && (
          <ul role="alert" className="mt-5 list-disc space-y-1 border-l-2 border-accent pl-8 text-sm text-accent">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        )}

        <Button type="submit" disabled={sending} className="mt-6 w-full">
          {sending ? 'Odesílám…' : isStripe ? 'Zaplatit kartou' : 'Objednat a zaplatit převodem'}
        </Button>
        <p className="mt-3 text-sm text-muted">
          {isStripe
            ? 'Přesměrujeme vás na zabezpečenou platbu Stripe.'
            : 'Po odeslání uvidíte QR kód pro platbu ve své bankovní aplikaci.'}
        </p>
      </aside>
    </form>
  );
}
