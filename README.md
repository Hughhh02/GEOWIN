# GeoWin Consultancy website

Static site (HTML, CSS, a little JavaScript). No build step. Ready for Vercel.

## Files


- `index.html` – the page, with Organization, Service and FAQ structured data
- `styles.css`, `script.js` – design and the hero animation / snapshot form
- `robots.txt` – allows search engines and AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot)
- `llms.txt` – plain-text summary of GeoWin Consultancy for AI tools
- `sitemap.xml`, `404.html`, `favicon.svg`, `vercel.json`

## V3.1 imagery slots (pending)

The V3.1 homepage reserves designed fallback panels for photography that must come through the separate licensed/owned asset workflow before final release. No placeholder, hotlinked or generated image is shipped as evidence, and founder portraits remain the existing `/img/hugh-chow.jpg` and `/img/hugo-chow.jpg`.

- **Hero:** editorial architectural/urban photograph, approx. 1200×900, right-hand desktop column (stacked on mobile). Must not imply a GeoWin office or client site.
- **Insights:** editorial supporting image, approx. 1200×800, used with the guides section. Must not imply clients, offices or results.

Until approved assets are supplied at tracked paths, keep the designed fallback panels and do not claim full image-led fidelity.

## Before going live

1. **Email address.** Enquiries go to `geowinsg@gmail.com`, set in `script.js` (first line), `index.html` (structured data and footer), the content pages' footers and `llms.txt`.
2. **Domain.** The files assume `https://geowin.vercel.app`. If Vercel gives you a different address, or you connect your own domain, replace `geowin.vercel.app` in `index.html`, `robots.txt`, `sitemap.xml` and `llms.txt`.
3. **Pricing.** Public prices and package terms are not published. Services are described on `index.html` and in `llms.txt`, and each engagement is scoped and quoted through the contact form. Keep the descriptions in step.

## Deploy with the Vercel CLI (about 2 minutes)

Needs Node.js 18 or newer.

```bash
npm install -g vercel
cd geowin
vercel          # first run: sign in in your browser, accept the defaults, name the project "geowin"
vercel --prod   # publishes to production
```

## Or deploy from GitHub (auto-deploys on every change)

1. Create an empty GitHub repository called `geowin` and push this folder to it.
2. Go to https://vercel.com/new, choose **Import Git Repository**, pick `geowin`.
3. Framework preset: **Other**. No build command, output directory: root. Click **Deploy**.

## After it's live

- Add the site to Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`. Bing's index feeds Copilot and ChatGPT search.
- Check `https://<your-domain>/robots.txt` and `/llms.txt` load as plain text.
