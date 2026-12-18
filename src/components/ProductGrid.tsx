"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import type { RichContent } from "@/lib/grid-content";
import ProductCard from "./ProductCard";
import styles from "./ProductListing.module.css";

function Banner({ content }: { content: RichContent }) {
  return (
    <aside className={styles.banner}>
      <span className={styles.bannerEyebrow}>{content.eyebrow}</span>
      <h3>{content.title}</h3>
      <p>{content.description}</p>
    </aside>
  );
}

const richComponents = { banner: Banner };

export default function ProductGrid({
  products,
  total,
  content,
}: {
  products: Product[];
  total: number;
  content: RichContent[];
}) {
  const grid = useRef<HTMLDivElement | null>(null);
  const [columns, setColumns] = useState(2);

  useLayoutEffect(() => {
    const node = grid.current;
    if (!node) return;
    const measure = () => {
      const columnCount = Number(
        getComputedStyle(node).getPropertyValue("--columns"),
      );
      if (Number.isInteger(columnCount) && columnCount > 0) {
        setColumns(columnCount);
      } else {
        console.error("Invalid grid column count:", columnCount);
      }
    };

    measure();
    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(node);
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={grid} className={styles.grid}>
      {products.map((product, index) => (
        <Fragment key={product.id}>
          <ProductCard product={product} />
          {content
            .filter(
              (item) =>
                item.afterRow * columns === index + 1 && index + 1 < total,
            )
            .map((item) => {
              const Component = richComponents[item.type];
              return <Component key={item.id} content={item} />;
            })}
        </Fragment>
      ))}
    </div>
  );
}
