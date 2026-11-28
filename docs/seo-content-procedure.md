---
name: "seo-content-handover"
description: "Use when creating SEO/AEO website content for a client from a keyword map, site URL or repo, and client docs: page copy, headings, alt text, links, schema and a developer handover."
---

# SEO content + developer handover (Pixelizt standard)

Produce top-1% SEO and AEO content for a client website and a handover a developer can build from without questions. Use very basic English in everything the client or developer reads. No long dashes. Say "we" for Pixelizt.

## Inputs to collect first

| Input | Use |
|---|---|
| Keyword mapping sheet | Which page targets which keywords |
| Live URL or Vercel preview | Current pages |
| GitHub repo (ask for it) | Exact elements, and the text-fit test |
| Tally form answers, brochures, PDFs, WhatsApp notes | Facts about the business |
| Google Business Profile link | Name, address, phone, hours must match it exactly |
| Approved wireframes or designs | Fixed layouts for new pages |

If the repo is not given, ask once. Without it, mark every layout-fit claim as untested.

## Step 1 · Fact sheet (get approval)

- Read every upload. List each fact with its source (file and line or message date).
- Flag conflicts (for example two different pincodes, two course durations) as questions for the client.
- Never invent: awards, numbers, partner logos, placement promises, accreditation, reviews, prices. Anything unproven gets `[VERIFY]`.
- Show the fact sheet to the user before writing.

## Step 2 · Read the site

- Prefer the repo: parse each HTML page and list headings (with level), every text element with its class or id, images with src and alt, links, JSON-LD, title, meta description, canonical, robots, and `vercel.json` (redirects, headers, trailingSlash).
- Note the URL format from config (trailing slash or not) and use it everywhere.
- Note anything blocking indexing (noindex meta, X-Robots-Tag header, sitemap).

## Step 3 · Keyword plan (get approval)

- One primary keyword per page. No two pages share a primary (no cannibalisation).
- Placement map per page: keyword → where it goes (title, H1, first paragraph, H2, alt, FAQ, schema). Natural wording only; never stuff.
- "best/top/No.1" keywords are tracking only, never written on the page.
- Silo plan: hubs, child pages, breadcrumbs, menu, cross-silo links only where they help the reader. Commercial pages (for example corporate gifting) stay apart from education pages.
- Conditional pages (offer not confirmed): build, `noindex`, not in sitemap or menu, no links to them.

## Step 4 · Existing pages (layout must not change)

For every element that changes, give a table row: Element · Where (selector) · Current · New · Length (now → new) · Note. Write "Keep as is" for untouched elements.

- Keep new text close to the current length.
- **Text-fit test (when the repo exists):** copy the repo, apply the visible text changes, render with Playwright at 375, 768 and 1440 px, and compare element and section heights before and after. Any change that adds a line or changes a section height is dropped and marked "Keep as is" with the reason. Mark tested rows ✓.
- Links are added on existing text or buttons only. No new elements.

## Step 5 · New pages

Section-by-section copy deck, 1,500+ words of on-page copy per page. For every section: Purpose · Layout · Heading (level and text) · Copy (final, word for word) · CTA · Image (placement, shot idea, file name, alt text) · Internal links. Use the same design system as the approved pages.

## Step 6 · SEO layer (every page)

- Title up to 60 characters, primary keyword first. Meta description up to 155.
- One H1. H1 → H2 → H3 with no skipped levels. Eyebrows, badges, labels and FAQ `<summary>` text are not headings unless they truly are.
- Alt text: describe the photo first; add brand, course or place only where natural; one alt per page carries the full location; logos get "Brand logo".
- Internal links table: anchor · target · location · when to switch on.
- Breadcrumb on every inner page with BreadcrumbList schema. Never point a breadcrumb at a `#fragment`.
- JSON-LD: Organization/LocalBusiness with `@id`, WebSite, Course/WebPage/Article/Product/Event as fits, FAQPage that matches the visible FAQ word for word. Never add aggregateRating or review schema from Google reviews.

## Step 7 · AEO layer

- One entity sentence near the top: who, what, where, since when.
- FAQ answers start with the direct answer ("Yes.", "No.", "₹55,000…"), then one line of detail. Answers must be in the HTML on load.
- Name, address, phone, hours, prices identical on the page, in schema, in the footer and on the Google Business Profile.

## Step 8 · Checks before sending

- Every fact traces to the fact sheet; every unproven item has `[VERIFY]`.
- No banned words (best, top, No.1, guaranteed, accredited), no long dashes in copy.
- One H1 per page; heading order valid; every internal link target exists; URL format consistent.
- Character limits met; JSON-LD parses; FAQ schema equals visible FAQ.
- Text-fit test passed (or clearly marked untested).

## Step 9 · Deliver

1. Developer handover: Part A existing pages, Part B layout-fixed new pages, Part C new pages, Part D launch checklist + client questions (each with "if not confirmed, do this"). Deliver as .docx (landscape, full-width tables, links written as "text (→ /url)") and .md.
2. Builder-AI prompt (.md) with hard rules: copy is final, one H1, markers never go live, no invented claims.
3. Short list of questions for the client.

## Step 10 · After the developer builds

Pull the latest commit and audit every page: titles, meta, canonical, robots, H1 count, heading jumps, broken links, trailing slashes, links to noindex pages, visible `[VERIFY]` text, schema errors, FAQ match, sitemap vs noindex, sideways scroll, broken images, JS errors at 375 and 1440 px. Compare each handover row with the build. Report: done / fix list / waiting on client. Give the developer a change file with exact selectors and links.