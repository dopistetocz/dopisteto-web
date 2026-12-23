import { CheckoutForm } from '../components/checkout/CheckoutForm';

export function Checkout() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <h1 className="font-serif text-6xl italic text-accent">Objednávka</h1>
      <div className="mt-12">
        <CheckoutForm />
      </div>
    </section>
  );
}
