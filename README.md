# Campus Plate

An early student meal-idea prototype for Taiwan. Start with Node.js 18 or newer using `npm start` and open the local address shown in the terminal.

The AI endpoint runs on the server. The current local development setup reads `OPENAI_API_KEY` from the environment or from `.env.local` in the parent directory. Never commit or expose credentials in browser code or a public repository. API usage requires available quota or credits.

This development server listens only on localhost and is not ready for public deployment. A production deployment needs an appropriately protected server, secure secret configuration, abuse and cost controls, and verification. GitHub Pages alone cannot run its server.

Meal ideas are general, not medical advice. Ingredients and cross-contact must be independently verified for allergies. Prices are not verified and users should check local prices.
