# GeoWin Consultancy website

Static site (HTML, CSS, a little JavaScript). No build step. Ready for Vercel.

## Files


- `index.html` – the page, with Organization, Service and FAQ structured data
- `styles.css`, `script.js` – design and the hero animation / snapshot form
- `robots.txt` – allows search engines and AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot)
- `llms.txt` – plain-text summary of GeoWin Consultancy for AI tools
- `sitemap.xml`, `404.html`, `favicon.svg`, `vercel.json`

## V3.1 editorial photography

Self-hosted decorative photographs, not GeoWin office/client evidence. The original founder portraits remain unchanged.

- Hero: [Modern Skyscrapers (or Buildings)made with glass](https://commons.wikimedia.org/wiki/File:Modern_Skyscrapers_(or_Buildings)made_with_glass.jpg), Michael Gaida, [CC0](https://creativecommons.org/publicdomain/zero/1.0/), 1200×900 JPEG, 135724 bytes, SHA256 595b086dba12c9ecde7f638aea909799b79d452c169b55ba2bc24cb0641b60cf.
- Insights: [Coffee-desk-laptop-notebook](https://commons.wikimedia.org/wiki/File:Coffee-desk-laptop-notebook_(24244320481).jpg), Pixel.la Free Stock Photos, [CC0](https://creativecommons.org/publicdomain/zero/1.0/), 1200×800 JPEG, 78307 bytes, SHA256 aa5d61941fe1310fa53b1ffbdb4a7636bbea6c90c458028c3bbc543afc07db6a.

Optimized files recovered via #64 / PR #65; exact hashes and dimensions independently validated before creating binary blobs. Both images are decorative (empty alt); no client or location claim. The hero example remains available in an optional native disclosure. Final integration QA is required before deployment.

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
