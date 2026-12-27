# Amazon Clone

**[Live demo](https://rushi-3333.github.io/Rushi-Protfolio/demos/store/amazon.html)** · Filter 42 products, select quantities, compare shipping costs and place a simulated order. Recent orders stay in this browser. No payments are processed.

A static, front-end Amazon-style e-commerce demo. Browse products, add items to the cart, choose delivery options, and see an order summary—all without a backend.

## Features

- **Product listing** – Grid of products with image, name, rating, price, and “Add to Cart”
- **Cart** – Add/remove items; cart count in header; cart persisted in `localStorage`
- **Checkout** – Review order, change delivery options, see live payment summary (items, shipping, tax, total)
- **“Added to cart” feedback** – Brief message above the button when you add an item
- **Orders & Tracking** – Browser-local order history and a sample tracking page

## Tech Stack

- **HTML / CSS** – Responsive layout, Roboto font
- **JavaScript (ES modules)** – No framework; `type="module"` scripts
- **Data** – In-code product list and delivery options; cart in `localStorage`

## Project Structure

```
amazon-project/
├── amazon.html          # Home page (product grid)
├── checkout.html         # Checkout (order + payment summary)
├── orders.html          # Orders history (static)
├── tracking.html        # Package tracking (static)
├── package.json         # npm start → serves the site
├── scripts/
│   ├── amazon.js        # Product grid, add-to-cart, cart count
│   ├── checkout.js      # Loads order summary + payment summary
│   ├── checkout/
│   │   ├── orderSummary.js   # Cart items, delivery options, delete
│   │   └── paymentSummary.js # Totals, tax, “Place order”
│   └── utils/
│       └── money.js     # formatCurrency (cents → dollars)
├── data/
│   ├── cart.js          # Cart state, add/remove/update, localStorage
│   ├── products.js      # Product list + getProduct()
│   └── deliveryOptions.js
├── styles/
│   ├── shared/         # general.css, amazon-header.css
│   └── pages/           # amazon, checkout, orders, tracking
├── backend/
│   └── products.json    # JSON product data (optional)
└── tests/               # Jasmine tests (money, cart, order summary)
```

## How to Run

The app uses **ES modules**, so it must be served over HTTP (opening `amazon.html` via `file://` will not load the scripts).

1. **From the project root:**

   ```bash
   npm start
   ```

   Or without installing anything:

   ```bash
   npx serve .
   ```

2. **In your browser** open the URL shown (e.g. `http://localhost:3000`) and go to:

   - **Home:** `http://localhost:3000/amazon.html`
   - **Checkout:** use the “Cart” link in the header or open `checkout.html`
   - **Orders / Tracking:** use the header links or `orders.html` / `tracking.html`

## Testing

Jasmine is used for unit tests. Open in a browser (via the same server):

- **`tests/tests.html`** – Runs money, cart, and order-summary specs.

## License

MIT (or as specified in the repo).

