import { Link } from 'react-router-dom';
import { legalDocs } from '../../content/legal';
import { site } from '../../data/site';

/** Patička s povinnými údaji o provozovateli. Vše se bere ze src/data/site.ts. */
export function Footer() {
  const { seller, contact, brand } = site;

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 text-sm sm:px-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl italic text-accent">{brand.name}</p>
          <p className="mt-2 text-muted">{brand.claim}</p>
        </div>

        <div className="leading-relaxed text-muted">
          <p className="text-ink">Provozovatel</p>
          {/* Údaje o provozovateli jsou v obchodních podmínkách (zákonná povinnost). */}
          <p>
            Provozovatele najdete v{' '}
            <a href="/obchodni-podminky" className="underline underline-offset-4 hover:text-accent">
              obchodních podmínkách
            </a>
            .
          </p>
          <p>{seller.vatPayer ? 'Plátce DPH.' : 'Neplátce DPH.'}</p>
        </div>

        <div className="leading-relaxed">
          <p>
            <a href={`mailto:${contact.email}`} className="text-accent underline underline-offset-4">
              {contact.email}
            </a>
          </p>
          {contact.instagram && (
            <p>
              <a href={contact.instagram} className="hover:text-accent">
                Instagram
              </a>
            </p>
          )}
          <ul className="mt-4 space-y-1">
            {legalDocs.map((doc) => (
              <li key={doc.slug}>
                <Link to={`/${doc.slug}`} className="hover:text-accent">
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
