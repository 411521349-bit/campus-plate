# Campus Plate

An early student meal-idea prototype for Taiwan. Start with Node.js 18 or newer using `npm start` and open the local address shown in the terminal.

The AI endpoint runs on the server. The current local development setup reads `OPENAI_API_KEY` from the environment or from `.env.local` in the parent directory. Never commit or expose credentials in browser code or a public repository. API usage requires available quota or credits.

This development server listens only on localhost and is not ready for public deployment. A production deployment needs an appropriately protected server, secure secret configuration, abuse and cost controls, and verification. GitHub Pages alone cannot run its server.

Meal ideas are general, not medical advice. Ingredients and cross-contact must be independently verified for allergies. Prices are not verified and users should check local prices.

## Vegetable and fruit prices

Shelf prices are checked by hand in `api/_ingredients.mjs`. Every Monday, `.github/workflows/update-prices.yml` runs `scripts/update-prices.mjs`, which reads the Ministry of Agriculture wholesale market data (農產品交易行情, open data) and moves each vegetable and fruit shelf price by 60% of the wholesale change since it was checked (never below 70% or above 180%). The result is written to `api/_live_prices.mjs`, and the price table shows which items follow the market.

The ministry's site may not answer servers outside Taiwan. When it cannot be reached, prices simply stay as they are. To update from a computer in Taiwan, run `npm run prices`, then commit `api/_live_prices.mjs`.
