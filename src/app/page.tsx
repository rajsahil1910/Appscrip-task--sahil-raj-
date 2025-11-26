import Script from 'next/script';
import ProductGallery from '@/components/plp/ProductGallery';
import type { Product } from '@/types/product';
import styles from './page.module.css';

export const revalidate = 0; // you can keep this or change as needed

async function fetchWithTimeout(url: string, options: RequestInit = {}, ms = 6000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

async function getProducts(): Promise<{ products: Product[]; loadError: boolean }> {
  const url = 'https://fakestoreapi.com/products';
  try {
    const response = await fetchWithTimeout(url, {
      // Server-side fetch options for Next.js app router
      cache: 'no-store',
      // if you want ISR or tagging, configure next options; example below kept as original
      next: { tags: ['products'] },
    }, 8000); // 8s timeout

    // If fetch aborted, this will throw and jump to catch
    if (!response.ok) {
      // Log server-side diagnostic info (status + url)
      // In production, replace console.error with structured logger or Sentry
      console.error(`[getProducts] products API returned status`, response.status, 'url:', url);
      return { products: [], loadError: true };
    }

    // Defensive: ensure JSON parse errors are caught
    const data = await response.json();
    if (!Array.isArray(data)) {
      console.error('[getProducts] unexpected products payload shape', { url, got: typeof data });
      return { products: [], loadError: true };
    }

    return { products: data as Product[], loadError: false };
  } catch (err: any) {
    // Network, timeout, or parse error ends up here
    console.error('[getProducts] failed to load products', err?.message ?? err, { url });
    return { products: [], loadError: true };
  }
}

export default async function HomePage() {
  const { products, loadError } = await getProducts();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Appscrip curated accessories',
    description:
      'Discover minimal accessories, premium leather goods and contemporary homeware inspired by the Appscrip design task.',
    hasPart: products.map((product) => ({
      '@type': 'Product',
      name: product.title,
      image: product.image,
      description: product.description,
      sku: `SKU-${product.id}`,
      brand: { '@type': 'Brand', name: 'Appscrip Collective' },
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: product.price, availability: 'https://schema.org/InStock' },
      aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating.rate, reviewCount: product.rating.count },
    })),
  };

  return (
    <>
      <Script id="collection-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className={styles.page}>
        {loadError && (
          <div role="status" style={{ background: '#ffefef', padding: '12px', borderRadius: 6, margin: '12px 0' }}>
            Unable to load products right now. Showing a limited view — try reloading. (If this persists, check server logs.)
          </div>
        )}

        <div className={styles.announcement}>Free worldwide delivery over $150 · New arrivals drop every Friday</div>


        <header className={styles.header}>
          <div className={styles.logo} aria-label="Appscrip minimalist logo">
            LOGO
          </div>
          <nav className={styles.nav} aria-label="Primary navigation">
            <a href="#new">New in</a>
            <a href="#bags">Bags</a>
            <a href="#shoes">Shoes</a>
            <a href="#home">Homeware</a>
            <a href="#stories">Stories</a>
          </nav>
          <div className={styles.headerActions}>
            <button type="button">Search</button>
            <button type="button">Account</button>
            <button type="button">Bag (2)</button>
          </div>
        </header>

        <section className={styles.hero}>
          <p className={styles.heroBadge}>Appscrip Exclusive</p>
          <h1 className={styles.heroTitle}>Discover our products</h1>
          <p className={styles.heroSubtitle}>
            Elevated silhouettes, thoughtful materials and tactile finishes. Built with SSR and powered by
            Fakestore API.
          </p>
          <div className={styles.heroStats}>
            <div>
              <p className={styles.statValue}>48h</p>
              <p className={styles.statLabel}>Express Dispatch</p>
            </div>
            <div>
              <p className={styles.statValue}>4.8</p>
              <p className={styles.statLabel}>Average Rating</p>
            </div>
            <div>
              <p className={styles.statValue}>24/7</p>
              <p className={styles.statLabel}>Concierge</p>
            </div>
          </div>
        </section>
     <section className={styles.gallerySection}>
          <ProductGallery products={products} />
        </section>

        <section className={styles.newsletter}>
          <div>
            <p className={styles.heroBadge}>Stay in the loop</p>
            <h2>Weekly drops, styling stories & restock alerts.</h2>
            <p className={styles.heroSubtitle}>
              Our headless Next.js stack keeps subscribers first in line. Zero spam, just beautiful things.
            </p>
          </div>
          <form className={styles.newsletterForm}>
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input id="email" type="email" placeholder="your@email.com" required />
            <button type="submit">Sign me up</button>
          </form>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerColumns}>
            <div>
              <p className={styles.logo}>LOGO</p>
              <p className={styles.footerCopy}>
                Built for the Appscrip assessment using Next.js, SSR and the Fakestore API.
              </p>
            </div>
            <div>
              <p className={styles.footerHeading}>Customer Care</p>
              <ul>
                <li>
                  <a href="#shipping">Shipping & Returns</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.footerHeading}>Follow us</p>
              <ul>
                <li>
                  <a href="https://instagram.com" rel="noreferrer">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://pinterest.com" rel="noreferrer">
                    Pinterest
                  </a>
                </li>
                <li>
                  <a href="https://youtube.com" rel="noreferrer">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>© {new Date().getFullYear()} Appscrip Task Demo</p>
            <div className={styles.footerBadges}>
              <span>PCI</span>
              <span>SSL</span>
              <span>Netlify Ready</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
