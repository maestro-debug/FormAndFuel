# Form & Fuel: integrated content release

Preview: extract the archive and open `site/index.html`. The `site/` folder is the complete public website, not a partial update. This package is based on the latest available project ZIP plus the 32-recipe Meal Prep refresh, not a pull of the live repository. Preview and merge on a branch if GitHub contains newer edits.

## Recommended host: Cloudflare Workers Static Assets
1. Commit the extracted package to the root of your GitHub repository on a review branch. Keep your current production version available.
2. In Cloudflare **Workers & Pages → Create application → GitHub**, connect the repository. Choose the intended production branch; ensure the Cloudflare project name matches `form-and-fuel` in `wrangler.jsonc` or update that value. Use no build command and `npx wrangler deploy` as deploy command. Root directory: repository root. Enable branch previews if desired.
3. Verify the preview before attaching a domain or changing DNS. Check direct links, filters, recipe swaps and the print layout. If you keep a domain across hosts, preserve existing DNS records that are not part of the website cutover. Do not remove GitHub Pages until the new site is verified.
4. Browser-saved plans are origin-specific. They do not migrate from a `github.io` URL to a different domain, and this release does not upload them. Print any plan you want to keep before a domain switch.

Cloudflare documents static asset requests as free and unlimited; build limits and any future Worker code are separate. This release has no Worker script, backend, database, account system or paid runtime API. See https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ and https://developers.cloudflare.com/workers/ci-cd/builds/.

## Netlify alternative
Import the GitHub repo. Use no build command and publish `site` (configured). For manual deployment, drag the extracted `site` folder. Check your team's credits first. To keep GitHub Pages during review, target the contents of `site/` using your existing publishing workflow.

## Scope and next releases
- Workouts: original SVG lab and 17 linked written guides. Add motion only after reviewing each movement, not by reusing another exercise animation.
- Nutrition: energy balance, protein, selected adult nutrient references, meal timing and hydration, plus weight loss, fasting, recomposition and muscle gain within the existing page.
- Meal Prep: 32 recipes; compatible breakfast and main dishes are available as planner swaps. Sides and snacks remain in Meal Prep. Papaya and lime is a pilot for calculated nutrition, not a site-wide label rollout.
- Anatomy and supplements: seven linked muscle group references, a compound movement explanation, and supplement comparisons by performance outcome. Fitness Academy fundamentals are within Workouts for now.
- Editorial gate for the 80–100 recipe roadmap: record edible ingredient grams and raw/cooked state, match each ingredient to a FoodData Central ID or product label, sum grams × nutrients per 100 g ÷ 100, divide by batch yield, and record assumptions. For unmapped ingredients, withhold totals rather than using zeros. Check allergens and storage and have new guidance reviewed before publication. https://fdc.nal.usda.gov/download-datasets/
- When publishing several new guides regularly, introduce Astro content collections for articles and recipes, retain the current URLs, and keep the vanilla JS tools. No React rewrite or new hosting architecture is required.
- Business priority: publish and validate the workout → anatomy → planner path. Use Search Console to see which tutorials earn search clicks, then expand recipes and topic clusters based on demand. Do not add a login, supplements store or ads to the planner just to launch.

## Checks performed
Chromium at 320, 390 and 1200 px: seven website pages, SVG scrubber, exercise filtering and anatomy links, recipe filtering and scaling, meal swap, grocery list, and save/reopen. No production deploy or real-device test was performed.
