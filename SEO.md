# SEO — Influencer Planet (influencersplanet.com)

How SEO is set up on this site, and what still has to be done outside the code.

All on-page SEO data lives in **`src/lib/seo.ts`**. The site's routes, titles, descriptions, structured data, sitemap and robots rules come from that one file. To add a page, add an entry to `routeSeoMap` and handle the route in `renderPage` in `App.tsx`. `npm run build` then prerenders it in both languages and adds it to the sitemap.

## Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Production origin used in canonical URLs, hreflang, sitemap and Open Graph. Default is `https://influencersplanet.com`. |
| `VITE_GA_MEASUREMENT_ID` | GA4 ID (`G-XXXXXXX`). If it is empty, no analytics script loads. |
| `VITE_GOOGLE_SITE_VERIFICATION` | Token from Google Search Console's "HTML tag" verification method. |
| `VITE_BING_SITE_VERIFICATION` | Token from Bing Webmaster Tools. |

---

## 1–2. Keyword research and search intent

The site targets two languages, so each page has an English URL and an Arabic URL (`/ar/...`). This is the keyword map. Check the volumes in Google Keyword Planner or Search Console after launch and adjust titles if needed.

| Page | Primary keywords (EN / AR) | Secondary | Intent |
|---|---|---|---|
| `/` | Influencer Planet / كوكب المؤثرين | influencer media platform, منصة إعلام المؤثرين, creator economy | Navigational + informational |
| `/about/` | influencer media platform / منصة إعلامية للمؤثرين | vision, mission, objectives | Informational |
| `/influencers/` | influencer training and consultations / تدريب واستشارات المؤثرين | the five hubs | Informational + commercial |
| `/books/` | Germien Amer books / كتب د. جرمين عامر | influencer media books | Informational |
| `/contact/` | invite Germien Amer to speak / دعوة د. جرمين عامر | workshops, media inquiries | Transactional |
| `/knowledge-hub/`, `/educational-hub/`, `/consultation-hub/`, `/stardom-hub/`, `/community-hub/` | influencer training, personal branding, creator community / تدريب المؤثرين | hub names | Informational + commercial |
| `/media-center/` | Influencer Planet media center / المركز الإعلامي لكوكب المؤثرين | news, podcast, events | Navigational |
| `/join/` and its three sibling pages | join as an influencer, research contributor, brand, instructor / انضم إلى كوكب المؤثرين | membership application | Transactional |
| `/founder/` | Germien Amer / جرمين عامر | Germien Amer books, د. جرمين عامر كتب, United Bank communications | Navigational (brand/person) |
| `/code-of-conduct/` | influencer code of conduct / ميثاق شرف المؤثرين | influencer ethics, creator ethics charter, الإفصاح عن المحتوى المدفوع | Informational |
| `/collaboration-agreement/` | influencer agency contract / عقد الإنفلونسر مع الوكالة الإعلانية | influencer contract template, عقد تعاون مؤثر | Commercial / transactional (template seekers) |
| `/terms/` | Influencer Planet membership terms | — | Navigational |
| `/articles/` | digital influence articles / مقالات التأثير الرقمي | AI literacy, media ethics, corporate communication | Informational |
| `/news/` | Germien Amer news / أخبار كوكب المؤثرين | Cairo International Book Fair, new book | Informational (fresh) |
| `/podcasts/` | Influencer Planet podcast / بودكاست كوكب المؤثرين | Cairo Business Radio podcast | Navigational + informational |
| `/events/` | Germien Amer speaker / دعوة د. جرمين عامر للتحدث | media ethics forum Cairo, book signing | Commercial (event organisers) |

Additional long-tail topics for new articles. These are informational queries with low competition:

- how to disclose paid content on Instagram / TikTok in Egypt (كيف أفصح عن الإعلان المدفوع)
- child influencer protection laws / حماية الأطفال المؤثرين
- influencer contract clauses / بنود عقد الإنفلونسر
- AI and influencer marketing / الذكاء الاصطناعي وصناعة التأثير
- corporate communication in banking

## 3–4. Title tags and meta descriptions

