import { Link } from 'react-router-dom';
import { buttonClass } from '../components/ui/Button';

export function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 sm:px-10">
      <h1 className="font-serif text-6xl italic text-accent">Tahle strana v deníku chybí</h1>
      <p className="mt-6 text-lg">Adresa neexistuje nebo se změnila.</p>
      <Link to="/" className={buttonClass('solid', 'mt-8')}>
        Zpět na hlavní stránku
      </Link>
    </section>
  );
}
