# Project memory

## Product intent & audience

- ToolNest (freetoolnest.vercel.app, Next.js): a free online tools directory (~229 verified tools + categories) targeting AdSense approval; content quality and honesty are priorities over page count.
- Tools are client-side/browser-based; several "AI" tools are actually template/rule-based generators, not AI models — copy must never claim real AI/model APIs.

## Brand personality & voice

- Honest, specific, no fabrication: no fake testimonials, stats, author credentials, social links, or invented capabilities/limits.
- Each tool page needs unique, tool-specific content (intro, how it works, steps, examples, limits, troubleshooting, FAQs, related tools); mass generic AI text is explicitly avoided.

## Visual design & UX direction

- Keep the existing ToolNest design system and responsive layout; Tailwind + shadcn/ui + Lucide icons.
- Trust pages exist: About, Contact, Privacy Policy, Terms, Disclaimer (`/disclaimer`, linked in footer + sitemap).

## Decisions, constraints & rationale

- Supabase is the data source of truth for tools/categories/counts; never hardcode counts, never modify Supabase config.
- Data layer is build-resilient: returns empty results when Supabase env vars are absent so static generation (~272 pages) works in sandboxes; production behavior unchanged.
- `experimental.cpus: 1` in Next config to prevent memory exhaustion during builds.
- Ads: publisher ID `ca-pub-4962794944464816` is fixed; ads.txt exists with this ID; ad slots default to placeholder mode pending admin slot IDs.
- Ad gating and index policy flow through `lib/tool-classification.ts`; sitemap tool URLs filter via `getIndexPolicy` (any noindex slug is auto-excluded from sitemap tool entries).
- 16 category-hub slugs (e.g. `pdf-tools`, `image-tools`) exist only as category identifiers, not tool rows; they were defensively added to `CATEGORY_HUB_SLUGS` in `lib/tool-classification.ts` as no-ads/noindex so they can never surface as ad-enabled thin pages if they ever appear as tool rows. Sitemap already respects this.
- Genuine tools like `pdf-merge`, `word-counter`, `qr-code-generator`, `password-generator`, `image-compressor`, `json-formatter` retain ads + index; AI tools (e.g. `ai-writing-assistant`) stay no-ads/noindex — preserve these classifications.
- Protect existing URLs/slugs/canonicals/redirects, working tools, GitHub/Vercel deploy config; no auto-deploy without confirmation.
- Empty "Social Media Tools" category was removed from public navigation.
- Organization structured data: only real links allowed, no fabricated social profile URLs.

## Open questions & assumptions

- Real AdSense exposure: 3 audio tools (`audio-cutter`, `audio-merger`, `audio-reverser`) use fallback content while ad-enabled — queued as P0 #2; plus 8 real tools missing from classification lists.
- No visible contact email site-wide — user must supply a real one.
- No EU cookie-consent banner yet; privacy policy text covers AdSense/cookies but a banner may be needed.
- Some blog posts and the privacy policy have future-dated timestamps (Sept 2026) — cleanup pending.
- Blog is thin (~9 posts) — an AdSense risk; no bulk AI articles to pad it.
- Site URL env var may need setting if production domain differs from freetoolnest.vercel.app.
- Build sandbox lacks Supabase env vars; full data-dependent verification requires a production environment.