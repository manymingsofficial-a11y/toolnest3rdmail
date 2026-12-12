# Project memory

## Product intent & audience

- ToolNest (freetoolnest.vercel.app, Next.js): a free online tools directory/site (~269 tools, previously listed 17 categories) targeting AdSense approval; content quality and honesty are priorities over page count.
- Tools are client-side/browser-based; several "AI" tools are actually template/rule-based generators, not AI models — copy must never claim real AI/model APIs.

## Brand personality & voice

- Honest, specific, no fabrication: no fake testimonials, stats, author credentials, social links, or invented capabilities/limits.
- Each tool page needs unique, tool-specific content (intro, how it works, steps, examples, limits, troubleshooting, FAQs, related tools); mass generic AI text is explicitly avoided.

## Visual design & UX direction

- Keep the existing ToolNest design system and responsive layout; Tailwind + shadcn/ui + Lucide icons.
- Trust pages expected: About, Contact, Privacy Policy, Terms, Disclaimer (Disclaimer added at `/disclaimer`, linked in footer + sitemap).

## Decisions, constraints & rationale

- Supabase is the data source of truth for tools/categories/counts; never hardcode counts, never modify Supabase config.
- Data layer was made build-resilient: returns empty results when Supabase env vars are absent so static generation (272 pages) works in sandboxes; production behavior unchanged.
- `experimental.cpus: 1` set in Next config to prevent memory exhaustion during builds of 272 static pages.
- Ads: publisher ID `ca-pub-4962794944464816` is fixed and must not be changed; ad slots default to placeholder mode pending admin-configured slot IDs; ads.txt exists with the publisher ID.
- Organization structured data: fabricated social profile URLs were removed — only real links allowed.
- Protect existing URLs/slugs/canonicals/redirects, working tools, GitHub/Vercel deploy config; no auto-deploy without confirmation.
- Empty "Social Media Tools" category was removed from public navigation.

## Open questions & assumptions

- No visible contact email site-wide — user must supply a real one.
- No EU cookie-consent banner yet; privacy policy text covers AdSense/cookies but a banner may be needed.
- Some blog posts and the privacy policy have future-dated timestamps (Sept 2026) — cleanup pending.
- Blog is thin (~9 posts) — an AdSense risk; no bulk AI articles to pad it.
- Site URL env var may need setting if production domain differs from freetoolnest.vercel.app.
- Build sandbox lacks Supabase env vars; full data-dependent verification requires a production environment.