# by Alexa. — Product quality & improvement

A static, responsive Astro website for an independent Product & QA Specialist. Built inside the existing project, with Astro and plain CSS. No additional runtime dependencies, trackers, cookies, form subscriptions, or paid services.

## Local development

Use Node 24 (the existing package requires Node >=22.23.4).

```sh
npm ci
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

The server prints its actual local address. The default port is 4321; Astro chooses another port if it is occupied. Browser QA used http://localhost:4322/. The original project preview remains available at http://localhost:4321/ after the extra QA server is stopped.

```sh
npm run build
python3 scripts/check-built-site.py
```

The production output is `dist/`. The link checker uses only Python’s standard library and checks built HTML, local references, fragments, metadata, image attributes, and the PDF signatures. It does not modify the site.

## Where to edit

| Content                                                   | Location                                                                                     |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Brand, email, role, navigation, optional social links     | `src/config.ts`                                                                              |
| Portfolio descriptions, findings, scope limits, PDF paths | `src/data/projects.ts`                                                                       |
| Homepage copy and section order                           | `src/pages/index.astro`                                                                      |
| Shared study template                                     | `src/pages/work/[slug].astro`                                                                |
| Fonts, palette, layout, responsive styles                 | `src/styles/global.css`                                                                      |
| Page titles, metadata, canonical URLs                     | `src/layouts/Layout.astro`                                                                   |
| Navigation, footer, cards, buttons, section headings      | `src/components/`                                                                            |
| Original portfolio reports                                | `public/portfolio/`                                                                          |
| Original page renders                                     | `public/images/portfolio/`                                                                   |
| Brand SVG, favicon, Apple icon, share image               | `public/logo.svg`, `public/favicon.*`, `public/apple-touch-icon.png`, `public/images/og.png` |

The identity is “by Alexa.” The live wordmark reads its name from configuration. If renaming, also update the standalone logo, icon artwork, social share image, and its descriptive metadata. The custom bracket/A mark is an original SVG. The primary wordmark is **by Alexa.** The About visual maps business context to product experience and development clarity; it is not a portrait.

Fonts are the free, self-hosted Instrument Serif and DM Sans families, subset to Latin WOFF files. Their SIL Open Font License notices and original font files are included under `public/fonts/`. Browsing the site makes no third-party font requests.

## Routes

- `/`
- `/work/saucedemo-qa-product-improvements/`
- `/work/nike-product-discovery-ux-audit/`
- `/404.html` (served by Netlify for unknown routes)
- `/sitemap.xml`
- `/robots.txt`

## Contact

The contact CTA opens an email draft to `hello.byalexa@gmail.com` with optional prompts for product, scope, goals, and timing. The address is also visible and selectable for visitors who use webmail. A configured local email application is required to open `mailto:` links; the website does not send emails itself. No service setup, form storage, API key, or subscription is needed.

## Portfolio accuracy

Both reports were read in full, including their scope and evidence limits. All 12 PDF pages were rendered locally using macOS PDFKit, preserving their proportions and original content, then encoded as WebP. The dedicated study pages show original unmodified report pages with links to full-size versions and PDFs. Homepage SauceDemo pages are arranged as an editorial preview; full uncropped pages remain available in the study and original report.

Both studies are self-initiated, unaffiliated, and unpaid. The Nike boot illustration already exists in its source PDF and is labeled as AI-generated, unbranded concept art. No additional product screenshot or portfolio artwork was fabricated. The homepage analysis panel is explicitly labeled as an illustrative workflow.

SauceDemo documents observed defects, while menu and quantity changes are proposals. Nike’s combined-filter behavior was not tested; its availability, transparency, and AI comparison ideas are proposals with explicit validation boundaries. No shipped features, client engagements, uplift, testimonials, certifications, or years of experience have been invented.

## Deploy to Netlify without paid services

1. Push this existing project to a Git repository you control. Include `package-lock.json`, `public/portfolio/`, and the generated assets. Do not commit `node_modules/`, `dist/`, or `.env` files.
2. Sign in to Netlify on the **Free** plan. Choose **Add new project → Import an existing project**, select your Git provider, authorize the repository, and select it.
3. Keep the base directory as the repository root (or this project’s folder if you place it in a monorepo). The included `netlify.toml` declares **Build command: `npm run build`**, **Publish directory: `dist`**, and **Node version: `24`**. No adapter, functions, database, or build plugin is needed.
4. Deploy the project. Use the provided free `*.netlify.app` address; buying a domain is optional and not necessary.
5. Open the homepage, both study pages, both PDF links, `/sitemap.xml`, and `/robots.txt`. Test the contact email link and mobile navigation on your own device.
6. Netlify supplies its primary production `URL` during the build. This is used for canonical URLs, absolute social image URLs, and sitemap entries. If you later use a different canonical address, set **Project configuration → Environment variables → `PUBLIC_SITE_URL`** to the final HTTPS origin and redeploy. This value can also be set locally before a manual production build. Without a production URL, local builds deliberately omit canonicals and leave the sitemap empty instead of publishing a fabricated domain.
7. Future pushes to the configured production branch trigger a new build. No paid add-ons need to be enabled. The project has no form-processing or metered backend integration.

For manual drag-and-drop deployment, run a build with `PUBLIC_SITE_URL` set to the final Netlify address and upload the **contents/output of `dist/`**, not the source project. Git deployment is recommended because Netlify supplies the URL automatically and makes subsequent updates repeatable.

Official guides: [Astro on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) and [Netlify build environment variables](https://docs.netlify.com/build/configure-builds/environment-variables/).

## Browser review

Reviewed in installed headless Chrome at widths 320, 390, 768, 1024, and 1440 pixels. Checks cover all three content pages, loaded images and fonts, horizontal overflow, page console errors, mobile menu open/close, Escape focus return, anchor selection, reduced motion, and navigation/content without JavaScript. The plum/lavender refinement retains the original structure and report assets, increases reading sizes, clarifies service scopes and deliverables, and adds truthful career context supplied by Alexa. Screenshots were inspected across desktop, tablet, and mobile layouts. The production build and local-reference check are also run. Axe checks across the three content pages at desktop and mobile widths reported no WCAG A/AA rule violations in the automated scan.

Brand assets can be regenerated with `python3 scripts/generate-brand-assets.py`, which reads the name from configuration and the colors from CSS. This optional local authoring script uses Pillow and fontTools; neither is a project or runtime dependency.

Prose and selected headings use `src/components/Copy.astro` to keep a single-letter article or pronoun with its following lexical word at build time. Each pair is bounded in length; no browser JavaScript is added. The hero headline, review illustration, URLs, and metadata are excluded. Body text also uses `text-wrap: pretty` as a progressive enhancement.

The optional dependency-free `scripts/browser-qa.mjs` connects to an already-running isolated Chrome DevTools session on port 9222. It writes review screenshots and results to `/private/tmp/byalexa-qa`; it is not part of the website or build. It includes `scripts/wrapping-audit.mjs` to measure actual single-letter line endings and text overflow, checks native report-image navigation and separate PDF preview/download actions, and inspects the unchanged email draft template without launching an email app.

Browser QA is Chromium-based, not a physical-device or Safari/Firefox test. Real inquiry delivery and hosted production behavior require the final deployment; no email has been sent or external account created.

## Before publishing

No essential business information is missing. Keep “by Alexa.” or replace the temporary identity, confirm the supplied email address, and choose a free Netlify site address. A final public URL is needed for production canonical/share metadata; Netlify provides one automatically during Git deployment.
