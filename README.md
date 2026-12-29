# Campus Plate

**AI meal ideas for students in Taiwan that fit a small budget, a dorm kitchen and their allergies.**

Live site: **https://campus-plate-six.vercel.app/**

Final project for *Introduction to Artificial Intelligence*, National Dong Hwa University (NDHU).
Student: Nguyen Khang Nguyen (411521349).

![Meal cards with photos, prices and the meal check](docs/results-desktop.jpg)

---

## 1. The problem

Students in Taiwan often have NT$150–300 a day for food, a busy timetable and a dorm that only allows a rice cooker (電鍋) or a microwave. Generic recipe sites ignore all three. International students also have to shop in a language they may not read well.

Campus Plate asks a few questions (budget, meals, time, kitchen, where you buy food, allergies, foods you skip) and returns meals you can really cook or buy today, with a price for each part and one shopping list.

## 2. What it does

| Feature | What the student gets |
|---|---|
| One-day planner | Breakfast, lunch and dinner. Each card shows the dish, a photo, the price of its protein, vegetable and staple, cooking time and rough nutrition |
| Replace this meal | Changes only that meal; the AI avoids the old dish and the budget and shopping list update |
| Weekly and monthly plans | 3 to 7 days (or four weeks) with one shopping list |
| Fridge chef | Cooks with what is already in the fridge, typed in or read from a photo |
| Shopping list | Grouped by shop section, cross items out, "I have these" for rice and oil you own, amount used or whole pack price |
| Advisor chat | Knows your plan and allergies, so "make dinner cheaper" still respects them |
| Price table | Every ingredient's shelf price, pack size, shop and date, open for anyone to check |
| Saved and recent menus | Kept on the device; no account needed |
| Optional account | Sign in with Google to have the same saved menus, weekly plans and favorites on every device (needs the Google and database keys, see section 9) |
| Works as an app | Installs from the browser on iPhone, Android and computers (no app store): own icon, full screen, and saved menus, seen photos and the price table open without internet |
| Feedback | A short form (wrong price, strange dish, bug, idea); the site owner reads the messages and simple usage totals after signing in |
| 5 languages | English, Tiếng Việt, 中文（繁體）, Français, Español (interface and AI answers) |

## 3. How the AI works

The main idea: **the AI suggests, and the rules decide.** A language model is good at writing natural, varied meals but bad at arithmetic, prices and strict constraints. So the AI never has the last word.

```mermaid
flowchart LR
  A[Student answers<br/>budget, meals, kitchen,<br/>time, allergies] --> B[Prompt with rules<br/>and the real ingredient list]
  B --> C[AI picks the day's menu<br/>names only, about 5 s]
  C --> D[AI writes each recipe<br/>3 calls in parallel]
  D --> E{Server check<br/>16 rules per meal}
  E -- passes --> G[Server prices every item<br/>from shelf prices,<br/>adds nutrition]
  E -- small problem --> F1[Quick server fix<br/>less meat, more vegetables,<br/>or add a vegetable]
  E -- real problem --> F2[AI rewrites only that meal<br/>kept only if it is better]
  F1 --> E
  F2 --> E
  G --> H[Meal cards, shopping list,<br/>dish photos]
```

![How the AI works, as shown on the site](docs/how-the-ai-works.jpg)

### AI ideas used

| Idea from the course | Where it appears in Campus Plate |
|---|---|
| **Generate and test** | The language model generates meals; a rule-based checker (`api/_check.mjs`) tests each one |
| **Constraint satisfaction** | Budget, allergies, diet, kitchen tools, time limit and portion size must all hold at once |
| **Local search / repair** | A failing meal is rewritten on its own; the new version replaces the old one only if the day scores better (fewer problems, or the same problems and cheaper) |
| **Grounding the model in real data** | The AI only chooses ingredient IDs and grams from a list of 51 real Taiwan ingredients and 19 store items. The server adds up the money, so the AI cannot invent prices |
| **Knowing the model's limits** | The same request can give different answers, so every answer is checked; the checker found problems we then fixed in the rules (see section 6) |
| **Computer vision** | Fridge chef can read a photo of a fridge or shelf and list the food it sees (`api/vision.mjs`) |
| **Generative images** | Each dish gets a photo from an image model; the prompt says how the food must look (fish must look like fish, fruit sits on its own plate) |

### The meal check

Every meal is tested by these rules before the student sees it:

| Code | Meaning |
|---|---|
| `no_items`, `too_small` | No ingredient list, or the portion is too small to be a meal |
| `no_protein`, `no_vegetables`, `no_staple` | A lunch or dinner without protein, vegetables, or rice / noodles / bread |
| `allergy` | Contains a listed allergen (checked in all five languages, with the usual exceptions such as gluten-free soy sauce) |
| `dislike` | Contains a food the student skips |
| `not_vegetarian`, `not_vegan` | Breaks the chosen diet |
| `needs_stove`, `needs_tool`, `needs_cooking` | Needs a stove or appliance the student does not have, or any cooking when "no cooking" was chosen |
| `too_slow` | Takes longer than the time limit |
| `repeat` | Same dish (or the same bought main item) as another meal that day |
| `not_bought` | The student asked for ready-made food but the meal must be cooked |
| `over_budget` | The day costs more than the budget allows |

If a problem is left after the repairs, the card shows it in red instead of hiding it.

### Prices and nutrition

* Shelf prices for 51 ingredients come from PX Mart (全聯), Carrefour (家樂福), Costco and online shops, each with its pack size, shop and date (`api/_ingredients.mjs`). 29 ready-made store items (onigiri, tea eggs, bento, vegan rice balls and so on) come from 7-Eleven's own food list (price, kcal), FamilyMart's food safety site (kcal, protein, allergens, vegetarian type) and, where the shops publish no price, news and shopper reports (`api/_ready.mjs`). An item whose full label is not published is never offered to a student with an allergy. Every week `scripts/update-prices.mjs` reads 7-Eleven's list again: new prices and calories are taken over, and an item missing twice is no longer offered. FamilyMart's site does not accept automatic readers, so its items are checked by hand (last: 29 December 2026).
* Foods outside these tables (kimchi, bell pepper, flour...) use a fixed estimate per kg set by hand in the code. The price the AI writes is never used.
* The server multiplies grams by the unit price, adds NT$3–5 for oil and seasoning, and builds the shopping list with whole pack prices.
* Nutrition is worked out from the grams with the Taiwan FDA food composition database (食藥署 食品營養成分資料集) for 49 of the 51 ingredients; `api/_nutrition.mjs` lists the exact entry of each. Ground beef, Greek yogurt and foods outside the list use the Health Promotion Administration's food exchange table (國健署食物代換表). It is a reference, not a target, and it does not include cooking losses.
* Prices move by themselves between hand checks: vegetables and fruit every week with the Ministry of Agriculture wholesale market, everything else every month with the official retail price index, eggs also with the farm price (section 8).

## 4. Evaluation

Tested on the live site with the real AI, December 2026.

| Test | Result |
|---|---|
| 20 simulated students (budgets NT$150–500, vegetarian and vegan, 8 kinds of allergy, no cooking, ready-made only, 5 languages), 25 December 2026 | All 20 plans returned. **57 of 59 meals passed every rule**; the other 2 (one needed a stove, one needed cooking) were marked in red. **No allergy or diet problem was left** |
| Tight budget, NT$150 a day, cook everything | Days of NT$134, 140 and 168; every lunch and dinner had a protein, vegetables and a staple |
| Tight budget, NT$150 a day, 5-day plan | Average NT$150–154 a day |
| Time for a one-day plan | 11 s on average over those 20 plans, 21 s at most (it depends on how busy the AI service is); the dish names appear after about 5 s |
| Time for a 7-day plan / fridge chef | About 10–18 s / 6–9 s |
| AI cost | About NT$0.2–0.4 for a one-day plan; about US$0.006 per dish photo, made once per dish and cached |
| Accessibility (axe-core, WCAG 2.2 AA) | **0 violations** on phone, home, results and chat, in all 5 languages |
| Phones | Tested on the WebKit engine (the engine of Safari) at iPhone SE, 13 and Pro Max sizes in 5 languages: no errors, nothing off-screen, nothing hidden behind the bottom bar |
| Translations | Every interface text in each language reviewed line by line for natural wording (with AI help); fixed wrong words (for example "dormitorio" means bedroom in Spanish) and inconsistent button names |

Automated tests (in the development workspace, with a fake AI so results are repeatable) cover the meal check, budget repairs, request hedging, the shopping list and page flows.

## 5. Responsible AI, safety and privacy

