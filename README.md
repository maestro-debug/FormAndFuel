# Form & Fuel

Free, mobile-first starter site by MaestroX Ltd. No build, API key, user account, paid AI, ads, tracking, or checkout. The workout figures are original, simplified inline SVGs animated in the browser. There is no network request per rep or meal filter change. Articles, meal recipes and sources are written in HTML; they remain readable without JavaScript.

## Preview and deploy

1. Extract the ZIP. Open `index.html` to preview locally without consuming deployment credits.
2. For a manual Netlify deploy, drop the extracted website folder (with `index.html` at the root) into Netlify's deploy area. Or push the files to a new Git repository and import it on Netlify. There is no build command; publish directory is `.`.
3. Open the Netlify URL on iPhone Safari. Try the movement category, rep slider, 0.5× playback, and the Keto-style filter.

## Edit the content

- `index.html`: guides, meal prep recipes, supplement notes, and source links. Each recipe has a `data-diet` tag used by the filter.
- `style.css`: responsive colors, typography and layout.
- `app.js`: movement library and SVG poses. Update the static exercise guide alongside any demo edits.
- `netlify.toml`: static publishing and baseline headers. If adding advertising later, review privacy/consent and update CSP deliberately; no ad code is installed.

Before a broader launch, have movement demonstrations and nutrition content reviewed by qualified professionals. This is general adult education, not a personalized training or nutrition plan.
