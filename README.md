# Everyday Goods

A Next.js product listing page using the [Fake Store API](https://fakestoreapi.com/).

## Prerequisites

- [Git](https://git-scm.com/downloads)
- [Node.js 24 LTS](https://nodejs.org/) and npm (included with Node.js)
- An internet connection to install dependencies and load products from the Fake Store API

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/sperla-dev/product-listing-page.git
   ```

2. Move into the project directory:

   ```bash
   cd product-listing-page
   ```

3. Install the dependencies from the lockfile:

   ```bash
   npm ci
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser. If port 3000 is already in use, use the URL printed in the terminal instead.

No API key or environment variables are required. To stop the server, press `Ctrl+C` in the terminal.

## Other commands

- `npm run lint` checks the code.
- `npm run build` creates a production build.
- `npm start` starts the production build after `npm run build`.

## How it works

Products are fetched once in the browser. Category filtering and progressive display work locally without additional API requests. The Add to cart buttons are presentational; no cart is implemented.

Missing product details are shown as unavailable or uncategorized. Invalid entries are skipped, and incomplete entries are reported in the browser console. A missing product ID gets a temporary key for the current response.

## Rich grid content

Edit `src/lib/grid-content.ts` to change the banner content or its `afterRow` position. Rows follow the responsive grid's column count, and the banner is shown only when there are more matching products after that row. To add another type, extend `RichContent` and register its component in `src/components/ProductGrid.tsx`. Configure responsive column counts using `--columns` in `ProductListing.module.css`.