* **Allergies are strict exclusions**, checked by the server in five languages, not left to the AI. Hidden sources count too (kimchi for fish and shellfish, soy sauce for soy and wheat), and shop food whose content varies, such as rice balls and bentos, is never offered to a student with an allergy. The site still tells students to read labels, because packaged food can change.
* **Food safety**: the AI must cook every raw meat, fish and egg item through and say how; raw chicken in a cold salad is not allowed.
* **No medical advice**: nutrition is shown as a rough reference.
* **The OpenAI key stays on the server** (a Vercel environment variable). It is never in the page or in this repository.
* **Cost limits**: requests only from this site, a cap per visitor and per hour on plans, advisor questions and photos (best effort, kept in each server's memory), photos cached for a year, and a spending limit on the AI account.
* **Privacy**: no account is needed, and without one plans and favorites stay in the browser on the student's own device. With the optional Google sign-in, the site keeps the name, the email and what the student saves; the Allergies box is not saved in the account, no password reaches the site, and Delete account removes everything at once (see `privacy.html`). A fridge photo is read once and not stored.
* **Usage totals without tracking**: the site counts how often each feature is used per day, with no cookie and no visitor id. Feedback messages are kept for up to 12 months and never include the Allergies box.
* **Browser protections** (`vercel.json`): the page may only load scripts from this site, cannot be shown inside another site, and has no access to camera, microphone or location. Inline scripts are still allowed because the whole page is one file.
* **Honest numbers**: prices are labelled as estimates with their date and shop; a meal that still has a problem says so.

## 6. Problems found and how they were fixed

| Problem seen in testing | Fix |
|---|---|
| The AI made tiny meals (one cost NT$5) and guessed prices | Meal rules (protein + vegetables + staple), minimum portions, and server prices from real shelf data |
| Plans could take close to a minute, and sometimes failed when the AI was busy | Menu first, then the three recipes in parallel; a backup request when the AI is slow; small problems fixed by the server without another AI call |
| NT$150 a day went over budget | Per-meal money targets, cheap ingredient choices, smaller meat portions with more vegetables |
| "No cooking" still gave raw meat: all 6 meals of a 3-day plan failed the check | "No cooking" now means ready-made meals from the shop list; students for whom the list has no complete meals (some allergy combinations) get ready-to-eat groceries |
| A convenience store bento passed the check for a student allergic to egg | Items whose content varies are treated as unsafe for any allergy, and the server swaps them |
| Flour was priced at NT$300 a kg because the AI had written that price | Fixed estimates replace every price the AI writes |
| The advisor quoted a different chicken price from the price table | The advisor now answers from the same table |
| A "cold chicken wrap" used raw chicken with no cooking step | Food-safety rule: every raw protein is cooked through |
| In quick mode the AI said "no appliances needed" and then used a pan | Quick mode now tells the AI it is a basic dorm kitchen |
| A steamed fish photo looked like tofu; banana was drawn on top of eggs | The photo prompt describes how each food must look and keeps fruit on its own plate |
| Some screens stayed in Vietnamese after switching language | Every text now goes through the translation table |

## 7. Limitations

* AI answers vary from one request to the next; the check catches rule problems, but taste and creativity vary.
* Prices are estimates from a dated list, not live shop prices. The automatic updates follow national averages, so they cannot see one shop's own price or promotion, and the retail index comes out about a week into the next month. The 19 store items are not updated automatically.
* Ready-made meals with rice and vegetables cost at least about NT$58 each, so "buy everything" cannot fit NT$150 a day; the site says so and suggests cooking.
* New plans need the internet and the AI service (only saved content opens offline); if OpenAI is slow, plans are slow.
* The shop list has few choices without wheat or soy, so those students get simpler plans when they do not cook. FamilyMart publishes no prices, so some of its prices come from news and shopper reports.
* Phone tests used the WebKit engine, not every real iPhone and Android model.

## 8. How prices update by themselves

Shelf prices are checked by hand in `api/_ingredients.mjs`. Every Monday, `.github/workflows/update-prices.yml` runs `scripts/update-prices.mjs`, which reads the Ministry of Agriculture wholesale market data (農產品交易行情, open data) and moves each vegetable and fruit shelf price by 60% of the wholesale change since it was checked (never below 70% or above 180%). The result is written to `api/_live_prices.mjs`, and the price table shows which items follow the market.

The first automatic update ran on 28 December 2026 with real trades for 17 vegetables and fruits. The ministry's site sometimes does not answer servers outside Taiwan (GitHub and Vercel were refused in earlier tests); when it cannot be reached, prices simply stay as they are. To update from a computer in Taiwan, run `npm run prices`, then commit `api/_live_prices.mjs`.

**Meat, eggs, fish, rice, noodles, milk, oil and the rest** follow the consumer price index by item group from the statistics office (主計總處 消費者物價基本分類暨項目群指數, monthly, [dataset 9158](https://data.gov.tw/dataset/9158)). It measures shop prices, so a shelf price moves by the full change since the month it was checked; changes under 3% are ignored. When only the year of a price is known, the average of that year is the starting point.

**Eggs** also follow the daily farm price ([dataset 7536](https://data.gov.tw/dataset/7536)). We compared both series from September 2025 to November 2026: the retail index moved by about half of the farm price change (slope 0.49, r = 0.94), so half is used. Farm prices of pork (r = 0.23) and chicken (r = 0.06) hardly predicted the monthly retail change, so meat uses the retail index only.

## 9. How it is built

```
Browser (index.html: page, styles, 5 languages)
   │  fetch / streamed answers
   ▼
Vercel serverless functions (api/*.mjs): check requests, add rules, call the AI, check and price the answer
   │
   ▼
OpenAI: gpt-4.1-mini (meals, advisor, fridge photos) and gpt-image-2 (dish photos)
```

| File | Role |
|---|---|
| `index.html` | The whole page: planner, cards, shopping list, tools, advisor, translations |
| `manifest.webmanifest`, `sw.js`, `icons/` | The installable app: name, icons, offline copies |
| `api/plan.mjs` | One-day plan and Replace this meal: prompt, parallel AI calls, check, repairs, pricing |
| `api/week.mjs` | Weekly and monthly plans and Fridge chef |
| `api/chat.mjs` | Advisor chat |
| `api/vision.mjs` | Reads a fridge photo |
| `api/dish-image.mjs` | Dish photos (cached at the CDN) |
| `api/auth.mjs`, `api/sync.mjs`, `api/_store.mjs` | Optional Google sign-in, the same saved things on every device, and the account database |
| `api/feedback.mjs` | Feedback messages and daily usage totals (only the owner can read them) |
| `privacy.html` | What is kept, where, and how to delete it (5 languages) |
| `vercel.json`, `robots.txt`, `sitemap.xml` | Security headers; what search engines may read |
| `404.html` | Shown for a wrong address (5 languages) |
| `api/_check.mjs` | The meal check rules |
| `api/_limit.mjs` | Caps on AI requests per visitor and per hour |
| `api/_quality.mjs` | Meal quality and food-safety rules given to the AI |
| `api/_ingredients.mjs`, `api/_ready.mjs` | Ingredient and store-item price tables, nutrition, shopping list |
| `api/ingredients.mjs`, `api/reprice.mjs` | Price table for the page; repricing without an AI call |
| `scripts/update-prices.mjs` | Weekly price update: wholesale market, retail price index, egg farm price |
| `api/_nutrition.mjs` | Nutrition per 100 g from the Taiwan FDA database |
| `server.js`, `app.js`, `style.css` | The first local prototype (kept for history) |

### Run it yourself

1. Fork this repository and import it into Vercel (no build step).
2. Add the environment variable `OPENAI_API_KEY` in the Vercel project settings.
3. Deploy. Without a key the page still loads, and AI features say they are not connected.
4. Optional, for accounts: add Upstash Redis to the project from the Vercel Marketplace (it sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`), create a Google OAuth client of type Web application with the redirect address `https://<your address>/api/auth`, add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, and deploy again. Until all four are set, the sign-in button stays hidden.
5. Optional: set `OWNER_EMAIL` to the Google address that may read the feedback and usage numbers in the account box. Without it nobody can.

## 10. Use of AI tools in this project

I used ChatGPT and Claude as tools throughout this project, and I am stating this openly.

* **My part:** the idea and the problem, the first prototype, the first version of the safety rules, creating the GitHub, Vercel and OpenAI accounts and deploying, testing on my own phone, reporting problems with screenshots, choosing what to build and what not to build, and every final decision (for example going back to my own design when a large AI redesign looked worse).
* **Where AI helped:** most of the code was written by AI assistants from my instructions, including the advisor chat, kitchen tools, Replace this meal, recent menus, the meal check, price research, translations, automated tests and this README. I reviewed the results on the live site and asked for changes until they worked the way I wanted.
* **What I learned:** AI is a fast assistant, but it needs clear goals, small changes one at a time, and a human who tests and decides.

---

Meal ideas are general information, not medical advice. Always check ingredient labels for allergies, and check prices in the shop.
