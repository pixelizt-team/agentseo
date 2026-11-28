# Pixelizt SEO Content Agent

## What we are building

A web dashboard for Pixelizt (a digital marketing and web agency in Bengaluru). The team uploads a client's files, and an AI agent produces a complete SEO + AEO content handover for that client's website, at the same quality as the Doodles Baking Institute project (see "Quality bar" below).

The owner, Nithin, is not a developer. Explain choices in very basic English. Ask before anything that costs money or can't be undone (deleting data, paid plans, DNS).

## Inputs (uploaded per client on the dashboard)

| Input | Format | Required |
|---|---|---|
| Keyword mapping sheet | .xlsx / .csv / Google Sheet link (page, URL, primary keyword, other keywords) | Yes |
| Live site or Vercel preview URL | URL | Yes |
| GitHub repo of the site | repo name (read access via a GitHub token) | Strongly advised |
| Tally form answers | arrives by Tally webhook | Yes |
| Client docs | PDF, DOCX, images, WhatsApp chat exports (.txt) | Yes |
| Google Business Profile link | URL | Yes |
| Approved wireframes / designs | SVG, PNG, Figma link | Optional |

## Outputs

1. Developer handover (.docx landscape + .md): Part A existing pages (current vs new per element), Part B layout-fixed new pages, Part C new pages (section-by-section copy decks, 1,500+ words each), Part D launch checklist + client questions.
2. Builder-AI prompt (.md).
3. Client questions list (things marked `[VERIFY]`).
4. Post-build audit report + developer change file (after the developer builds).

## Pipeline (each step is its own job, saved in the database)

1. **Facts** · extract every fact from uploads with its source; flag conflicts. → **Human approval screen**
2. **Site read** · from the repo (preferred) or by crawling: every page's headings, text elements with selectors, images + alt, links, JSON-LD, title, meta, canonical, robots, vercel.json.
3. **Keyword plan** · one primary per page, cannibalisation check, placement map, silo + menu + breadcrumbs. → **Human approval screen**
4. **Existing pages** · element-level replacement table with length limits.
5. **New pages** · section copy decks.
6. **SEO layer** · titles (≤60), meta (≤155), heading outline, alt text, internal links, breadcrumbs, JSON-LD.
7. **AEO layer** · entity sentence, answer-first FAQs, same facts everywhere (name, address, phone, hours, prices).
8. **Checks** · facts trace to the fact sheet, banned words, one H1, links exist, lengths, schema parses, FAQ schema = visible FAQ, text-fit test (Playwright: apply changes to a copy of the repo, render 375/768/1440, drop any change that adds a line).
9. **Export** · .docx + .md files to Supabase Storage, download from the dashboard.
10. **Post-build audit** · re-read the built site, compare with the handover, produce the change file.

The full writing procedure is in `docs/seo-content-procedure.md`. Every prompt the agent uses must follow it.

## Hard rules for all generated content

- Never invent facts: no awards, numbers, partner logos, placement promises, accreditation, reviews or prices that are not in the client's files. Unproven = `[VERIFY]`.
- No "best", "top", "No.1", "guaranteed", "accredited" on pages. No long dashes. Very basic English.
- Existing approved layouts must not change: only text, links, alt text, head tags, schema.
- One H1 per page; H1 → H2 → H3 with no skipped levels.
- Never add aggregateRating / review schema from Google reviews.
- URL format follows the site's config (e.g. no trailing slash when `trailingSlash: false`).

## Tech stack

- **App:** Next.js (App Router, TypeScript) on Vercel.
- **Database, logins, file storage:** Supabase (Postgres, Auth, Storage). Row-level security on every table.
- **AI:** Anthropic Claude API. Strong model for writing and planning; fast model for file reading and extraction. Keep prompts in `/prompts` as files, not inline.
- **Long jobs:** a job queue (Supabase table + a worker). Vercel functions time out, so the pipeline runs in a worker.
- **Browser worker (site crawl + text-fit test + audit):** Node + Playwright on Railway or Fly.io.
- **Files:** docx generation with the `docx` npm package; .xlsx/.csv parsing with SheetJS; PDF text with pdf-parse.
- **Tally:** webhook → `/api/tally` → saved to the client record (check the Tally signing secret).

## Database (first version)

- `clients` (name, site_url, repo, gbp_url, status)
- `uploads` (client_id, kind, file_path, parsed_text)
- `facts` (client_id, fact, source, status: ok / conflict / verify, approved)
- `pages` (client_id, url, type: existing / new / conditional, primary_keyword, keywords[], status)
- `elements` (page_id, selector, current_text, new_text, length_now, length_new, fit_tested, note)
- `jobs` (client_id, step, status, log, started_at, finished_at)
- `outputs` (client_id, kind, file_path, version)

## Secrets (never commit, never paste in chat)

Put in `.env.local` and in Vercel → Project → Settings → Environment Variables:
`ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN` (read-only, for client repos), `TALLY_SIGNING_SECRET`, `WORKER_URL`, `WORKER_SECRET`.

## Build phases

| Phase | Build | Done when |
|---|---|---|
| 1 | Repo, Next.js app, Supabase login, client list, uploads | Team can log in, add a client and upload files |
| 2 | Steps 1 and 3 with the two approval screens | Fact sheet and keyword plan for Doodles look right |
| 3 | Steps 4–9 (writing, SEO, AEO, checks, export) | Handover for Doodles matches the quality bar |
| 4 | Browser worker: site read, text-fit test | Homepage "current vs new" rows are fit-tested |
| 5 | Tally webhook, post-build audit, change file | Full loop works for a second client |

## Quality bar (test case)

Use **Doodles Baking Institute** as the test client. Reference outputs are in `docs/reference/`:
- `Doodles-Website-SEO-Developer-Handover.md` (the target quality)
- `Doodles-Developer-Changes-28-Nov.md` (post-build change file)
Client site repo: `Pixelizt/doodles-dev`. A new client run must reach this level before we call a phase done.
