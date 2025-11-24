'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import styles from './product-gallery.module.css';
import type { Product } from '@/types/product';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

type ProductGalleryProps = {
  products: Product[];
};

const sortLabel: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Top Rated',
};

const ProductGallery = ({ products }: ProductGalleryProps) => {
  const categories = useMemo(
    () => ['all', ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  const maxPrice = useMemo(
    () => Math.ceil(Math.max(...products.map((product) => product.price))),
    [products],
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceCap, setPriceCap] = useState<number>(maxPrice);
  const [selectedSort, setSelectedSort] = useState<SortOption>('featured');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price <= priceCap + 0.001;
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase().trim());
      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [products, selectedCategory, priceCap, searchTerm]);

  const sortedProducts = useMemo(() => {
    if (selectedSort === 'featured') {
      return filteredProducts;
    }

    const list = [...filteredProducts];

    if (selectedSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'rating') {
      list.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return list;
  }, [filteredProducts, selectedSort]);

  return (
    <div className={styles.gallery}>
      <aside className={styles.sidebar} aria-label="Filters">
        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>Search</p>
          <input
            className={styles.searchInput}
            placeholder="Search product name"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            type="search"
            aria-label="Search products"
          />
        </div>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>Categories</p>
          <div className={styles.chipGroup}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`${styles.chip} ${category === selectedCategory ? styles.chipActive : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'All' : category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>Max price: ${priceCap}</p>
          <input
            className={styles.slider}
            aria-label="Maximum price"
            type="range"
            min={0}
            max={maxPrice}
            value={priceCap}
            onChange={(event) => setPriceCap(Number(event.target.value))}
          />
          <div className={styles.sliderScale}>
            <span>$0</span>
            <span>${maxPrice}</span>
          </div>
        </div>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>Sort by</p>
          <select
            aria-label="Sort products"
            className={styles.select}
            value={selectedSort}
            onChange={(event) => setSelectedSort(event.target.value as SortOption)}
          >
            {Object.entries(sortLabel).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <section className={styles.content} aria-live="polite">
        <header className={styles.toolbar}>
          <div>
            <p className={styles.toolbarEyebrow}>Recommended</p>
            <h2 className={styles.toolbarTitle}>Modern essentials curated by our buyers</h2>
          </div>
          <p className={styles.resultCount}>
            Showing <strong>{sortedProducts.length}</strong> of {products.length} products
          </p>
        </header>

        <div className={styles.grid}>
          {sortedProducts.map((product) => (
            <article key={product.id} className={styles.card}>
              <div className={styles.cardMedia}>
                <Image
                  src={product.image}
                  alt={`${product.title} product photo`}
                  width={320}
                  height={320}
                  loading="lazy"
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardCategory}>{product.category}</p>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <div className={styles.cardMeta}>
                  <span className={styles.cardPrice}>${product.price.toFixed(2)}</span>
                  <span className={styles.cardRating} aria-label={`Rated ${product.rating.rate} out of 5`}>
                    ★ {product.rating.rate.toFixed(1)}
                    <span className={styles.cardRatingCount}>({product.rating.count})</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductGallery;

