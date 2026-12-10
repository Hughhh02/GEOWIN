# GeoWin Consultancy website

Static site (HTML, CSS, a little JavaScript). No build step. Ready for Vercel.

## Files


- `index.html` – the page, with Organization, Offer and FAQ structured data
- `styles.css`, `script.js` – design and the hero animation / snapshot form
- `robots.txt` – allows search engines and AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot)
- `llms.txt` – plain-text summary of GeoWin Consultancy for AI tools
- `sitemap.xml`, `404.html`, `favicon.svg`, `vercel.json`

## Before going live

1. **Email address.** Enquiries go to `geowinsg@gmail.com`, set in `script.js` (first line), `index.html` (structured data and footer), the content pages' footers and `llms.txt`.
2. **Domain.** The files assume `https://geowin.vercel.app`. If Vercel gives you a different address, or you connect your own domain, replace `geowin.vercel.app` in `index.html`, `robots.txt`, `sitemap.xml` and `llms.txt`.
3. **Prices.** Pricing is in Singapore dollars (SGD) in `index.html` (pricing table and structured data) and `llms.txt`. Keep the three in step.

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
