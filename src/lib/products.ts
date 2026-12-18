export type Product = {
  id: string;
  title: string;
  price: number | null;
  category: string;
  image: string | null;
  rating: { rate: number | null; count: number | null } | null;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function asText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeProduct(value: unknown, index: number): Product | null {
  const product = asRecord(value);
  if (!product) {
    console.warn(`Skipping invalid product at index ${index}.`);
    return null;
  }

  const rating = asRecord(product.rating);
  const id = asNumber(product.id);
  const title = asText(product.title);
  const category = asText(product.category);
  const price = asNumber(product.price);
  const image = asText(product.image);
  const validImage = image && URL.canParse(image) && ["http:", "https:"].includes(new URL(image).protocol)
    ? image
    : null;
  const rate = asNumber(rating?.rate);
  const count = asNumber(rating?.count);

  const missingFields = [
    id === null && "id",
    !title && "title",
    !category && "category",
    price === null && "price",
    !validImage && "image",
    rate === null && "rating.rate",
    count === null && "rating.count",
  ].filter(Boolean);
  if (missingFields.length) {
    console.warn(`Product at index ${index} has missing or invalid fields: ${missingFields.join(", ")}.`);
  }

  return {
    id: id === null ? `missing:${index}` : `product:${id}`,
    title: title ?? "Untitled product",
    category: category ?? "Uncategorized",
    price,
    image: validImage,
    rating: rate === null && count === null ? null : { rate, count },
  };
}

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch("https://fakestoreapi.com/products", { signal });
  if (!response.ok) throw new Error(`Product request failed (${response.status})`);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("The product service returned an invalid response.");
  }
  const products = data
    .map(normalizeProduct)
    .filter((product): product is Product => product !== null);
  return Array.from(new Map(products.map((product) => [product.id, product])).values());
}