Every page has its own English and Arabic title and description in `routeSeoMap`. Titles are about 50–65 characters and descriptions about 140–160. The page keyword comes first in the title and the brand comes last. The prerender step writes them into the static HTML. On the client, `applyHead()` updates them during navigation.

## 5. Heading structure

Every page has exactly one `<h1>`. The levels below it go down in order (H2 → H3 → H4) and don't skip a level.

## 6. URL structure

URLs are short, lowercase, hyphenated and end with a trailing slash (`/code-of-conduct/`). Arabic pages use the same paths under `/ar/`. `vercel.json` enforces trailing slashes and redirects common variants (`/about-us`, `/blog`, `/podcast`, `/index.html`, …).

## 7–8. Content quality and E-E-A-T

What's in place:

- A `Person` entity for Dr. Germien Amer, with her credentials, employer, alumni, memberships, awards, areas of expertise and verified `sameAs` profiles.
- An `Organization` entity that names her as founder.
- An FAQ shared by the visible section and the structured data (`src/content/faqs.ts`), so the two never drift apart.
- Author attribution on books and the podcast.

### Article and news pages

Every article and news item has its own page:

- **URLs:** `/articles/<slug>-<id>/` and `/news/<slug>-<id>/`, plus the Arabic versions under `/ar/`. For example, `/articles/digital-twin-5/`.
- **How the slug works:** the slug is built from the English title. The number at the end is the record id, and that is what finds the article. If an editor changes a title, the old URL still works: it loads the article and switches to the new URL.
- **What each page includes:**
  - its own title, description and Open Graph tags
  - `article:published_time`
  - `Article` or `NewsArticle` structured data with the author and publisher
  - a breadcrumb (Home › Articles › title) in structured data, and a link back to the list on the page
  - related articles
  - a link to the author page
- **How the pages get built:** `npm run build` fetches all articles and news from the API (`VITE_API_URL`) and prerenders a page for each one in both languages. It also adds them to `sitemap.xml`. List pages and the home page embed a trimmed snapshot of the lists, so the links to every article are in the static HTML.
- **Keeping it current:** a page only exists after a rebuild, so new articles need one. The backend calls `SITE_REBUILD_HOOK_URL` after an article, news item or category is created, edited or deleted.
  - To set it up, create a Deploy Hook in the website's Vercel project (Settings → Git → Deploy Hooks). Then put its URL in the backend's `SITE_REBUILD_HOOK_URL` environment variable.
  - Until a rebuild finishes, a new article still opens for visitors: the 404 page renders it on the visitor's device. Search engines see it once the rebuild is done.
- **Limit:** the build fetches the first 100 articles and the first 100 news items. If either list grows past that, add pagination to the prerender step.

Still to do (content):

- Publish regularly. Aim for 2–4 articles a month on the long-tail topics above, in both languages.
- Link sources and press coverage from inside articles.

## 9. Internal linking

- The header and footer link to every indexable page.
- Arabic pages link to Arabic URLs. Use the `Link` component from `src/lib/navigation.tsx` for internal links; it adds the language prefix.
- Every page has `BreadcrumbList` structured data. Article and news pages also show "more articles" links.
- The 404 page links to the main sections.
- When writing articles, link to the code of conduct, the founder page and related articles.

## 10. Backlinks (off-site — not in the code)

Priority list:

1. Add the site URL to every profile in `sameAs`: LinkedIn, X, Threads, TikTok, YouTube channel "About", and Instagram bio.
2. Get links from publishers and partners: The Writer Operation (publisher), Cairo Business Radio episode pages, the Leaders Platform, The Fifty Forum, the Egyptian Women's Forum and the Cairo International Book Fair.
3. List the books on Goodreads, Google Books and Amazon author pages with a link to `/founder/`.
4. Pitch the code of conduct and contract template to Arab media and marketing outlets as a citable resource.
5. Add the site link to the author bio of every guest column and interview.
6. Link university and research profiles (ResearchGate, Google Scholar, Scopus author page) to the site.

Avoid paid link schemes and link farms.

## 11. Image optimisation

