# Storefront

[Open amazon-project](https://rushi-storefront.vercel.app/) · Guest orders are saved to Atlas. There is no charge or delivery.

Search products, edit quantities and compare delivery costs. Guest orders use an HttpOnly cookie. The Node API calculates prices using its own catalog, stores orders in MongoDB and restricts history to the same browser. Clearing the cookie removes access to that history. No account or seed is needed.

## Setup

Use Node 22. Run `npm ci`. Copy .env.example to .env and set MONGO_URI to a dedicated database user URI ending in /rushi_storefront. Run `npm run build` and `npm start`. Open http://127.0.0.1:3000. Do not use a static file server for checkout.

## Deploy and verify

Import the root on Vercel, configure MONGO_URI privately, run npm run build and publish dist. Redeploy after any environment update. Check price recalculation, order history after a restart, cancellation and separation between guests. Inspect /api/orders on the deployed origin. There is no payment capture or automatic fulfilment. A placed order is a request for review.
