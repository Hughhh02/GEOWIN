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

## Asset transport — issue #62 handoff only (unmerged; never merge as production)

No hero or insights base64 payload is present in this section, intentionally. In this environment all four listed Unsplash photo pages and `https://unsplash.com/license` returned HTTP 401 (Anubis bot-verification redirect), the permitted download endpoint returned 401, and no image bytes could be obtained or validated (see the issue #62 entry in `CHANGELOG.md` for the exact attempts and statuses). Emitting an empty or fabricated payload would be wrong, so none was emitted. When a human with normal browser access has obtained the originals and re-verified author and free commercial-use license at source, Central Command should replace this section with the real delimited base64 code blocks (76-character wrapping) for the validated, cropped and EXIF-stripped assets, recording author, photo page, license URL, download URL, filename, dimensions, MIME type, byte count and SHA-256 in `CHANGELOG.md`.