- Photos are served as WebP. `npm run images` regenerates the `.webp` files from the JPG/PNG originals (resized to a maximum width of 1400px). The originals are kept for social previews.
- Images below the fold load lazily (`loading="lazy" decoding="async"`).
- Every content image has descriptive bilingual alt text. Decorative images use `alt=""`.

## 12. Page speed and Core Web Vitals

- Every route is prerendered to static HTML (fast first paint, crawlable without JavaScript).
- The fonts (Plus Jakarta Sans, Poppins and Great Vibes for Latin, Cairo for Arabic) are served from our own domain. The browser downloads only the scripts a page uses.
- React is split into its own long-cache chunk. Hashed bundles live in `/_app/` with a 1-year immutable cache. Images in `/assets/` are cached for 7 days.
- About 940 KB of image weight was saved by the WebP conversion.

## 13. Mobile

The site has a responsive layout, a `viewport` meta tag with `viewport-fit=cover`, and no horizontal overflow at 390px. It also has an app manifest, an apple-touch-icon and an SVG favicon.

## 14. XML sitemap

`/sitemap.xml` is generated at build time. It lists every page in both languages, including every article and news page, with `hreflang` alternates and `lastmod`. Submit it in Google Search Console and Bing Webmaster Tools.

## 15. Robots and indexing

- `/robots.txt` is generated at build time. It allows everything, welcomes AI crawlers and points to the sitemap. `/llms.txt` gives a summary for AI assistants.
- Indexable pages get `index, follow, max-image-preview:large`. The 404 page gets `noindex`.
- The SSR bundle is deleted from `dist/` after prerendering, so it is never deployed.

## 16. Structured data

The JSON-LD on each page is built from `src/lib/seo.ts`. All pages get `WebSite`, `Organization`, `Person`, `BreadcrumbList` and `WebPage`, `AboutPage`, `ProfilePage` or `CollectionPage`. The home page adds `FAQPage`, `/books/` adds `Book` ×8 and `/podcasts/` adds `PodcastSeries`. Validate with Google's Rich Results Test and validator.schema.org after deploying.

## 17. Canonical tags and redirects

- Every page has a self-referencing canonical URL plus `hreflang` links for en, ar and x-default.
- Unknown URLs get a real 404 (`dist/404.html`) with links back into the site.
- 301 redirects are configured in `vercel.json`. Old home-page anchors (`/#contact`, `/#books`, …) are handled by `movedPages` in `App.tsx`.
- First-time visitors with an Arabic browser go from an English URL to its `/ar/` version (inline script in `index.html`). Search engines still see both versions.
- After launch, check the Search Console "Pages" report for 404s and add redirects for any old URLs.

**Pick one host:** decide between `www` and the bare domain. In the Vercel domain settings, redirect the other one with a 301. `VITE_SITE_URL` must match the host you choose.

## 18. Security

HTTPS is provided by Vercel. `vercel.json` adds HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and COOP headers. A strict Content-Security-Policy is not enabled yet. It would need allow-lists for Google Drive images, the API and GA. If you add one, test it in `Content-Security-Policy-Report-Only` mode first.

## 19. Local SEO (business dependent)

Influencer Planet is an online platform, so a Google Business Profile is optional. If it is wanted:

- Create a profile as "Influencer Planet" with the category "Media company" or "Publisher". Use a service area (Cairo / Egypt) instead of a public address if there is no office.
- Keep the same name, website and email everywhere (NAP consistency): LinkedIn company page, Facebook page and directories.
- Use Egypt-specific terms in content (Cairo, مصر, القاهرة) — this is already done on the events and news pages.

## 20. Tracking and analytics

- **Google Search Console:** add the domain property, set `VITE_GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit `/sitemap.xml`.
- **Bing Webmaster Tools:** import from Search Console or set `VITE_BING_SITE_VERIFICATION`.
- **GA4:** set `VITE_GA_MEASUREMENT_ID`. SPA page views are tracked with the page language.
  - Contact and join form submissions send a `generate_lead` event. Mark it as a key event (conversion) in GA4.
- Link GA4 and Search Console.
- Monthly review:
  - impressions, clicks, CTR and average position for each page and query (Search Console)
  - organic sessions and `generate_lead` conversions (GA4)
  - Core Web Vitals report
  - any pages that drop out of the index
