import Image from "next/image";
import type { Product } from "@/lib/products";
import styles from "./ProductListing.module.css";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 25vw, (min-width: 700px) 33vw, 50vw"
            className={styles.productImage}
          />
        ) : (
          <span className={styles.imagePlaceholder}>Image unavailable</span>
        )}
      </div>
      <div className={styles.cardBody}>
        <p className={styles.cardCategory}>{product.category}</p>
        <h3 className={styles.productTitle}>{product.title}</h3>
        <div className={styles.rating}>
          {product.rating?.rate != null ? (
            <>
              <span aria-hidden="true" className={styles.star}>★</span>
              <span aria-label={`${product.rating.rate} out of 5 stars`}>{product.rating.rate.toFixed(1)}</span>
            </>
          ) : (
            <span>Rating unavailable</span>
          )}
          {product.rating?.count != null && (
            <span className={styles.reviewCount} aria-label={`${product.rating.count} reviews`}>
              ({product.rating.count})
            </span>
          )}
        </div>
        <div className={styles.cardFooter}>
          <span className={styles.price}>
            {product.price == null ? "Price unavailable" : currency.format(product.price)}
          </span>
          <button
            type="button"
            className={styles.cartButton}
            aria-label={`Add ${product.title} to cart`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
