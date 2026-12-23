import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/cart/CartDrawer';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { legalDocs } from './content/legal';
import { Checkout } from './pages/Checkout';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { ProductPage } from './pages/ProductPage';
import { ThankYou } from './pages/ThankYou';

/** Při přechodu na jinou stránku odroluje nahoru (nebo na #kotvu). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/denik/:slug" element={<ProductPage />} />
          <Route path="/objednavka" element={<Checkout />} />
          <Route path="/dekujeme" element={<ThankYou />} />
          {legalDocs.map((doc) => (
            <Route key={doc.slug} path={`/${doc.slug}`} element={<Legal doc={doc} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
