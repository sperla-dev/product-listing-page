"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gridContent } from "@/lib/grid-content";
import { fetchProducts, type Product } from "@/lib/products";
import ProductGrid from "./ProductGrid";
import styles from "./ProductListing.module.css";

const PAGE_SIZE = 8;

export default function ProductListing() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [category, setCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Could not load products:", error);
        setStatus("error");
      });
    return () => controller.abort();
  }, [attempt]);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products],
  );
  const filteredProducts = useMemo(
    () => category ? products.filter((product) => product.category === category) : products,
    [products, category],
  );
  const hasMore = visibleCount < filteredProducts.length;
  const loadMore = useCallback(() => setVisibleCount((count) => count + PAGE_SIZE), []);

  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadMore();
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasMore, loadMore, visibleCount, category]);

  function changeCategory(value: string) {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
  }

  function retry() {
    setStatus("loading");
    setAttempt((value) => value + 1);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="Everyday Goods home">
            <span className={styles.brandMark} aria-hidden="true">e.</span>
            <span>everyday<span className={styles.brandLight}>goods</span></span>
          </Link>
          <span className={styles.headerNote}>A little more everyday.</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.breadcrumb}>Home <span>/</span> Shop all</div>
        <section className={styles.intro} aria-labelledby="page-title">
          <div>
            <p className={styles.eyebrow}>THE EVERYDAY EDIT</p>
            <h1 id="page-title">Find your everyday.</h1>
            <p className={styles.introText}>Good things, all in one place. Explore our collection of everyday favorites.</p>
          </div>
          <div className={styles.introDecoration} aria-hidden="true">good<br />finds<span>.</span></div>
        </section>

        <section className={styles.collection} aria-labelledby="collection-title">
          <div className={styles.collectionHeading}>
            <div>
              <p className={styles.eyebrow}>A LITTLE BIT OF EVERYTHING</p>
              <h2 id="collection-title">Shop the collection</h2>
            </div>
            {status === "ready" && <p className={styles.productCount}>{filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}</p>}
          </div>
          <div className={styles.toolbar}>
            <div className={styles.filter}>
              <label htmlFor="category">Category</label>
              <select id="category" value={category} onChange={(event) => changeCategory(event.target.value)} disabled={status !== "ready"}>
                <option value="">All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              {category && <button type="button" className={styles.clearButton} onClick={() => changeCategory("")}>Clear filter</button>}
            </div>
            <p className={styles.toolbarNote}>Thoughtfully picked, just for you.</p>
          </div>

          {status === "loading" && <div className={styles.state} role="status">Loading products...</div>}
          {status === "error" && (
            <div className={styles.state} role="alert">
              <p>Sorry, we couldn&apos;t load products. Please try again.</p>
              <button type="button" className={styles.retryButton} onClick={retry}>Try again</button>
            </div>
          )}
          {status === "ready" && filteredProducts.length === 0 && (
            <div className={styles.state}>
              <p>No products found{category ? " in this category" : ""}.</p>
              {category && <button type="button" className={styles.retryButton} onClick={() => changeCategory("")}>Clear filter</button>}
            </div>
          )}
          {status === "ready" && filteredProducts.length > 0 && (
            <>
              <ProductGrid products={filteredProducts.slice(0, visibleCount)} total={filteredProducts.length} content={gridContent} />
              {hasMore ? (
                <div ref={sentinel} className={styles.loadMore}>
                  <button type="button" onClick={loadMore}>Load more products</button>
                </div>
              ) : (
                <p className={styles.endMessage}>You&apos;ve seen all {filteredProducts.length} products.</p>
              )}
            </>
          )}
        </section>
      </main>
      <footer className={styles.footer}>
        <span>everyday goods <span aria-hidden="true">✳</span></span>
        <p>A little more everyday.</p>
      </footer>
    </div>
  );
}
