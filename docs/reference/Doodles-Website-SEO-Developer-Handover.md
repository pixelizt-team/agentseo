# Doodles Baking Institute · SEO & AEO Developer Handover
## Homepage + Corporate Gifting page + 9 new pages

**Version:** Final V3 · 27 November 2026 (all pages in one file) · **Prepared by:** Pixelizt
**Homepage source:** approved draft, repo `Pixelizt/doodles-dev`, commit `c669ea3` (v14, client round 25 Nov) · https://doodles-homepage-draft.vercel.app/
**Gifting page source:** approved wireframe `doodles-christmas-gifting-wireframe.svg` (V1) + Christmas Google Ads master brief
**Keyword source:** Doodles Website SEO Content & Developer Handover (162-keyword map, Page 1 cluster) + Christmas brief ad groups 1 and 2

---

## 0. Read this first

**What is in this file**

| Part | Pages | What the developer does |
|---|---|---|
| A | Homepage `/` | Layout stays exactly as the approved draft. Change only the listed text, links, alt text, head tags and schema. |
| B | Corporate Gifting `/corporate-gifting-bangalore` | Build to the approved wireframe. Use the final copy, headings, alt text and schema listed. |
| C | 9 new pages (courses, weekend, fees, cake, workshops, business, career guide) | Build new, in the homepage design system, from the full section-by-section content. |
| D | All pages | Launch checklist and client confirmations. |

**For the homepage and the gifting page, the layout does not change.** Same sections, same order, same components, same spacing, same number of cards, tabs, FAQs and photos. This handover only changes:

1. Text inside existing elements (headings, lines, alt text, FAQ wording)
2. Link targets on existing elements (internal links)
3. Head tags, robots, canonical and structured data

**How to use the tables**

| Column | Meaning |
|---|---|
| Element | What it is on the page |
| Where | The class, id or element in `index.html` (homepage) or the wireframe slot (gifting page) |
| Current / Wireframe | What is there now |
| New (use this) | Final text. **Keep as is** = do not touch. `[text](/url)` = make that text a link to that URL |
| Length | Characters now → new. ✓ = tested in the draft's own code at 375, 768 and 1440 px: no extra line, no section height change. ⚠ = gifting page, check on build (not built yet). n/a = not visible on the page |
| Note | Why, or what to confirm |

**How the homepage text was tested.** Every visible homepage change was applied to a copy of the draft code (`Pixelizt/doodles-dev`, v14) and measured in Chrome at 375, 768 and 1440 px. Any change that added a line or changed a section height was dropped and marked "Keep as is" with the reason. What remains fits the current layout.

**Three rules for the developer**

- **Fit rule:** if any new line wraps onto an extra line and pushes the layout, use the current text for that element and tell Pixelizt. Never change font size, spacing or the grid to make text fit.
- **Link rule:** a link to a page that is not live yet stays plain text until that page is published. Links to the corporate gifting page are permanent, because its URL is evergreen.
- **Marker rule:** `[VERIFY]`, `[DATE]` and `[landmark]` never go live. Fill them with confirmed facts, or hide that line. The existing `confirm` flags on the draft stay hidden until the client signs off, as they are now.

**URL format.** `vercel.json` has `cleanUrls: true` and `trailingSlash: false`, so every URL is written without a trailing slash: `/courses/beginner-baking`, not `/courses/beginner-baking/`. Use this format for all 10 SEO pages. (The earlier copy deck showed trailing slashes. This file replaces it, and all URLs in Part C are already fixed.)

| Page | URL |
|---|---|
| Homepage | `/` |
| Beginner Baking Course | `/courses/beginner-baking` |
| Intermediate Baking Course | `/courses/intermediate-baking` |
| Professional Baking Diploma | `/courses/professional-baking-diploma` |
| Weekend Baking Classes | `/weekend-baking-classes` |
| Fees & Admissions | `/baking-course-fees` |
| Baking Career Guide | `/blog/baking-career-guide` |
| Home Baking Business (conditional) | `/home-baking-business` |
| Corporate Gifting (Christmas campaign now) | `/corporate-gifting-bangalore` |
| Corporate gifting thank-you | `/corporate-gifting-thank-you` |


---

# PART A · Homepage (`/`)

## A1. Page summary

| Item | Value |
|---|---|
| Role | The brand and course hub. Ranks for the broad "baking institute / classes / courses in Bangalore" cluster and sends visitors to each course page. |
| Primary keyword | baking institute in bangalore |
| Main variants | baking classes in bangalore, baking courses in bangalore, doodles baking institute, baking academy in bangalore, bakery training, baking classes in hbr layout |
| Local variants | Kalyan Nagar, Hennur, Hebbal, Banaswadi, HRBR Layout, Kammanahalli (already on the page as plain text) |
| Never used on the page | "best", "top", "No.1" versions of any keyword. Track them in Search Console only. |
| Not targeted here | Course-specific terms (beginner, diploma, weekend, fees). They belong to their own pages. Corporate gifting terms belong to the gifting page. |

## A2. Keyword placement map

Each keyword appears where it reads naturally. No keyword is repeated just to raise a count.

| Keyword | Where it goes | Exact or natural |
|---|---|---|
| baking institute in bangalore | SEO title · About paragraph 1 · H1 (hidden part + visible kicker read as "Baking institute in HBR Layout, Bangalore") · footer tagline | Exact in title and About |
| doodles baking institute | Meta description · chef bio · logo alt · About paragraph 1 · alt text (one) · schema name | Exact |
| baking classes in bangalore | About H2 (already live) · meta description · OG title | Exact |
| baking courses in bangalore | About paragraph 2 · courses eyebrow ("Our baking courses") | Exact in About |
| baking academy in bangalore | FAQ question 8 ("Where is the baking academy") · schema alternateName | Natural |
| bakery training / bakery courses | Not placed on the homepage (no natural spot in the approved copy). Owned by the Intermediate and Diploma pages; tracked here only | Tracking |
| baking classes in hbr layout / baking institute in hbr layout | H1 kicker · Why Doodles sub line · Visit H2 (already live) · SEO title | Natural |
| cake making classes | Gallery alt ("made in a cake class") only. The current About wording "Cake making classes" gives way to "Our baking courses in Bangalore", the bigger keyword; the cake cluster belongs to the cake page | Natural |
| baking classes near me + area names | Visit "Easy to reach from" list · About paragraph 3 · schema areaServed · Google Business Profile | Plain text only, never links |
| eggless / vegan / Jain baking | Why Doodles, About, FAQ (already live) | Keep |

## A3. Final heading outline (in page order)

One H1. Every H2 is a section. H3s only sit under their H2. Eyebrow lines, card badges, the hero label, FAQ questions (`<summary>`) and footer titles are **not** headings.

```
H1  Baking institute in HBR Layout, Bangalore · Pastry, learnt by hand.
    (visible: "HBR Layout, Bangalore" + "Pastry, learnt by hand."; "Baking institute in" is the visually hidden span)
 H2  Doodles in numbers                                   (screen-reader only, as now)
 H2  Pick the course that fits your goal
  H3  Beginner baking                    → link /courses/beginner-baking
  H3  Intermediate baking                → link /courses/intermediate-baking
  H3  Professional diploma               → link /courses/professional-baking-diploma
  H3  Find my course                     (quiz)
 H2  What you'll make · One piece at a time
  H3  Bonbons · Entremets · Showpieces · Cupcakes
 H2  In the kitchen · Watch the hands
 H2  Chef Suman Sasanapuri                                [VERIFY name]
 H2  Small batches. Real skills. A business you can run.
 H2  Inside a batch
 H2  1,000+ students since 2020
 H2  Don't take our word for it.
 H2  More ways to bake with us
  H3  Cakes & desserts · Corporate hampers · Consulting & custom batches · Live online classes
 H2  Baking classes in Bangalore, taught the hands-on way
 H2  Questions
 H2  Our kitchen in HBR Layout
 H2  Your baking career starts with one call.
```


## A4. Head tags

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| SEO title | `<title>` | Baking Classes in HBR Layout \| Doodles Baking Institute | Baking Institute in Bangalore \| Doodles, HBR Layout | n/a | Primary keyword first. 51 characters, fits in Google without cutting. |
| Meta description | `meta[name=description]` | Hands-on baking courses in HBR Layout, Bengaluru. Beginner ₹55,000, Intermediate ₹1,15,000, Diploma ₹1,80,000. Weekday or weekend batches. Book a free callback. | Hands-on baking classes in Bangalore at Doodles Baking Institute, HBR Layout. Beginner, intermediate and diploma courses, weekday or weekend. Book a callback. | n/a | Keeps the brand, the area and the three course levels. Fees stay visible on the page and in schema. |
| Canonical | `link[rel=canonical]` | (missing) | https://doodlesbaking.com/ |  | Add. Use the final production domain [VERIFY]. |
| Robots meta | `meta[name=robots]` | noindex | index, follow | n/a | Change only on production. Keep noindex on the Vercel preview. |
| Robots header | `vercel.json X-Robots-Tag` | noindex, nofollow | (remove on production) | n/a | The header blocks indexing even if the meta tag is fixed. Remove it from the production deployment only. |
| OG title | `og:title` | Doodles Baking Institute, Bengaluru | Doodles Baking Institute \| Baking Classes in Bangalore | n/a |  |
| OG description | `og:description` | Hands-on baking and pastry courses in HBR Layout, Bengaluru. Small batches, and you do every step yourself. | **Keep as is** |  |  |
| OG url | `og:url` | https://doodles-homepage-draft.vercel.app/ | https://doodlesbaking.com/ | n/a | Production domain. |
| OG image alt | `og:image:alt` | Pastry, learnt by hand. Baking classes in HBR Layout, Bangalore, by Doodles Baking Institute | Pastry, learnt by hand. Doodles Baking Institute, a baking institute in HBR Layout, Bangalore | n/a |  |


## A5. Section by section

Sections follow the live page top to bottom. "Keep as is" means do not touch that element. Only the elements listed change.


### HP-01 · Announcement bar  
`.ann` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Bar text | `.ann-l` | New batch starts Tue 24 Nov · Small batches · Reserve your seat | **Keep as is** |  | Dynamic dates. No SEO change needed. |

### HP-02 · Header and menu  
`.hd, #menu` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Logo alt | `.hd-logo img` | Doodles | Doodles Baking Institute | n/a | Brand name in full, once. |
| Nav: Corporate hampers | `.hd-nav a.p3` | Corporate hampers → #more | Corporate hampers → /corporate-gifting-bangalore | n/a | Permanent link (the URL is evergreen). Same in the mobile menu. |
| Menu: Courses & fees | `#menu a[href='#courses']` | Courses & fees → #courses | Courses & fees → /baking-course-fees | n/a | Only once the fees page is live. Until then keep #courses. |
| All other nav items | `.hd-nav, #menu` | (as live) | **Keep as is** |  | Keep labels and on-page anchors. |

### HP-03 · Hero  
`section.hero` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Hero image alt | `.h-media img` | A pear entremet made in class at Doodles, on a black glass board | Pear entremet made by students at Doodles Baking Institute, Bangalore | n/a |  |
| Label over image | `p.h-label` | These pears are pastry. Entremets made in class | **Keep as is** |  | Decorative (aria-hidden). Not a heading. Leave as is. |
| H1, hidden part | `h1 .h-k-x` | Baking classes in  | Baking institute in  | n/a | Visually hidden, read by Google and screen readers. Visible H1 does not change. |
| H1, visible kicker | `h1 .h-k` | HBR Layout, Bangalore | **Keep as is** |  |  |
| H1, visible headline | `h1 .ln` | Pastry, learnt by hand. | **Keep as is** |  |  |
| Intro line | `p.h-p` | Courses of 1 to 3 months on weekdays, or longer on weekends. Small batches, and you do every step yourself. | **Keep as is** |  | Tested: adding 'Baking' wraps an extra line at 768 px. Keep. |
| Text link | `a.h-lnk` | See courses & fees → #courses | See courses & fees → /baking-course-fees | n/a | Internal link to the fees page once live. Until then keep #courses. |
| Buttons and next-batch box | `.h-cta, .h-next` | (as live) | **Keep as is** |  |  |

### HP-04 · Stats and placement logos  
`section.stats` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 (screen-reader only) | `h2#stats-h` | Doodles in numbers | **Keep as is** |  | Hidden H2 is fine. Keeps the heading order H1 → H2. |
| Stats list | `.stats li` | (as live) | **Keep as is** |  | Award line stays behind its confirm flag. |
| Placement line | `p.plc-t` | We're tied up with these brands to place our students. | **Keep as is** |  | [VERIFY] Show logos only with written proof of each tie-up. Otherwise hide the whole strip. |
| Logo alts | `.stats img` | Smoor / Theobroma / Blue Tokai Coffee Roasters / Taj Hotels | Smoor logo / Theobroma logo / Blue Tokai Coffee Roasters logo / Taj Hotels logo | n/a | Plain brand names. No keywords in partner logos. |

### HP-05 · Courses  
`section#courses` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p.cap.mu` | Our courses | Our baking courses | 11→18 (+64%) ✓ |  |
| H2 | `h2#courses-h` | Pick the course that fits your goal | **Keep as is** |  | Tested: a longer H2 wraps at 375 and 768 px. Keep. The eyebrow carries 'baking courses'. |
| Card 1 H3 | `.crs-c:nth(1) h3` | Beginner baking | [Beginner baking](/courses/beginner-baking) | n/a | Wrap the H3 text in a link. Same style as now (inherit colour, no underline). |
| Card 2 H3 | `.crs-c:nth(2) h3` | Intermediate baking | [Intermediate baking](/courses/intermediate-baking) | n/a | Same. |
| Card 3 H3 | `.crs-c:nth(3) h3` | Professional diploma | [Professional diploma](/courses/professional-baking-diploma) | n/a | Link only. Visible text stays, so the card header does not wrap. |
| Card text, badges, bullets | `.crs-c` | (as live) | **Keep as is** |  | Client-approved. Keep. |
| Syllabus links | `a.crs-syl` | View full syllabus → | **Keep as is** |  | Add title attribute: 'Beginner baking course syllabus (PDF)' and so on. [VERIFY] Card 2 says 2 months but its PDF is named 2-5-month. |
| Course finder line | `.crs p.serif` | Not sure which course is right for you? | **Keep as is** |  | Not a heading. Keep. |

### HP-06 · Course finder quiz  
`form#find` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Image 1 alt | `#find img (1)` | Students working at their benches in the Doodles kitchen | Students at their benches during a baking class at Doodles, HBR Layout | n/a |  |
| H3 | `#find h3` | Find my course | **Keep as is** |  | H3 under the Courses H2. Correct. |
| Image 2 alt | `#find img (2)` | Entremets plated in class at Doodles | **Keep as is** |  |  |
| Questions and answers | `#find legend, label` | (as live) | **Keep as is** |  |  |

### HP-07 · What you'll make  
`section#make` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#make-h` | What you'll make · One piece at a time | **Keep as is** |  |  |
| Bonbons alt | `piece-mushroom-bonbon img` | A mushroom bonbon made in class | A mushroom chocolate bonbon made in the professional diploma class | n/a |  |
| Entremets alt | `piece-pear-entremet img` | A pear entremet made in class | A pear entremet made in the professional diploma class at Doodles | n/a |  |
| Showpieces alt | `piece-masquerade img` | A three-tier masquerade showpiece cake | A three-tier masquerade showpiece cake made in the intermediate baking course | n/a |  |
| Cupcakes alt | `piece-chocolate-cupcake img` | A chocolate cupcake with a hazelnut on top, made in class | A chocolate cupcake with a hazelnut on top, made in the beginner baking course | n/a |  |
| 'Taught in' lines | `.pieces p (after 'Taught in')` | Professional diploma · 3 months (and others) | [Professional diploma · 3 months](/courses/professional-baking-diploma) and so on | n/a | Link each line to its course page. Card 3 → intermediate, card 4 → beginner. |
| H3s and card text | `.pieces h3, p.mu` | (as live) | **Keep as is** |  |  |

### HP-08 · In the kitchen video  
`section#watch` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#watch-h` | In the kitchen · Watch the hands | **Keep as is** |  |  |
| Video label | `video aria-label` | (as live) | **Keep as is** |  | Already descriptive. |
| Step list | `.watch li` | (as live) | **Keep as is** |  |  |

### HP-09 · Chef Suman  
`section#chef` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#chef-h` | Chef Suman Sasanapuri | **Keep as is** |  | [VERIFY] Display name: Suman Sasanapuri or Sai Sumani. Use one name everywhere, schema too. |
| Bio | `#chef p (bio)` | She opened Doodles in 2020. More than a thousand students have trained here since, and many now run their own cafés, home bakeries and baking classes. After the course, she and the team are still a WhatsApp message away. | **Keep as is** |  | Tested: the full brand name adds a line on mobile. Keep. Schema links the founder to the institute instead. |
| Awards list | `#chef li` | (as live) | **Keep as is** |  | [VERIFY] Every award stays hidden until proof arrives. |

### HP-10 · Why Doodles  
`section#why` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#why-h` | Small batches. Real skills. A business you can run. | **Keep as is** |  | Brand line. Keep. |
| Sub line | `p.ya-sub` | What every batch gets, in our kitchen in HBR Layout. | What every batch gets at our baking institute in HBR Layout. | 52→60 (+15%) ✓ | Local keyword, natural. |
| Four points | `#why li` | (as live) | **Keep as is** |  | Already covers eggless, business and support. |

### HP-11 · Inside a batch  
`section.inside` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#inside-h` | Inside a batch | **Keep as is** |  |  |
| Sub line | `.inside p.mu` | Clips filmed in our kitchen. Each student works on their own cake. | **Keep as is** |  |  |

### HP-12 · Graduates  
`section#graduates` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#grads-h` | 1,000+ students since 2020 | **Keep as is** |  |  |
| Alt 1 | `graduate-chef-coat-purple-cake-flowers` | A graduate in her chef coat arranging sugar flowers on her purple cake | A Doodles graduate in her chef coat arranging sugar flowers on her purple cake | n/a |  |
| Alt 2 | `graduates-chef-hat-blue-red-cakes` | Two graduates in chef coats with their blue and red tiered cakes | **Keep as is** |  |  |
| Alt 3 | `graduate-chef-coat-purple-tiered-cake` | A graduate in her chef coat with her purple tiered cake | A baking course graduate in her chef coat with her purple tiered cake | n/a |  |
| Alt 4 | `graduate-placing-red-sugar-roses` | A graduate placing red sugar roses | **Keep as is** |  |  |
| Alt 5 | `graduates-chef-coats-purple-cake` | Two graduates in chef coats with their purple showpiece cake | **Keep as is** |  |  |
| Alt 6 | `graduate-blue-tiered-cake` | A graduate with her blue tiered cake | **Keep as is** |  |  |
| Alt 7 | `graduate-white-gold-showpiece` | A graduate holding her white and gold showpiece | A graduate of Doodles Baking Institute, Bangalore, holding her white and gold showpiece | n/a | One alt on the page carries the full location. Not more. |
| Alt 8 | `graduate-chef-hat-blue-red-cake` | A graduate in a chef's hat with a blue and red cake | **Keep as is** |  |  |

### HP-13 · Student reviews  
`section#reviews` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#voices-h` | Don't take our word for it. | **Keep as is** |  |  |
| Rating line | `p.rv-big, p.rv-cnt` | 4.4 out of 5 on Google · 307 reviews | **Keep as is** |  | [VERIFY] Update to the live figure at launch. Never add review or rating schema for these. |
| Video still alts | `.rv-vid img` | (as live) | **Keep as is** |  |  |

### HP-14 · More from Doodles  
`section#more` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#more-h` | More ways to bake with us | **Keep as is** |  |  |
| Tab panels H3 | `#order h3 … #online h3` | Cakes & desserts / Corporate hampers / Consulting & custom batches / Live online classes | **Keep as is** |  |  |
| Hampers text | `#hampers p.mb-d` | Diwali and Christmas hampers, snack and dessert boxes, and bulk orders for teams. | **Keep as is** |  |  |
| Hampers button | `#hampers a.btn` | Enquire for bulk orders → WhatsApp | See corporate gifting → /corporate-gifting-bangalore | n/a | Permanent internal link. Label works all year, not only at Christmas. |
| Panel image alts | `.mb-p img` | (as live) | **Keep as is** |  | Already descriptive. |

### HP-15 · About Doodles  
`section#about` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#about-h` | Baking classes in Bangalore, taught the hands-on way | **Keep as is** |  | Already carries 'baking classes in Bangalore'. Keep. |
| Paragraph 1 | `.ab-copy p (1)` | Doodles Baking Institute is a hands-on baking school on the third floor of HBR Layout 2nd Block, in north-east Bangalore. Chef Suman opened it in 2020, and more than 1,000 students have trained here since. Many now run their own cafés, home bakeries and baking classes. | Doodles Baking Institute is a hands-on baking institute in Bangalore, on the third floor of HBR Layout 2nd Block. Chef Suman opened it in 2020, and more than 1,000 students have trained here since. Many now run their own cafés, home bakeries and baking classes. | 269→261 (-3%) ✓ | Opening sentence is the answer AI tools quote: who, what, where. |
| Paragraph 2 | `.ab-copy p (2)` | Cake making classes start with the one-month Beginner course. Intermediate moves on to fondant, tiered cakes, macarons and breads, and the three-month diploma covers entremets, choux, croissants and chocolate work. Eggless, vegan, gluten-free, sugar-free and Jain recipes are taught all the way through. | Our baking courses in Bangalore start with the one-month [Beginner course](/courses/beginner-baking). [Intermediate](/courses/intermediate-baking) adds fondant, tiered cakes, macarons and breads, and the three-month [diploma](/courses/professional-baking-diploma) covers entremets, choux, croissants and chocolate work. Eggless, vegan, gluten-free, sugar-free and Jain recipes are taught all the way through. | 303→308 (+2%) ✓ | Three course links. Tested: same 4 lines as now on desktop. |
| Paragraph 3 | `.ab-copy p (3)` | Classes are in English, Hindi, Tamil, Telugu and Kannada, on weekdays or weekends, with live online classes if you can't travel. The kitchen is easy to reach from Kalyan Nagar, Hennur, Hebbal, Banaswadi and Kammanahalli. | Classes are in English, Hindi, Tamil, Telugu and Kannada, on weekdays or [weekends](/weekend-baking-classes), with live online classes if you can't travel. The kitchen is easy to reach from Kalyan Nagar, Hennur, Hebbal, Banaswadi and Kammanahalli. | 220→220 (+0%) ✓ | Weekend link. Area names stay plain text. |
| Image alt | `.ab-ph img` | A batch of Doodles students in aprons with the entremets they made | A batch of students at Doodles Baking Institute with the entremets they made | n/a |  |

### HP-16 · FAQ  
`section#faq` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p.cap.mu` | Before you enrol | **Keep as is** |  |  |
| H2 | `h2#faq-h` | Questions | **Keep as is** |  | Keep: a longer H2 would wrap in the left column. The eyebrow, the questions and FAQPage schema carry the keywords. |
| Intro | `#faq p.mu` | Still unsure? Talk to us on WhatsApp or call +91 87625 53092. | **Keep as is** |  |  |
| Q1 | `summary (1)` | Do I need any baking experience? | **Keep as is** |  |  |
| A1 | `details p (1)` | No. The Beginner course starts from scratch, and every technique is shown step by step at the bench. | No. The [Beginner course](/courses/beginner-baking) starts from scratch, and every technique is shown step by step at the bench. | 100→100 (+0%) ✓ |  |
| Q2 | `summary (2)` | What are the fees? Can I pay in instalments? | What are the course fees? Can I pay in instalments? | 44→51 (+16%) ✓ | Tested: fits the same rows on mobile. |
| A2 | `details p (2)` | ₹55,000 for the 1-month Beginner course, ₹1,15,000 for Intermediate and ₹1,80,000 for the 3-month Professional diploma. Weekend courses cost the same. The full kit is included. For instalments, ask us on WhatsApp for the current options. | ₹55,000 for the 1-month Beginner course, ₹1,15,000 for Intermediate and ₹1,80,000 for the 3-month Professional diploma. Weekend courses cost the same. The full kit is included. See [full fee details](/baking-course-fees), or ask us on WhatsApp about instalments. | 237→239 (+1%) ✓ | Fees page link. |
| Q3 | `summary (3)` | What are the class timings? | **Keep as is** |  | Tested: a longer question wraps on mobile. The answer carries the weekend link. |
| A3 | `details p (3)` | Classes run Tuesday to Sunday, 9:30 am to 4 pm. Monday is our weekly off. A new weekday batch starts every month and a new weekend batch every two months. | Classes run Tuesday to Sunday, 9:30 am to 4 pm. Monday is our weekly off. A new weekday batch starts every month, and new [weekend baking classes](/weekend-baking-classes) start every two months. | 154→168 (+9%) ✓ | Weekend link. |
| Q4 / A4 | `summary (4)` | How many students are in a batch? | **Keep as is** |  | [VERIFY] Add the real number if the client gives one. |
| Q5 / A5 | `summary (5)` | Are the recipes eggless? | **Keep as is** |  |  |
| Q6 | `summary (6)` | Will you help me start a business? | Will you help me start a baking business? | 34→41 (+21%) ✓ |  |
| A6 | `details p (6)` | Yes. The courses include business lessons such as costing, licensing and Instagram marketing, and the longer courses add paid ads. After the course you can message us for help. Many students have opened their own cafés, home bakeries and baking classes. | **Keep as is** |  | When /home-baking-business is published, link 'business lessons' to it. Until then no link. |
| Q7 / A7 | `summary (7)` | Will I get a certificate at the end? | **Keep as is** |  | [VERIFY] 'Doodles certificate'. Never 'accredited'. |
| Q8 | `summary (8)` | Where exactly is the academy, and is there parking? | Where is the baking academy, and is there parking? | 51→50 (-2%) ✓ | Covers 'baking academy' searches. |
| A8 | `details p (8)` | We're on the 3rd floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru 560043. Landmark: near [landmark]. For parking, message us before your first visit and we'll tell you where to park. | **Keep as is** |  | [VERIFY] landmark. |
| Q9 / A9 | `summary (9)` | Which languages do you teach in? | **Keep as is** |  |  |
| Q10 / A10 | `summary (10)` | I live outside Bengaluru. Can I still join? | **Keep as is** |  |  |

### HP-17 · Visit us  
`section#visit` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p.cap.mu` | Visit us | **Keep as is** |  |  |
| H2 | `h2#visit-h` | Our kitchen in HBR Layout | **Keep as is** |  | Keep: already has the local term, and a longer H2 would wrap. |
| Address, hours, contacts | `#visit li` | (as live) | **Keep as is** |  | Must match Google Business Profile exactly (NAP). |
| Area list | `#visit li (areas)` | Kalyan Nagar … Manyata Tech Park | **Keep as is** |  | Plain text, not links. Do not add keyword pages for areas. |

### HP-18 · Callback  
`section#callback` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2#cbk-h` | Your baking career starts with one call. | **Keep as is** |  |  |
| Form | `form.cb` | (as live) | **Keep as is** |  | Fields already have labels. Keep. |

### HP-19 · Footer  
`footer.ft` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Logo alt | `.ft img` | Doodles Baking Institute | **Keep as is** |  |  |
| Tagline | `.ft p (1)` | Hands-on baking and pastry courses in HBR Layout, Bengaluru, since 2020. | Baking institute in HBR Layout, Bangalore. Hands-on courses since 2020. | 72→71 (-1%) ✓ |  |
| Course link 1 | `.ft li (courses 1)` | Beginner baking · 1 month → #courses | Beginner baking · 1 month → /courses/beginner-baking | n/a |  |
| Course link 2 | `.ft li (courses 2)` | Intermediate baking · 2 months → #courses | Intermediate baking · 2 months → /courses/intermediate-baking | n/a | [VERIFY] duration. |
| Course link 3 | `.ft li (courses 3)` | Professional diploma · 3 months → #courses | Professional diploma · 3 months → /courses/professional-baking-diploma | n/a |  |
| Corporate hampers | `.ft li (courses 5)` | Corporate hampers → #more | Corporate hampers → /corporate-gifting-bangalore | n/a | Permanent, as in the header. |
| Optional extra links | `.ft ul (courses)` | (none) | Weekend classes → /weekend-baking-classes · Fees & admissions → /baking-course-fees |  | Two more list items in the same column. Add only if the column still lines up on mobile. |
| Blog link | `.ft li.cf-only (Blog)` | Blog → # | Blog → /blog/baking-career-guide | n/a | Points to the career guide until a blog index exists. |

### HP-20 · Photo gallery pop-up  
`dialog.gmodal` · Layout: unchanged

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Title | `p.gm-h` | Made by our students, in our kitchen | **Keep as is** |  |  |
| Celebration alt | `gal-celebration` | A hand-painted lotus cake on a gold stand, made in class at Doodles | A hand-painted lotus celebration cake on a gold stand, made in a cake class at Doodles | n/a |  |
| Fondant alt | `gal-fondant` | Black and gold fondant tiers with lace and a red sugar rose, made in class at Doodles | **Keep as is** |  |  |
| Other gallery alts | `dialog img` | (as live) | **Keep as is** |  | Already describe the bake and say 'made in class at Doodles'. |


## A6. Internal links on the homepage (summary)

All links sit on existing text or buttons. No new buttons, cards or sections.

| # | Anchor text | Target | Location | When to switch on |
|---|---|---|---|---|
| 1 | Beginner baking | `/courses/beginner-baking` | Course card 1 H3 | When the page is live |
| 2 | Intermediate baking | `/courses/intermediate-baking` | Course card 2 H3 | When live |
| 3 | Professional diploma | `/courses/professional-baking-diploma` | Course card 3 H3 | When live |
| 4 | See courses & fees | `/baking-course-fees` | Hero text link | When live (until then `#courses`) |
| 5 | Professional diploma · 3 months / Intermediate baking · 2 months / Beginner baking · 1 month | matching course page | "Taught in" lines, What you'll make | When live |
| 6 | Beginner course · Intermediate · diploma | three course pages | About paragraph 2 | When live |
| 7 | weekends | `/weekend-baking-classes` | About paragraph 3 | When live |
| 8 | Beginner course | `/courses/beginner-baking` | FAQ answer 1 | When live |
| 9 | full fee details | `/baking-course-fees` | FAQ answer 2 | When live |
| 10 | weekend baking classes | `/weekend-baking-classes` | FAQ answer 3 | When live |
| 11 | Corporate hampers | `/corporate-gifting-bangalore` | Header nav, mobile menu, footer | Now (permanent) |
| 12 | See corporate gifting | `/corporate-gifting-bangalore` | More from Doodles, Corporate hampers panel button | Now (permanent) |
| 13 | Footer course links | three course pages | Footer, Courses column | When live |
| 14 | Blog | `/blog/baking-career-guide` | Footer bottom row | When the guide is live |
| 15 | Courses & fees | `/baking-course-fees` | Mobile menu | When live |
| 16 | business lessons | `/home-baking-business` | FAQ answer 6 | Only if that conditional page is published |

**Links that stay as they are:** WhatsApp buttons, tel: and mailto: links, Google Maps, Instagram, syllabus PDFs, on-page anchors (`#courses`, `#chef`, `#reviews`, `#faq`, `#visit`, `#callback`), `/privacy`.

**Link style:** links inside headings and paragraphs inherit the existing text style. Body-text links use the site's existing `.lnk` underline style. No `nofollow` on internal links.

## A7. Alt text and AEO rules used on this page

**Alt text**
- Describe what is in the photo first. Add "Doodles", the course name or the location only where it reads naturally.
- Only one alt on the page names the full location ("Doodles Baking Institute, Bangalore"), plus the hero. The rest describe the bake or the student.
- Partner logos: brand name + "logo". No keywords.
- Decorative images and the hero label keep `alt=""` or `aria-hidden` as now.
- File names already describe the photo. Do not rename the existing files.

**AEO (answer engines: Google AI Overviews, ChatGPT, Perplexity, Gemini)**
- The About paragraph 1 opening sentence is the entity statement AI tools quote: name, what it is, where, since when. Keep it as written.
- Use the same facts everywhere: the same name, address, phone, hours, founding year and fees on the page, in schema, in the footer and on the Google Business Profile. Mismatches make AI tools leave a business out.
- FAQ answers start with the direct answer ("No.", "Yes.", "₹55,000…"), then one line of detail. Keep that pattern for any FAQ edits.
- FAQ text and FAQPage schema must match word for word.
- Keep the visible FAQ inside `<details>` / `<summary>` as now; the answers must be in the HTML on page load (not fetched by JavaScript).


## A8. Structured data (replace the three current JSON-LD blocks)

Remove every `[VERIFY]` value or fill it before launch. Keep the existing VideoObject block, only change its URLs to the production domain.

**Block 1: Organization (EducationalOrganization + LocalBusiness)**
```json
{
  "@context": "https://schema.org",
  "@type": [
    "EducationalOrganization",
    "LocalBusiness"
  ],
  "@id": "https://doodlesbaking.com/#organization",
  "name": "Doodles Baking Institute",
  "alternateName": [
    "Doodles Baking Academy",
    "Doodles Baking"
  ],
  "url": "https://doodlesbaking.com/",
  "description": "Doodles Baking Institute is a hands-on baking institute in HBR Layout, Bangalore, founded in 2020. It runs beginner, intermediate and professional diploma baking courses on weekdays and weekends.",
  "foundingDate": "2020",
  "founder": {
    "@type": "Person",
    "name": "Suman Sasanapuri [VERIFY]",
    "jobTitle": "Founder and Chef"
  },
  "image": "https://doodlesbaking.com/assets/img/pear-entremet-hero-wide.jpg",
  "logo": "https://doodlesbaking.com/assets/img/logo-cream-440.webp",
  "telephone": "+91 87625 53092",
  "email": "doodlesbakinginstitute@gmail.com",
  "priceRange": "₹55,000 to ₹1,80,000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3rd Floor, HBR Layout 2nd Block, Stage 1, HBR Layout",
    "addressLocality": "Bengaluru",
    "addressRegion": "Karnataka",
    "postalCode": "560043",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "[VERIFY from Google Business Profile]",
    "longitude": "[VERIFY]"
  },
  "hasMap": "https://maps.app.goo.gl/P1TQUHW5YHfwzaoWA",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "areaServed": "(keep the current list: Bengaluru, Kalyan Nagar, Hennur, Hebbal, Banaswadi, HRBR Layout, Kammanahalli, RT Nagar, Manyata Tech Park)",
  "knowsLanguage": [
    "en",
    "hi",
    "ta",
    "te",
    "kn"
  ],
  "sameAs": [
    "https://maps.app.goo.gl/P1TQUHW5YHfwzaoWA",
    "https://www.instagram.com/doodlesbakery.in/"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Baking courses",
    "itemListElement": [
      {
        "@type": "Offer",
        "price": "55000",
        "priceCurrency": "INR",
        "itemOffered": {
          "@type": "Course",
          "name": "Beginner Baking Course",
          "url": "https://doodlesbaking.com/courses/beginner-baking",
          "description": "1 month on weekdays or 2 months on weekends.",
          "provider": {
            "@id": "https://doodlesbaking.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "price": "115000",
        "priceCurrency": "INR",
        "itemOffered": {
          "@type": "Course",
          "name": "Intermediate Baking Course",
          "url": "https://doodlesbaking.com/courses/intermediate-baking",
          "description": "[VERIFY] months on weekdays or 4 months on weekends.",
          "provider": {
            "@id": "https://doodlesbaking.com/#organization"
          }
        }
      },
      {
        "@type": "Offer",
        "price": "180000",
        "priceCurrency": "INR",
        "itemOffered": {
          "@type": "Course",
          "name": "Professional Baking Diploma",
          "url": "https://doodlesbaking.com/courses/professional-baking-diploma",
          "description": "3 months on weekdays or 6 months on weekends.",
          "provider": {
            "@id": "https://doodlesbaking.com/#organization"
          }
        }
      }
    ]
  }
}
```

**Block 2: WebSite**
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://doodlesbaking.com/#website",
  "url": "https://doodlesbaking.com/",
  "name": "Doodles Baking Institute",
  "publisher": {
    "@id": "https://doodlesbaking.com/#organization"
  },
  "inLanguage": "en-IN"
}
```

**Block 3: FAQPage** (must match the visible FAQ text word for word, minus link markup)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do I need any baking experience?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The Beginner course starts from scratch, and every technique is shown step by step at the bench."
      }
    },
    {
      "@type": "Question",
      "name": "What are the course fees? Can I pay in instalments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "₹55,000 for the 1-month Beginner course, ₹1,15,000 for Intermediate and ₹1,80,000 for the 3-month Professional diploma. Weekend courses cost the same. The full kit is included. See full fee details, or ask us on WhatsApp about instalments."
      }
    },
    {
      "@type": "Question",
      "name": "What are the class timings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Classes run Tuesday to Sunday, 9:30 am to 4 pm. Monday is our weekly off. A new weekday batch starts every month, and new weekend baking classes start every two months."
      }
    },
    {
      "@type": "Question",
      "name": "How many students are in a batch?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We keep batches small so the chef can check every bake."
      }
    },
    {
      "@type": "Question",
      "name": "Are the recipes eggless?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We teach eggless options, along with vegan, gluten-free, sugar-free (diabetic-friendly) and Jain recipes. Halal ingredients are available."
      }
    },
    {
      "@type": "Question",
      "name": "Will you help me start a baking business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The courses include business lessons such as costing, licensing and Instagram marketing, and the longer courses add paid ads. After the course you can message us for help. Many students have opened their own cafés, home bakeries and baking classes."
      }
    },
    {
      "@type": "Question",
      "name": "Will I get a certificate at the end?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Everyone who finishes a course gets a Doodles certificate."
      }
    },
    {
      "@type": "Question",
      "name": "Where is the baking academy, and is there parking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We're on the 3rd floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru 560043. Landmark: near [landmark]. For parking, message us before your first visit and we'll tell you where to park."
      }
    },
    {
      "@type": "Question",
      "name": "Which languages do you teach in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "English, Hindi, Tamil, Telugu and Kannada."
      }
    },
    {
      "@type": "Question",
      "name": "I live outside Bengaluru. Can I still join?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Students travel from across Bengaluru and from other cities to join a batch. If you can't travel, start with an online class."
      }
    }
  ]
}
```

**Block 4: VideoObject** · Keep as is. Change `thumbnailUrl` and `contentUrl` to the production domain.


**Never add:** `aggregateRating` or `review` from Google reviews, awards or accreditation the client has not proved.


---

# PART B · Corporate Gifting page, Christmas campaign (`/corporate-gifting-bangalore`)

## B1. Page summary

| Item | Value |
|---|---|
| Role | Doodles' permanent corporate gifting page. Right now it carries the Christmas campaign and is the Google Ads landing page; after Christmas the same URL carries the next season (Diwali, New Year, year-round bulk orders). Indexable all year. |
| Primary keyword | corporate christmas gifts bangalore |
| Plum cake cluster (ad group 1) | bulk plum cake orders, christmas plum cake bulk order, corporate plum cake orders, bulk christmas cake orders, plum cake bulk order bangalore, christmas cake for employees |
| Hamper cluster (ad group 2) | corporate christmas gifts, corporate christmas hampers, bulk christmas gift hampers, christmas gifts for employees, corporate gift hampers bangalore, christmas hampers for companies, corporate gift hampers under 1500 |
| City variants | Bangalore (main), Mysore / Mysuru (only once delivery is confirmed) |
| Never used on the page | baking classes, courses, diploma, institute training terms (these are negative keywords in the ad campaign). The brand name "Doodles Baking Institute" is fine in the logo alt, footer and schema. |
| Proof rule | No student reviews, no placement logos, no course awards used as corporate proof. |

## B2. Keyword placement map

| Keyword | Where it goes |
|---|---|
| corporate christmas gifts bangalore | SEO title · H1 ("Corporate Christmas Gifts, Baked in Bangalore") |
| corporate gifting bangalore | URL (`/corporate-gifting-bangalore`) · breadcrumb schema · homepage link anchors. Stays when the Christmas copy changes |
| corporate christmas hampers | Products H2 |
| corporate gift hampers (bangalore) | Card 2 H3 · card 2 alt · meta description ("gift hampers") |
| corporate plum cake orders | Card 1 H3 ("Corporate Plum Cakes") · card 1 alt ("for corporate orders") · FAQ 1 |
| bulk plum cake orders / christmas plum cake bulk order | Hero sub line ("Christmas plum cakes in bulk") · card 1 text · `?product=plum-cakes` sub line |
| bulk christmas cake orders | How to order H2 ("Bulk Christmas Orders in 3 Simple Steps") · FAQ 4 |
| christmas gifts for employees / christmas cake for employees | Final CTA H2 · hero sub line · card texts |
| corporate gift hampers under 1500 | Offer badge (₹1,500 each) · card 2 specs · FAQ 2 |
| christmas hampers for companies / bulk christmas gift hampers | Products sub line ("Bulk Christmas gifts") · card 2 text · FAQ 7 |
| corporate christmas gifting | Why Doodles H2 (already in the wireframe) · hero eyebrow · FAQ H2 ("Corporate Gifting Questions") |
| mysore variants | Delivery line · meta description · FAQ 3 (only once confirmed) |
| christmas cake supplier bangalore · corporate food hampers | Ads only. Not forced into the page. |

## B3. Final heading outline (in page order)

```
H1  Corporate Christmas Gifts, Baked in Bangalore
 H2  Corporate Christmas Hampers & Plum Cakes
  H3  Corporate Plum Cakes            (id="plum-cakes")
  H3  Corporate Gift Hampers          (id="gift-hampers")
 H2  From Our Kitchen to Your Team
 H2  Make Corporate Christmas Gifting Simple
  H3  Baked in our own kitchen · Small teams welcome · One contact, start to finish
      · Gift-ready packaging · GST invoice · Delivered to your office
 H2  Bulk Christmas Orders in 3 Simple Steps        (id="how-to-order")
  H3  1. Share your requirement · 2. Receive your quote · 3. Confirm your order
 H2  Crafted with Care by Chef Suman
 H2  Corporate Gifting Questions                    (id="faq")
  H3  one per FAQ question
 H2  Planning Christmas Gifts for Your Employees?
```

Not headings: the hero eyebrow, the form title "Get Your Corporate Quote", offer badges, the trust strip, every eyebrow line, the FAQ help box and footer titles.


## B4. Head tags

| Element | Where | Current | New (use this) | Length | Note |
|---|---|---|---|---|---|
| URL | `` | /corporate-gifting-bangalore | **Keep as is** |  | Evergreen URL: no year or festival in it, so the same page serves Christmas now and Diwali, New Year and year-round corporate gifting later. No trailing slash (matches vercel.json). |
| SEO title | `<title>` | (none) | Corporate Christmas Gifts in Bangalore \| Doodles |  | 48 characters. |
| Meta description | `meta[name=description]` | (none) | Corporate Christmas plum cakes from 10 cakes and ₹1,500 gift hampers for employees and clients. Baked in HBR Layout. Delivery in Bangalore and Mysore. |  | [VERIFY] Mysore delivery before launch. If not confirmed, end at 'Delivery across Bangalore.' |
| Canonical | `link[rel=canonical]` | (none) | https://doodlesbaking.com/corporate-gifting-bangalore |  | Always the clean URL, even when the ad adds ?product=, UTMs or gclid. |
| Robots | `meta[name=robots]` | (none) | index, follow |  | Indexable all year. The URL never changes; only the seasonal content does. |
| OG title | `og:title` | (none) | Corporate Christmas Gifts by Doodles, Bangalore |  |  |
| OG description | `og:description` | (none) | Plum cakes in bulk and ₹1,500 Christmas gift hampers for your team. Get a corporate quote. |  |  |
| OG image | `og:image` | (none) | doodles-corporate-christmas-gifts-share.jpg (1200 × 630) |  | Alt: Doodles Christmas plum cakes and gift hampers for corporate gifting |
| Thank-you page | `/corporate-gifting-thank-you` | (none) | noindex, nofollow |  | Never in the sitemap. |


## B5. Section by section

Sections follow the approved wireframe top to bottom. The "Wireframe" column is what the wireframe shows; use the "New" column on the live page.


### CG-01 · Header  
`#header` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Logo | `logo` | Doodles | Doodles Baking Institute → / | n/a | Alt 'Doodles Baking Institute'. The only link out of the page in the header. |
| Nav | `4 anchors` | Plum Cakes · Gift Hampers · Bulk Orders · FAQs | Plum Cakes → #plum-cakes · Gift Hampers → #gift-hampers · Bulk Orders → #how-to-order · FAQs → #faq | 46→46 (+0%) | On-page anchors only. |
| Buttons | `2 buttons` | +91 87625 53092 · WhatsApp Enquiry | **Keep as is** |  | tel: and wa.me links. |

### CG-02 · Hero and quote form  
`#hero` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `small caps line` | Doodles Christmas Collection · 2026 | Corporate Christmas Gifting · 2026 | 35→34 (-3%) | Not a heading (use a `<p>`). |
| H1 line 1 | `h1` | Corporate Christmas Gifts, | **Keep as is** |  | Main keyword. |
| H1 line 2 | `h1` | Made by Doodles | Baked in Bangalore | 15→18 (+20%) ⚠ | Adds the city to the H1. 18 characters at 44 px fits the 7-column hero with room to spare. |
| Sub line | `p` | Premium plum cakes and curated gift hampers for your employees, clients and business partners. | Christmas plum cakes in bulk and curated gift hampers for your employees, clients and business partners. | 94→104 (+11%) | Two lines, as in the wireframe. |
| Offer badge 1 | `badge` | Minimum order · 10 plum cakes | **Keep as is** |  |  |
| Offer badge 2 | `badge` | Gift hampers · ₹1,500 each | **Keep as is** |  | [VERIFY] price, taxes. |
| Delivery line | `p` | Delivery in Bangalore & Mysore (Mysore delivery to be confirmed) | Delivery in Bangalore & Mysore | 64→30 (-53%) | [VERIFY] If Mysore is not confirmed: 'Delivery across Bangalore'. Never publish the bracket note. |
| Hero image alt | `img` | (placeholder) | Doodles Christmas plum cakes and corporate gift hampers on a festive table |  |  |
| Form title | `p.form-title` | Get Your Corporate Quote | **Keep as is** |  | Use a `<p>` styled large, not a heading. The hero keeps one H1, and H2s stay for the content sections. |
| Form sub line | `p` | Tell us what you need. We'll share pricing and availability. | **Keep as is** |  |  |
| Form fields | `labels` | Your name · Company name · Phone / WhatsApp · Product · Quantity · Delivery city · Delivery date | **Keep as is** |  | Real `<label>` on every field. Plum cakes minimum 10. |
| Button | `button` | Get Bulk Pricing & Availability | **Keep as is** |  |  |
| Below button | `p` | Prefer to chat? WhatsApp us on +91 87625 53092 | **Keep as is** |  |  |
| ?product=plum-cakes | `sub line only` |  | Christmas plum cakes in bulk for your employees and clients, from just 10 cakes per order. | n/a | Swap only the sub line. H1, title and canonical stay the same. |
| ?product=gift-hampers | `sub line only` |  | Curated Christmas gift hampers at ₹1,500 each, for employees, clients and business partners. | n/a | Same rule. |

### CG-03 · Trust strip  
`#trust-strip` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| 4 items | `small + bold` | Baking since 2020 · Led by Chef Suman · Kitchen in HBR Layout, Bangalore · We take Corporate bulk orders | **Keep as is** |  | Plain text, not headings. |

### CG-04 · Products  
`#products` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p` | Our Christmas offerings | **Keep as is** |  |  |
| H2 | `h2` | Christmas Gifts Your Team Will Love | Corporate Christmas Hampers & Plum Cakes | 35→40 (+14%) | Keyword-led. One line on desktop. |
| Sub line | `p` | Freshly baked in our HBR Layout kitchen and packed for corporate gifting. | Bulk Christmas gifts, freshly baked in our HBR Layout kitchen and packed for your team. | 73→87 (+19%) ⚠ | One centred line on desktop (about 780 px of 1200). |
| Card 1 id | `#plum-cakes` |  |  |  | Anchor for the nav and ?product= scroll. |
| Card 1 H3 | `h3` | Corporate Plum Cakes | **Keep as is** |  | Keyword already in place. |
| Card 1 text | `p` | Rich festive plum cakes for employee gifting and office celebrations. | Rich Christmas plum cakes in bulk, for employee gifting and office celebrations. | 69→80 (+16%) ⚠ | Stays within the 3 text lines in the card. |
| Card 1 specs | `list` | Weight options · Price per cake · Minimum order: 10 cakes · Eggless / no alcohol · Packaging | **Keep as is** |  | [VERIFY] every value. Hide a row until it is confirmed. |
| Card 1 image alt | `img` | (placeholder) | Sliced Christmas plum cake baked by Doodles for corporate orders |  |  |
| Card 1 button | `button` | Get Bulk Cake Pricing | **Keep as is** |  | Scrolls to the form, preselects Plum cakes. |
| Card 2 id | `#gift-hampers` |  |  |  | Anchor. |
| Card 2 H3 | `h3` | Corporate Gift Hampers | **Keep as is** |  |  |
| Card 2 text | `p` | Curated festive hampers for employees, clients and business partners. | Curated Christmas gift hampers for employees, clients and business partners. | 69→76 (+10%) |  |
| Card 2 specs | `list` | Price: ₹1,500 per hamper · What's inside · Minimum order · Taxes & delivery · Packaging | **Keep as is** |  | [VERIFY] every value. |
| Card 2 image alt | `img` | (placeholder) | Opened Doodles Christmas gift hamper showing the full contents |  |  |
| Card 2 button | `button` | Enquire for Gift Hampers | **Keep as is** |  | Preselects Gift hampers. |

### CG-05 · Order gallery  
`#order-gallery` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p` | From our kitchen | **Keep as is** |  |  |
| H2 | `h2` | From Our Kitchen to Your Team | **Keep as is** |  |  |
| Sub line | `p` | Real photos of our corporate orders, packing and kitchen. No stock images. | **Keep as is** |  |  |
| Photo 1 alt | `img` | Corporate orders being packed | Doodles team packing a corporate Christmas order in Bangalore | n/a |  |
| Photo 2 alt | `img` | Plum cakes, fresh from the oven | Christmas plum cakes fresh from the oven in the Doodles kitchen | n/a |  |
| Photo 3 alt | `img` | Hampers packed and ready | Christmas gift hampers packed and ready for an office delivery | n/a |  |
| Photo 4 alt | `img` | The Doodles kitchen, HBR Layout | The Doodles kitchen in HBR Layout, Bangalore | n/a |  |

### CG-06 · Why Doodles  
`#why-doodles` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p` | Why Doodles | **Keep as is** |  |  |
| H2 | `h2` | Make Corporate Christmas Gifting Simple | **Keep as is** |  | Keyword already in place. |
| Sub line | `p` | What you get when you order from our kitchen. | **Keep as is** |  |  |
| Tile 1 | `h3 + p` | Baked in our own kitchen · Every cake is baked by our team in HBR Layout, Bangalore. | **Keep as is** |  |  |
| Tile 2 | `h3 + p` | Small teams welcome · Order from just 10 plum cakes, so smaller offices can gift too. | **Keep as is** |  |  |
| Tile 3 | `h3 + p` | One contact, start to finish · Quote, order and delivery handled by one person on WhatsApp. | **Keep as is** |  | [VERIFY] |
| Tile 4 | `h3 + p` | Gift-ready packaging · Festive boxes your team can hand out straight away. | **Keep as is** |  | [VERIFY] |
| Tile 5 | `h3 + p` | GST invoice · Proper invoicing for company purchases and reimbursements. | **Keep as is** |  | [VERIFY] Hide if no GST invoice. |
| Tile 6 | `h3 + p` | Delivered to your office · Across Bangalore, and Mysore where we can deliver. | **Keep as is** |  | [VERIFY] |

### CG-07 · How to order  
`#how-to-order` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p` | Bulk orders | **Keep as is** |  |  |
| H2 | `h2` | Your Christmas Gifting in 3 Simple Steps | Bulk Christmas Orders in 3 Simple Steps | 40→39 (-2%) | Covers 'bulk christmas cake orders'. Same length. |
| Step 1 | `h3 + p` | 1. Share your requirement · Choose the product, quantity and delivery date in the form. | **Keep as is** |  |  |
| Step 2 | `h3 + p` | 2. Receive your quote · We share pricing, availability and delivery details. | **Keep as is** |  |  |
| Step 3 | `h3 + p` | 3. Confirm your order · Approve the quote and lock in your delivery schedule. | **Keep as is** |  |  |
| Button | `button` | Request Your Corporate Quote | **Keep as is** |  |  |
| Cutoff line | `p` | Last date to order: [confirmed cutoff date] | **Keep as is** |  | [DATE] Hide until confirmed. No fake countdown. |

### CG-08 · About Chef Suman  
`#about-chef` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Photo alt | `img` | (placeholder) | Chef Suman, founder of Doodles, in the HBR Layout kitchen |  |  |
| Eyebrow | `p` | The baker behind your order | **Keep as is** |  |  |
| H2 | `h2` | Crafted with Care by Chef Suman | **Keep as is** |  |  |
| Body (4 lines) | `p` | (placeholder lines) | Every Doodles plum cake and hamper is made in our own kitchen in HBR Layout, Bangalore. Chef Suman has led Doodles since 2020, baking for celebrations, festivals and company orders, and training more than 1,000 bakers along the way. |  | Fits the 4 placeholder lines. [VERIFY] 'company orders'. |
| Fact list | `4 rows` | Founder of Doodles, baking in HBR Layout since 2020 · Certified Professional in Baking & Pastry Arts · From dental surgeon to full-time pastry chef · Kitchen: 3rd Floor, HBR Layout 2nd Block, Bangalore | **Keep as is** |  | [VERIFY] rows 2 and 3 need proof, as on the homepage. |

### CG-09 · FAQ  
`#faq` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Eyebrow | `p` | FAQ | **Keep as is** |  |  |
| H2 | `h2` | Questions from corporate buyers | Corporate Gifting Questions | 31→27 (-13%) | Two lines in the left column, as in the wireframe. |
| Left note | `p` | Answers to be confirmed with the client before launch. | Can't find your answer? Message us your quantity and date. | 54→58 (+7%) | The wireframe note is internal. Replace it on the live page. |
| Help box | `p + button` | Need a quick answer? · Message us with your quantity and date. · WhatsApp Us | **Keep as is** |  |  |

**FAQ questions and answers** (accordion, first item open; H3 per question)

| # | Question (H3) | Answer | Before launch |
|---|---|---|---|
| 1 | What is the minimum order for corporate plum cakes? | The minimum order is 10 plum cakes. There is no upper limit, subject to our kitchen's capacity for your delivery date. | [VERIFY] capacity wording |
| 2 | What is included in the ₹1,500 Christmas gift hamper? | Each ₹1,500 hamper includes [confirmed contents]. Ask us for photos of the full hamper before you order. | [VERIFY] contents, taxes |
| 3 | Do you deliver corporate gifts in Bangalore and Mysore? | Yes. We deliver across Bangalore, and to Mysore for confirmed orders. Delivery charges depend on the location and quantity. | [VERIFY] Mysore, charges |
| 4 | How early should we place a bulk Christmas order? | Order as early as you can. The last date to book Christmas orders is [confirmed cutoff date]. | [DATE] |
| 5 | Are eggless and non-alcoholic plum cakes available? | [Confirmed answer: eggless yes or no; alcohol-free yes or no.] | [VERIFY] |
| 6 | Can the packaging carry our company branding? | [Confirmed answer on custom packaging, stickers or cards, and any extra cost.] | [VERIFY] |
| 7 | Can you handle Christmas gifts for 100+ employees? | Yes, for orders confirmed before [cutoff date]. Share your quantity and delivery date and we'll confirm availability in your quote. | [VERIFY] capacity |
| 8 | Do you provide a GST invoice for company orders? | [Yes, a GST invoice is provided for every corporate order.] | [VERIFY] Remove the question if not available |
| 9 | What are the payment and delivery terms? | [Confirmed advance, balance and delivery terms.] | [VERIFY] |
| 10 | What is the shelf life of the plum cakes, and what allergens do they contain? | [Confirmed shelf life, storage advice and allergens, for example nuts, gluten, dairy.] | [VERIFY] |

Publish only the questions with confirmed answers. Hide the rest until the client answers them.


### CG-10 · Final call to action  
`#final-cta` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| H2 | `h2` | Planning Christmas Gifts for Your Team? | Planning Christmas Gifts for Your Employees? | 39→44 (+13%) | Covers 'christmas gifts for employees'. |
| Sub line | `p` | Share your requirement and check pricing and availability for your preferred delivery date. | **Keep as is** |  |  |
| Cutoff line | `p` | Orders close on [confirmed cutoff date] | **Keep as is** |  | [DATE] |
| Buttons | `2 buttons` | Get Corporate Quote · Chat on WhatsApp | **Keep as is** |  |  |

### CG-11 · Footer  
`#footer` · Layout: as wireframe

| Element | Where | Wireframe | New (use this) | Length | Note |
|---|---|---|---|---|---|
| Tagline | `p` | Corporate Christmas gifting from our kitchen in HBR Layout, Bangalore. | **Keep as is** |  |  |
| Contact rows | `list` | +91 87625 53092 · doodlesbakinginstitute@gmail.com · full address | **Keep as is** |  | Same NAP as the homepage. |
| Copyright | `p` | © 2026 Doodles Baking Institute | © 2026 [Doodles Baking Institute](/) | 31→31 (+0%) | Link to the homepage. The only internal link out besides the logo. |
| Legal links | `p` | Privacy policy · Terms · Design credits: Pixelizt | Privacy policy → /privacy · Terms → /privacy#terms · Design credits: Pixelizt | 49→49 (+0%) |  |


## B6. Internal links on the gifting page

This is a sales page, so it keeps visitors on the page. Only two links leave it.

| Anchor | Target | Location |
|---|---|---|
| Logo (alt "Doodles Baking Institute") | `/` | Header |
| Doodles Baking Institute | `/` | Footer copyright line |
| Plum Cakes · Gift Hampers · Bulk Orders · FAQs | `#plum-cakes` · `#gift-hampers` · `#how-to-order` · `#faq` | Header nav |
| All quote buttons | `#quote-form` (preselect product) | Hero, cards, how to order, final CTA |
| Privacy policy · Terms | `/privacy` · `/privacy#terms` | Footer |

**Links into this page:** homepage header "Corporate hampers", mobile menu, footer and the "More from Doodles" hampers button (see A6, rows 11 and 12). No course page links to the gifting page.

## B7. Technical SEO for this page

- **Canonical:** always `https://doodlesbaking.com/corporate-gifting-bangalore`, with no parameters. Ad URLs (`?product=plum-cakes`, `?product=gift-hampers`, UTMs, gclid) must not create new indexable URLs.
- **Parameter behaviour:** `?product=` only preselects the product and swaps the hero sub line (see CG-02). The H1, title, meta description and canonical never change with parameters.
- **Sitemap:** add the page while it is live. Never add the thank-you page.
- **Thank-you page:** `noindex, nofollow`. The Google Ads conversion fires only there, after a successful submit.
- **Speed:** the hero photo is the LCP element. Serve WebP, preload it, set width and height. Target LCP under 2.5 s on mobile.
- **Images:** real photos only. Suggested file names: `doodles-corporate-christmas-gifts-hero.webp`, `doodles-christmas-plum-cake-bulk.webp`, `doodles-christmas-gift-hamper.webp`, `doodles-corporate-order-packing.webp`, `doodles-plum-cakes-oven.webp`, `doodles-hampers-ready.webp`, `doodles-kitchen-hbr-layout.webp`, `doodles-chef-suman-kitchen.webp`.
- **Form:** real `<label>` for every field, error messages tied to fields with `aria-describedby`, keyboard usable. Field names never go into the URL.
- **After the Christmas season (after 16 Dec):** keep the page live and indexable at the same URL. Change the title, H1, offers and FAQ to the next campaign (for example "Corporate Gifts in Bangalore" for year-round bulk orders, or Diwali hampers in October). Never delete, rename or redirect the URL; it keeps its rankings and links from season to season.


## B8. Structured data

**Block 1: WebPage**
```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://doodlesbaking.com/corporate-gifting-bangalore#webpage",
  "url": "https://doodlesbaking.com/corporate-gifting-bangalore",
  "name": "Corporate Christmas Gifts in Bangalore | Doodles",
  "description": "Corporate Christmas plum cakes from 10 cakes and ₹1,500 gift hampers for employees and clients, baked in HBR Layout, Bangalore.",
  "isPartOf": {
    "@id": "https://doodlesbaking.com/#website"
  },
  "about": {
    "@id": "https://doodlesbaking.com/#organization"
  },
  "inLanguage": "en-IN"
}
```

**Block 2: BreadcrumbList** (schema only; no visible breadcrumb, the layout stays as the wireframe)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://doodlesbaking.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Corporate Gifting",
      "item": "https://doodlesbaking.com/corporate-gifting-bangalore"
    }
  ]
}
```

**Block 3: FAQPage** (example with the first four questions; include only questions whose answers are confirmed and visible)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum order for corporate plum cakes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The minimum order is 10 plum cakes. There is no upper limit, subject to our kitchen's capacity for your delivery date."
      }
    },
    {
      "@type": "Question",
      "name": "What is included in the ₹1,500 Christmas gift hamper?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each ₹1,500 hamper includes [confirmed contents]. Ask us for photos of the full hamper before you order."
      }
    },
    {
      "@type": "Question",
      "name": "Do you deliver corporate gifts in Bangalore and Mysore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We deliver across Bangalore, and to Mysore for confirmed orders. Delivery charges depend on the location and quantity."
      }
    },
    {
      "@type": "Question",
      "name": "How early should we place a bulk Christmas order?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Order as early as you can. The last date to book Christmas orders is [confirmed cutoff date]."
      }
    }
  ]
}
```

**Block 4: Product, hamper only** (add only when the real photo, contents and ₹1,500 price including tax are confirmed; no plum cake Product until a unit price exists; set `availability` to `SoldOut` after the cutoff)
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Doodles Corporate Christmas Gift Hamper",
  "description": "Curated Christmas gift hamper for employees, clients and business partners. Contents: [VERIFY].",
  "image": "https://doodlesbaking.com/assets/img/doodles-christmas-gift-hamper.webp",
  "brand": {
    "@type": "Brand",
    "name": "Doodles"
  },
  "offers": {
    "@type": "Offer",
    "price": "1500",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://doodlesbaking.com/corporate-gifting-bangalore?product=gift-hampers",
    "seller": {
      "@id": "https://doodlesbaking.com/#organization"
    }
  }
}
```

---

# PART C · The 9 new pages (full content)

These pages are new, so they are built from scratch in the **same design system as the approved homepage** (same fonts, colours, buttons, cards, accordions and forms). Unlike Parts A and B, the layout of each section is described here and the copy is final. Every page has 1,500+ words of on-page copy.

## C1. How to read the page sections

Every page starts with a page header table (URL, SEO title, meta description, H1, keywords, breadcrumb, schema). Each section then has these fields:

| Field | What it tells the builder |
|---|---|
| **Purpose** | Why the section exists and what the visitor should feel or do |
| **Layout** | How the section is arranged, using components from the approved homepage design |
| **Heading** | The heading level (H1, H2, H3) and the exact text |
| **Copy** | Final on-page text. Everything in a quote block (`>`) goes on the page word for word |
| **CTA** | Button label, style and where it goes |
| **Image** | Placement, shot idea, file name and alt text |
| **Internal links** | Anchor text and target URL inside that section |

**Markers:** `[VERIFY]` and `[DATE]` follow the marker rule in section 0. `[CONDITIONAL PAGE]` = build it, keep it `noindex, nofollow`, out of the sitemap and the menus, and publish only when the client confirms that offer. `[CONDITIONAL]` on a link = plain text until the target page is live.

## C2. Page map

| # | Page | URL | Status | Index at launch | Primary keyword |
|---|---|---|---|---|---|
| 2 | Beginner Baking Course | `/courses/beginner-baking` | New · Phase 1 | Yes | baking classes for beginners in bangalore |
| 3 | Intermediate Baking Course | `/courses/intermediate-baking` | New · Phase 1 | Yes, once the weekday duration is confirmed | advanced baking course in bangalore |
| 4 | Professional Baking Diploma | `/courses/professional-baking-diploma` | New · Phase 1 · top priority | Yes | professional baking courses in bangalore |
| 5 | Weekend Baking Classes | `/weekend-baking-classes` | New · Phase 1 | Yes | weekend baking classes in bangalore |
| 6 | Fees & Admissions | `/baking-course-fees` | New · Phase 1 | Yes, once the weekday duration is confirmed | baking classes in bangalore with fees |
| 7 | Cake Baking & Decorating | `/courses/cake-baking` | [CONDITIONAL PAGE] · Phase 2 | No | cake baking classes in bangalore |
| 8 | Baking Workshops | `/baking-workshops` | [CONDITIONAL PAGE] · Phase 2 | No | baking workshops in bangalore |
| 9 | Home Baking Business Guidance | `/home-baking-business` | [CONDITIONAL PAGE] · Phase 2 | No | home baking business course bangalore |
| 10 | Baking Career Guide (blog) | `/blog/baking-career-guide` | New article · Phase 3 | Yes | baking courses after 12th in bangalore |

**Copy words per page** (on-page copy only)

| # | Page | Copy words |
|---|---|---|
| 2 | Beginner Baking Course | 1,519 |
| 3 | Intermediate Baking Course | 1,509 |
| 4 | Professional Baking Diploma | 1,565 |
| 5 | Weekend Baking Classes | 1,514 |
| 6 | Fees & Admissions | 1,502 |
| 7 | Cake Baking & Decorating [CONDITIONAL] | 1,507 |
| 8 | Baking Workshops [CONDITIONAL] | 1,511 |
| 9 | Home Baking Business [CONDITIONAL] | 1,501 |
| 10 | Baking Career Guide | 1,505 |

## C3. Keyword ownership across the whole site

One primary keyword per page, so pages never compete with each other.

| Page | Owns | Never targets |
|
| Corporate Gifting (`/corporate-gifting-bangalore`) | corporate gifting bangalore, corporate christmas gifts, hampers, bulk plum cakes | every education keyword |

## C4. Internal links between the new pages

Homepage links are in A6. Gifting page links are in B6. The links below sit inside the new pages; each page section also lists its own links. Links to a `[CONDITIONAL PAGE]` stay plain text until that page is live.

| From page | Links to | Anchor text to use | Where on the page |
|---|---|---|---|
| Beginner | Intermediate | intermediate baking course | "What comes after" |
| Beginner | Weekend | two-month weekend option | Fees section, FAQ |
| Beginner | Fees | compare all course fees | Fees section |
| Intermediate | Diploma | Professional Baking Diploma | "Prepare for professional baking" |
| Intermediate | Fees | full fee table | Fees section |
| Intermediate | Weekend | four-month weekend programme | Fees section |
| Intermediate | Beginner | beginner course | "Who should join" |
| Diploma | Business Guidance [CONDITIONAL] | bakery business guidance | Business section |
| Diploma | Weekend | six-month weekend diploma | Fees section |
| Diploma | Fees | compare fees and schedules | Fees section |
| Cake [CONDITIONAL] | Beginner, Intermediate | beginner course; intermediate course | "Find the right course" |
| Cake [CONDITIONAL] | Fees | course fees | FAQ |
| Weekend | Beginner, Intermediate, Diploma | each course name | Course options |
| Weekend | Fees | fees and admissions | FAQ |
| Workshops [CONDITIONAL] | Beginner, Intermediate, Diploma | each course name | "Looking for full training" |
| Business [CONDITIONAL] | Diploma | Professional Baking Diploma | "Build your skills first", FAQ |
| Fees | Beginner, Intermediate, Diploma | each course name | Fee tables, "How to choose" |
| Fees | Weekend | weekend options | Weekend fee table |
| Career Guide | Beginner, Diploma, Weekend | each name | Body and closing section |
| Every inner page | Homepage | Home | Breadcrumb |
| Cake [CONDITIONAL] | Diploma, Weekend, Business [CONDITIONAL] | Professional Baking Diploma; weekend baking classes; bakery business guidance | Business section, schedule band |
| Workshops [CONDITIONAL] | Weekend, Fees | weekend baking classes; Explore Full-Length Courses | "Workshop or full course", course cards CTA |
| Business [CONDITIONAL] | Beginner, Intermediate, Weekend | each course name; weekend baking classes | "Build your skills first", schedule band |
| Career Guide | Fees | Explore Baking Courses at Doodles | "Courses at Doodles" CTA |

## C5. Header, footer and shared details on the new pages

- **Header and footer:** use the same header and footer components as the homepage, with the Part A changes applied. Do not add a dropdown or new nav items. On inner pages, homepage anchors become full links (`#chef` → `/#chef`, `#reviews` → `/#reviews`, `#more` → `/#more`).
- **Breadcrumb:** shown at the top of every new page (Home › Page) with BreadcrumbList schema. This is the only new shared element.
- **Enquiry sections:** each page has its own `#enquiry` section with the callback form; preset the course field as the page says.

### Contact details used everywhere
- Phone / WhatsApp: +91 87625 53092 · WhatsApp link: `https://wa.me/918762553092`
- Email: doodlesbakinginstitute@gmail.com
- Address: 3rd Floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru, Karnataka 560043
- Hours: Tuesday to Sunday, 9 AM to 6 PM; Monday closed. Classes 9:30 AM to 4 PM [VERIFY per batch]

### Schema by page
| Page | Schema (JSON-LD) |
|---|---|
| Homepage | EducationalOrganization + LocalBusiness (name, address, phone, hours, geo, sameAs), FAQPage |
| Course pages (2, 3, 4, 7) | Course (name, description, provider = Doodles Baking Institute), BreadcrumbList, FAQPage |
| Weekend, Fees, Business, Workshops | WebPage + BreadcrumbList, FAQPage |
| Career Guide | Article (author, date), BreadcrumbList |

Never add aggregateRating from our own reviews. Never add credentials or accreditation that the client has not proved.
The Organization `@id` (`https://doodlesbaking.com/#organization`) from A8 is the `provider` of every Course block.

### Image rules
- Use only original Doodles photos and videos. No stock images of other kitchens or cakes.
- Files in WebP, named as in the deck. Alt text describes what is in the photo; add the location only where it reads naturally.
- If the suggested shot does not exist yet, use the closest original photo and adjust the alt text to match it.


---

## C-PAGE 2 · Beginner Baking Course

| Item | Value |
|---|---|
| URL | `/courses/beginner-baking` |
| Status | New · Phase 1 |
| SEO title | Beginner Baking Classes in Bangalore \| Doodles |
| Meta description | Start your baking journey with a one-month beginner course at Doodles, Bangalore. Personalised, hands-on training. Course fee ₹55,000. |
| H1 | Beginner Baking Classes in Bangalore |
| Primary keyword | baking classes for beginners in bangalore |
| Secondary keywords (use naturally) | learn baking in bangalore, basic baking course, 1 month / one month baking course, short term baking course, practical baking classes, baking classes for adults, baking from scratch, eggless baking (as a verified module), cookies and desserts (only as verified modules) |
| Breadcrumb | Home › Courses › Beginner Baking Course |
| Schema | Course, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system: same header, footer, fonts, buttons and card styles as the homepage |

---

### BG-01 · Hero

**Purpose:** Confirm in one glance that this is a beginner course, how long it is and what it costs.

**Layout:** Two columns. Left: breadcrumb, H1, intro, three fact chips, two buttons. Right: one large photo.

**Heading:** H1 · Beginner Baking Classes in Bangalore

**Copy:**
> Build your baking skills from the ground up with a structured one-month programme at Doodles Baking Institute in HBR Layout, Bengaluru. Designed for complete beginners and home bakers, this course teaches you the foundations of baking through practical, hands-on sessions in small batches.
>
> **Duration:** 1 month (weekdays) or 2 months (weekends) · **Fee:** ₹55,000 · **Format:** In-person, hands-on training

**CTA:** Primary: **Enquire About This Course** → `#enquiry` · Secondary: **Download Course Curriculum** → beginner brochure PDF [VERIFY file]

**Image:** Right column, 4:5. Shot: a beginner student piping buttercream onto cupcakes, Chef Suman guiding beside her. File: `doodles-beginner-baking-class-hero.webp`. Alt text: "Beginner student piping buttercream cupcakes with Chef Suman at Doodles, Bengaluru".

**Internal links:** Breadcrumb: Home → `/`

---

### BG-02 · Start your baking journey

**Purpose:** Speak to the nervous beginner and remove the fear of starting.

**Layout:** Single text column, left-aligned, with one pull-quote line in larger type.

**Heading:** H2 · Start Your Baking Journey with Confidence

**Copy:**
> Learning to bake can feel overwhelming when you are new to ingredients, measurements and techniques. A recipe video makes it look easy, but at home the sponge sinks, the frosting splits and nobody is there to tell you why.
>
> Our beginner baking course gives you a supportive place to understand the process, practise every step yourself and build real confidence in the kitchen. You do not need any previous baking experience to get started. You only need the interest to learn and the patience to practise.
>
> **You will not just watch. You will bake, make mistakes, fix them and learn why.**

**CTA:** None

**Image:** None

**Internal links:** None

---

### BG-03 · Who is this course for?

**Purpose:** Let visitors see themselves in the course.

**Layout:** Five small cards in a row (wraps to two rows on mobile), each with an icon and two lines.

**Heading:** H2 · Who Is This Course For?

**Copy:**
> This basic baking course in Bangalore is designed for adults at the start of their baking journey.
>
> **H3 · Complete beginners** · You have never baked before and want to learn properly from scratch.
>
> **H3 · Home bakers** · You bake at home and want stronger fundamentals and more consistent results.
>
> **H3 · Students** · You are exploring baking as a skill or a possible career before committing to longer training.
>
> **H3 · Homemakers** · You want to learn a new, creative skill that you can grow into something more.
>
> **H3 · Future professionals** · You plan to go further and want a solid base before intermediate or professional training.

**CTA:** None

**Image:** Simple line icons, one per card.

**Internal links:** None

---

### BG-04 · What you will learn

**Purpose:** Show the practical content of the course and drive brochure downloads.

**Layout:** Left: intro text and download button. Right: module list as a 2-column checklist.

**Heading:** H2 · What You Will Learn

**Copy:**
> Our training focuses on building a strong foundation through practical sessions. You will understand what each ingredient does, follow structured baking methods and learn to work with accuracy and consistency, so that your bakes turn out right every time, not just once.
>
> Modules covered in the beginner course: [VERIFY every item against the beginner brochure]
>
> - Celebration cakes and sponge preparation
>
> - Cupcakes, frosting and buttercream
>
> - Piping techniques and simple decoration
>
> - Cheesecakes and tarts
>
> - Doughnuts and cookies
>
> - Product pricing and business fundamentals
>
> Download the detailed curriculum to see every recipe and practical module in the programme.

**CTA:** **Download Course Curriculum** → beginner brochure PDF

**Image:** Small photo beside the list. Shot: a tray of student-made cookies and tarts on the Doodles worktop. File: `doodles-beginner-course-cookies-tarts.webp`. Alt text: "Cookies and tarts baked by students in the Doodles beginner course".

**Internal links:** None

---

### BG-05 · Learn by doing

**Purpose:** Explain the hands-on teaching method, the main reason to choose Doodles.

**Layout:** Photo left, text right.

**Heading:** H2 · Learn by Doing, Not by Watching

**Copy:**
> In every session, you work at your own station and bake each product yourself. Small batches mean you can ask questions at any point, understand where a bake went wrong and get personal guidance from your instructor throughout the course.
>
> This practical approach is what makes the difference for beginners. When you have mixed the batter, checked the oven and piped the frosting with your own hands, you remember it. By the end of the month, you will have practised the core skills many times, not just seen them demonstrated once.

**CTA:** None

**Image:** Left, 1:1. Shot: close-up of a student's hands folding batter, instructor's hand pointing. File: `doodles-hands-on-baking-class.webp`. Alt text: "Student folding cake batter during a hands-on beginner baking class".

**Internal links:** None

---

### BG-05A · Skills you will take home

**Purpose:** Turn the course into concrete outcomes the visitor can picture.

**Layout:** Five numbered rows, each with a short H3 and one or two lines.

**Heading:** H2 · Skills You Will Take Home

**Copy:**
> By the end of the course, the goal is simple: you can walk into your own kitchen and bake with confidence, without a video playing beside you.
>
> **H3 · 1. Understand your ingredients**
>
> Know what flour, sugar, butter, raising agents and dairy each do in a recipe, so you can see why a bake works or fails.
>
> **H3 · 2. Measure and mix with accuracy**
>
> Learn to measure correctly and mix in the right order and at the right speed. Small details like these decide whether a sponge is light or dense.
>
> **H3 · 3. Read your bake**
>
> Learn the signs that a cake, cookie or tart is ready, and how to adjust for your own oven at home.
>
> **H3 · 4. Finish and present your work**
>
> Practise frosting, piping and simple decoration until your bakes look as good as they taste.
>
> **H3 · 5. Price what you bake**
>
> Learn the basics of product pricing, so that if you start selling to friends, family or customers, you charge fairly and cover your costs. [VERIFY module]

**CTA:** None

**Image:** None

**Internal links:** None

---

### BG-06 · Eggless and dietary options

**Purpose:** Answer a common question for Indian learners and use the eggless keyword truthfully.

**Layout:** Highlighted band with text and a row of four labels.

**Heading:** H2 · Eggless and Dietary-Friendly Baking

**Copy:**
> Many of our students bake for families and customers who do not eat eggs. Training at Doodles also covers eggless, vegan, gluten-free, sugar-free and Jain dietary preferences, and halal ingredients are available. The exact modules depend on your course, so ask our team which ones are included in the beginner programme.
>
> *Eggless · Vegan · Gluten-free · Sugar-free*

**CTA:** **Ask About Eggless Modules** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None

---

### BG-07 · What is included

**Purpose:** Show value for the fee.

**Layout:** Five icon tiles.

**Heading:** H2 · What Is Included in Your Course?

**Copy:**
> **H3 · Hands-on training** · Every product baked by you, at your own station.
>
> **H3 · Small batches** · Personal guidance and feedback in every session.
>
> **H3 · Full baking kit** · The kit you need for the course is included.
>
> **H3 · Course certificate** · A course completion certificate issued by Doodles Baking Institute.
>
> **H3 · Guidance after class** · Continued support as you practise at home or plan your next step.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### BG-08 · Duration and fees

**Purpose:** Give the price clearly and offer the weekend route.

**Layout:** Two option cards side by side.

**Heading:** H2 · Course Duration and Fees

**Copy:**
> The beginner programme is a short-term baking course. You can complete it in one month on weekdays, or over two months on weekends if you work or study during the week. The fee is the same for both.
>
> **H3 · Weekday batch** · 1 month · ₹55,000 · Batches usually open every month
>
> **H3 · Weekend batch** · 2 months · ₹55,000 · Batches usually open every two months
>
> Want to see all programmes side by side? [Compare all course fees](/baking-course-fees). Busy on weekdays? Explore the [two-month weekend option](/weekend-baking-classes).

**CTA:** **Get Batch Dates** → `#enquiry`

**Image:** None

**Internal links:** Compare all course fees → `/baking-course-fees` · two-month weekend option → `/weekend-baking-classes`

---

### BG-08A · Is a one-month course enough?

**Purpose:** Answer an honest question people ask before choosing a short course, and set the right expectations.

**Layout:** Text column with a short two-row comparison beneath.

**Heading:** H2 · Is a One-Month Baking Course Enough?

**Copy:**
> For learning the fundamentals, yes. A focused one-month course gives you a strong base: you understand the methods, you have practised the core products many times, and you know how to keep improving on your own.
>
> What one month cannot replace is practice. The students who progress fastest keep baking at home after the course and come back with questions. That is why guidance continues after the classroom.
>
> If your goal is to work professionally or run a bakery, the beginner course is your starting point, not your finish line. The natural next step is intermediate training, or a conversation with our team about professional study.
>
> - **Baking for yourself and your family:** the beginner course gives you what you need.
>
> - **Planning to sell or work in baking:** start here, then continue to the next level.

**CTA:** None

**Image:** None

**Internal links:** None

---

### BG-09 · Why learn at Doodles

**Purpose:** Build trust in the institute and the teacher.

**Layout:** Founder photo left, three proof points right.

**Heading:** H2 · Why Learn Baking at Doodles?

**Copy:**
> Doodles Baking Institute was founded in 2020 by Chef Suman with one idea: baking is best learnt by hand, with a teacher beside you. More than 1,000 students have trained with us since then, from first-time bakers to people who now run their own cafés.
>
> - **Taught in small batches**, so you are never lost in a crowd
>
> - **Real kitchen practice**, not demonstrations you watch from the back
>
> - **Business basics from day one**, so you know how to price what you bake

**CTA:** **Book a Campus Visit** → `#enquiry`

**Image:** Left, 4:5. Shot: Chef Suman teaching at a worktop. File: `doodles-chef-suman-teaching-beginners.webp`. Alt text: "Chef Suman teaching a small beginner baking batch at Doodles".

**Internal links:** None

---

### BG-10 · What comes after

**Purpose:** Show the learning path and link to the next course.

**Layout:** Three-step horizontal path: Beginner (you are here) → Intermediate → Professional Diploma.

**Heading:** H2 · What Comes After the Beginner Course?

**Copy:**
> Once you have built your foundation, you can go further. Our [intermediate baking course](/courses/intermediate-baking) develops your decorating and baking techniques and helps you prepare to take customer orders. There is no rush: you can also practise at home for a while and join the intermediate course later. If you are thinking about baking as a career, talk to our admissions team about professional training.

**CTA:** **Explore the Intermediate Course** → `/courses/intermediate-baking`

**Image:** None

**Internal links:** intermediate baking course → `/courses/intermediate-baking`

---

### BG-11 · FAQ

**Purpose:** Answer last questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Can I join without any baking experience?**
>
> Yes. This programme is designed for beginners and starts from the basics.
>
> **H3 · Is this a practical course?**
>
> Yes. Our approach is hands-on. You bake every product yourself in small batches.
>
> **H3 · How long is the course?**
>
> One month on weekdays, or two months on weekends.
>
> **H3 · What is the fee?**
>
> ₹55,000, with the baking kit included. Ask our team about payment options.
>
> **H3 · Can I study on weekends?**
>
> Yes. We offer a [two-month weekend option](/weekend-baking-classes). Contact us for the schedule.
>
> **H3 · Do you teach eggless baking?**
>
> Training covers eggless, vegan, gluten-free and sugar-free baking. Ask which modules are part of the beginner course.
>
> **H3 · Will I receive a certificate?**
>
> Yes. Doodles issues a course completion certificate.
>
> **H3 · What are the class timings?**
>
> Regular sessions run from 9:30 AM to 4:00 PM. Weekend batch timings are shared when you enquire. [VERIFY batch schedule]
>
> **H3 · Do I need to buy my own tools?**
>
> No. A full baking kit is included in the course fee. Ask our team for the detailed list of what the kit contains.
>
> **H3 · Can I start selling after this course?**
>
> The course includes product pricing and business fundamentals, so you will know how to price what you bake. Many home bakers start small with friends and family, then build from there.
>
> **H3 · Which languages can I talk to the team in?**
>
> English, Hindi, Kannada, Tamil or Telugu.
>
> **H3 · Is there an age requirement?**
>
> The course is designed for adults. Please check eligibility with our team before enrolling. [VERIFY minimum age]

**CTA:** None

**Image:** None

**Internal links:** two-month weekend option → `/weekend-baking-classes`

---

### BG-12 · Final call to action (id `#enquiry`)

**Purpose:** Convert.

**Layout:** Full-width band: text left, callback form right (same form as the homepage, course preset to Beginner).

**Heading:** H2 · Take Your First Step into Baking

**Copy:**
> Speak with our team about the curriculum, upcoming batches and admissions. We'll help you check that this is the right course for you.
>
> Prefer to see the kitchen first? Book a campus visit, meet the team and look around before you decide.
>
> Next weekday batch: [DATE] · Next weekend batch: [DATE]

**CTA:** **Enquire Now** (form submit) · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 3 · Intermediate Baking Course

| Item | Value |
|---|---|
| URL | `/courses/intermediate-baking` |
| Status | New · Phase 1 · [VERIFY weekday duration: onboarding says 2 months, brochure title suggests 2.5 months. Do not publish a duration or "2 month course" wording until confirmed] |
| SEO title | Intermediate & Advanced Baking Course in Bangalore |
| Meta description | Develop your baking techniques with the intermediate programme at Doodles Baking Institute in Bangalore. Small batches and hands-on learning. |
| H1 | Intermediate Baking Course in Bangalore |
| Primary keyword | advanced baking course in bangalore (with "intermediate" as the page's main label) |
| Secondary keywords (use naturally) | bread baking / bread making classes, artisan bread, macaron making, commercial bread making (each only if confirmed in the syllabus), intensive baking course |
| Breadcrumb | Home › Courses › Intermediate Baking Course |
| Schema | Course, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system |

---

### IN-01 · Hero

**Purpose:** Tell experienced home bakers this is their next step.

**Layout:** Two columns. Left: breadcrumb, H1, intro, fact chips, buttons. Right: large photo.

**Heading:** H1 · Intermediate Baking Course in Bangalore

**Copy:**
> Take your baking further with an intermediate and advanced baking course at Doodles Baking Institute, Bengaluru. Strengthen your techniques, improve your consistency and gain the confidence to take on more challenging bakes, and your first customer orders.
>
> **Fee:** ₹1,15,000 · **Duration:** [VERIFY] months on weekdays or 4 months on weekends · **Format:** In-person, hands-on training

**CTA:** Primary: **Request Course Details** → `#enquiry` · Secondary: **Download Curriculum** → intermediate brochure PDF [VERIFY file]

**Image:** Right, 4:5. Shot: a student smoothing fondant on a tiered cake. File: `doodles-intermediate-baking-course-hero.webp`. Alt text: "Student covering a tiered cake with fondant in the Doodles intermediate baking course".

**Internal links:** Breadcrumb: Home → `/`

---

### IN-02 · Go beyond the basics

**Purpose:** Acknowledge what the visitor already knows and show the gap this course fills.

**Layout:** Single text column.

**Heading:** H2 · Go Beyond the Basics

**Copy:**
> You can already bake a good cake. Now you want it to look professional, turn out the same every time and hold up when a customer is waiting for it. That is the gap between home baking and confident, skilled baking, and it is exactly what this course is built to close.
>
> Our intermediate programme is a structured next step for people who understand the fundamentals. You will learn through practical sessions, personal guidance and plenty of opportunities to refine the skills you already have, so that harder techniques start to feel natural.
>
> By the end, you should be able to plan and finish more complex cakes and bakes on your own, understand why a technique works, and handle the kind of requests that customers and families actually make: a tiered birthday cake, a character cake for a child, a box of macarons or a loaf of good bread.

**CTA:** None

**Image:** None

**Internal links:** None

---

### IN-03 · Who should join

**Purpose:** Qualify visitors and redirect true beginners.

**Layout:** Three cards plus a small note underneath.

**Heading:** H2 · Who Should Join?

**Copy:**
> **H3 · Home bakers with the basics** · You bake regularly and want to raise the standard and range of what you make.
>
> **H3 · Bakers preparing to sell** · You want to take customer orders and need your cakes to look and taste right every time.
>
> **H3 · Learners heading for professional training** · You plan to train professionally and want stronger skills before you get there.
>
> New to baking? Start with our [beginner course](/courses/beginner-baking) first. It gives you the foundation this programme builds on.

**CTA:** None

**Image:** Line icons on each card.

**Internal links:** beginner course → `/courses/beginner-baking`

---

### IN-04 · Develop your baking techniques

**Purpose:** Show the course content and drive curriculum downloads.

**Layout:** Four module cards, each with a photo, H3 and two lines. Download button below.

**Heading:** H2 · Develop Your Baking Techniques

**Copy:**
> Expand your practical knowledge and approach more challenging techniques with confidence. You practise each technique yourself, get feedback and learn how to make your results more consistent. [VERIFY all four modules against the intermediate brochure before publishing]
>
> **H3 · Fondant and tiered celebration cakes**
>
> Cover, stack and finish tiered cakes, including the structure that keeps a wedding cake standing.
>
> **H3 · Sculpted cakes and characters**
>
> Shape and carve cakes into characters and 3D designs that make an occasion memorable.
>
> **H3 · Macarons**
>
> Learn the precise method behind smooth shells and even feet, one of baking's most demanding small bakes.
>
> **H3 · International breads**
>
> Work with yeast, dough development and proving to bake breads with real structure and flavour.
>
> Download the curriculum for the complete list of modules and recipes.
>
> These are skills many home bakers struggle to learn from videos alone. Fondant tears, tiers lean, macaron shells crack and bread refuses to rise, and it is hard to tell why without someone watching your technique. Practising them in a small batch, with an instructor checking each step, is the fastest way to make them reliable.

**CTA:** **Download Curriculum** → intermediate brochure PDF

**Image:** One photo per card. Files and alt text:
- `doodles-tiered-fondant-cake.webp` · "Three-tier fondant wedding cake made by a Doodles student"
- `doodles-sculpted-character-cake.webp` · "Sculpted character cake from the Doodles intermediate course"
- `doodles-student-macarons.webp` · "Tray of student-made macarons with even feet"
- `doodles-international-breads.webp` · "Freshly baked international breads in the Doodles kitchen"

**Internal links:** None

---

### IN-05 · From home baker to customer orders

**Purpose:** Connect the skills to the visitor's real goal: selling with confidence.

**Layout:** Photo right, text left.

**Heading:** H2 · Bake with the Consistency Customers Expect

**Copy:**
> When you bake for yourself, a small mistake is fine. When someone has paid for a birthday cake, it is not. The real difference between a home baker and a confident seller is consistency: the same texture, the same finish and the same result, order after order.
>
> This course focuses on exactly that. You repeat techniques until they are reliable, learn how to plan and structure larger bakes, and understand how to fix problems before a customer ever sees them.

**CTA:** None

**Image:** Right, 1:1. Shot: a finished celebration cake boxed and ready for collection. File: `doodles-celebration-cake-order-ready.webp`. Alt text: "Finished celebration cake boxed and ready for a customer".

**Internal links:** None

---

### IN-05A · How skilled bakers plan a big cake

**Purpose:** Useful, practical content that shows expertise and keeps visitors reading.

**Layout:** Five-step vertical timeline.

**Heading:** H2 · How Skilled Bakers Plan a Big Celebration Cake

**Copy:**
> A tiered or sculpted cake is not one bake. It is a small project. Here is how experienced bakers think it through, and the kind of planning you will practise as your skills grow.
>
> **H3 · 1. Understand the brief**
>
> Confirm the number of guests, flavours, dietary needs such as eggless, the design and the date before anything else.
>
> **H3 · 2. Plan the structure**
>
> Decide tier sizes, supports and the order of work. A beautiful design fails if the structure cannot hold it.
>
> **H3 · 3. Work backwards from the date**
>
> Bake, fill, cover and decorate on a timeline that leaves room for a second attempt if something goes wrong.
>
> **H3 · 4. Finish with care**
>
> Fondant, piping and details take longer than most people expect. Good finishing is patient work.
>
> **H3 · 5. Deliver safely**
>
> Boxing, cooling and transport decide whether the cake arrives the way it left your kitchen.

**CTA:** None

**Image:** None

**Internal links:** None

---

### IN-06 · Personalised, practical learning

**Purpose:** Reinforce the Doodles teaching method.

**Layout:** Text column with three short highlight lines.

**Heading:** H2 · Personalised, Practical Learning

**Copy:**
> Our small batch approach means you can talk to your instructor, ask questions and get direct feedback on your work. We focus on helping you understand the process, so you are not just following a recipe card. When you understand why something works, you can repeat it, adapt it and fix it.
>
> - You work on every product yourself
>
> - Your instructor checks your technique as you go
>
> - Mistakes become lessons, not wasted batches

**CTA:** None

**Image:** None

**Internal links:** None

---

### IN-07 · What is included

**Purpose:** Show value for the fee.

**Layout:** Five icon tiles (same style as the beginner page).

**Heading:** H2 · What Is Included?

**Copy:**
> **H3 · Structured practical sessions** · Hands-on training in every class.
>
> **H3 · Personal guidance** · Feedback from your instructor in a small batch.
>
> **H3 · Full baking kit** · Included in the course fee.
>
> **H3 · Course certificate** · A course completion certificate issued by Doodles Baking Institute.
>
> **H3 · Continued learning support** · Guidance after the course as you practise and take orders.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### IN-07A · Why train at Doodles

**Purpose:** Trust in the institute and teacher.

**Layout:** Founder photo left, text right.

**Heading:** H2 · Learn from a Kitchen That Has Trained 1,000+ Bakers

**Copy:**
> Doodles Baking Institute was founded in 2020 by Chef Suman in HBR Layout, Bengaluru. Since then, more than 1,000 students have trained in our kitchen, and some have gone on to open their own cafés and baking institutes.
>
> Our approach has stayed the same from day one: small batches, real practice and a teacher who knows your name and your work. At intermediate level, that personal attention matters even more, because the techniques are finer and small corrections make a big difference.

**CTA:** **Book a Campus Visit** → `#enquiry`

**Image:** Left, 4:5. Shot: Chef Suman correcting a student's piping. File: `doodles-chef-suman-intermediate-class.webp`. Alt text: "Chef Suman guiding an intermediate student on piping technique".

**Internal links:** None

---

### IN-08 · Fees and learning options

**Purpose:** State the price and give both schedules.

**Layout:** Two option cards.

**Heading:** H2 · Course Fees and Learning Options

**Copy:**
> The intermediate programme costs ₹1,15,000, whether you study on weekdays or weekends.
>
> **H3 · Weekday batch** · [VERIFY] months · ₹1,15,000 · Usually opens every month
>
> **H3 · Weekend batch** · 4 months · ₹1,15,000 · Usually opens every two months
>
> If you work or study during the week, the [four-month weekend programme](/weekend-baking-classes) lets you train without a break from your commitments. See the [full fee table](/baking-course-fees) to compare every course.
>
> **Which schedule suits you?** Weekday batches move faster and suit people who can give the course their full attention for a shorter time. Weekend batches take longer but leave room to practise at home between sessions, which helps if you are working or studying during the week.

**CTA:** **Get Upcoming Dates** → `#enquiry`

**Image:** None

**Internal links:** four-month weekend programme → `/weekend-baking-classes` · full fee table → `/baking-course-fees`

---

### IN-09 · Are you ready for this course?

**Purpose:** A quick self-check that helps people choose the right level and reduces wrong-level enquiries.

**Layout:** Checklist card with tick icons.

**Heading:** H2 · Are You Ready for the Intermediate Course?

**Copy:**
> You are likely ready if most of these sound like you:
>
> - You can bake a basic sponge or butter cake without a recipe video
>
> - You have frosted and piped cakes, even if the finish is not perfect yet
>
> - You understand oven temperatures and how to tell when a bake is done
>
> - You want to learn techniques you cannot pick up easily on your own
>
> Not sure? Message us a few photos of your recent bakes and our team will tell you honestly which level suits you, even if that means starting with the beginner course.

**CTA:** **Send Us Your Bakes on WhatsApp** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None

---

### IN-10 · Prepare for professional baking

**Purpose:** Upsell the diploma for career-focused visitors.

**Layout:** Banner with text and button.

**Heading:** H2 · Thinking About a Career in Baking?

**Copy:**
> If your goal is to work in the baking industry or run your own bakery, explore our comprehensive [Professional Baking Diploma](/courses/professional-baking-diploma). It brings together advanced baking, pastry and business learning in one programme.

**CTA:** **Explore the Professional Diploma** → `/courses/professional-baking-diploma`

**Image:** Background crop of a pastry showpiece. File: `doodles-diploma-banner-pastry.webp`. Alt text: "Pastry showpiece made by a Doodles professional diploma student".

**Internal links:** Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### IN-11 · FAQ

**Purpose:** Answer final questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Is previous experience required?**
>
> Yes, this programme is for learners with basic baking skills. If you are unsure, our team can help you decide which level suits you.
>
> **H3 · What is the fee?**
>
> ₹1,15,000, with the baking kit included.
>
> **H3 · Are weekend batches available?**
>
> Yes. We offer a four-month weekend programme at the same fee.
>
> **H3 · Is the training hands-on?**
>
> Yes. Students work on every product themselves in practical sessions.
>
> **H3 · Will this course help me take customer orders?**
>
> It is designed to build the consistency and techniques you need before selling. For deeper business learning, look at the Professional Diploma.
>
> **H3 · Do you teach eggless versions?**
>
> Training at Doodles covers eggless, vegan, gluten-free and sugar-free baking. Ask which of these are part of the intermediate modules.
>
> **H3 · What are the class timings?**
>
> Regular sessions run from 9:30 AM to 4:00 PM. Weekend timings are shared when you enquire. [VERIFY batch schedule]
>
> **H3 · Which languages can I talk to the team in?**
>
> English, Hindi, Kannada, Tamil or Telugu.
>
> **H3 · Do I get a certificate?**
>
> Yes. Doodles issues a course completion certificate.
>
> **H3 · Can I do the intermediate course right after the beginner course?**
>
> Yes. You can continue straight on, or practise at home for a while first. Our team can advise you.

**CTA:** None

**Image:** None

**Internal links:** None

---

### IN-12 · Final call to action (id `#enquiry`)

**Purpose:** Convert.

**Layout:** Full-width band with the callback form (course preset to Intermediate).

**Heading:** H2 · Build on What You Already Know

**Copy:**
> Tell us about your baking experience and goals. We'll share the curriculum, fees and upcoming batch dates, and help you confirm that this is the right level for you. You are welcome to visit the kitchen and meet the team before you enrol.
>
> Next weekday batch: [DATE] · Next weekend batch: [DATE]

**CTA:** **Speak to Our Admissions Team** (form submit) · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 4 · Professional Baking Diploma

| Item | Value |
|---|---|
| URL | `/courses/professional-baking-diploma` |
| Status | New · Phase 1 · Highest course priority |
| SEO title | Professional Baking Diploma in Bangalore \| Doodles |
| Meta description | Pursue your passion with a three-month professional baking diploma at Doodles, Bangalore. Hands-on training, small batches and business guidance. |
| H1 | Professional Baking Diploma in Bangalore |
| Primary keyword | professional baking courses in bangalore |
| Secondary keywords (use naturally) | baking diploma, diploma in baking and pastry, pastry course / pastry chef course, patisserie, chocolate making, bakery and confectionery, commercial baking, hands-on baking course, 3 month baking course. Module keywords only where the syllabus confirms them. |
| Breadcrumb | Home › Courses › Professional Baking Diploma |
| Schema | Course, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system |
| Credential rule | The diploma certificate is issued by Doodles Baking Institute. Never say "accredited", "recognised by" or "government approved" unless the client provides proof. |

---

### DP-01 · Hero

**Purpose:** Position the diploma as the serious, career-focused programme.

**Layout:** Two columns. Left: breadcrumb, H1, intro, fact chips, two buttons. Right: large photo or short looping video.

**Heading:** H1 · Professional Baking Diploma in Bangalore

**Copy:**
> Turn your passion for baking into professional skill with our comprehensive three-month diploma at Doodles Baking Institute, Bengaluru. Designed for aspiring bakers, future bakery and café owners and anyone building a career in baking, it brings together advanced baking, pastry and the business knowledge to use them.
>
> **Duration:** 3 months (weekdays) or 6 months (weekends) · **Fee:** ₹1,80,000 · **Format:** 100% hands-on training

**CTA:** Primary: **Apply for the Professional Diploma** → `#enquiry` · Secondary: **Download Course Curriculum** → diploma brochure PDF [VERIFY file]

**Image:** Right, 4:5. Shot: a diploma student glazing an entremet, focused, in chef whites. File: `doodles-professional-baking-diploma-hero.webp`. Alt text: "Professional baking diploma student glazing an entremet at Doodles, Bengaluru".

**Internal links:** Breadcrumb: Home → `/`

---

### DP-02 · Build the skills to become a professional baker

**Purpose:** Explain what "professional" really means and why this course exists.

**Layout:** Text column with one large statement line.

**Heading:** H2 · Build the Skills to Become a Professional Baker

**Copy:**
> Professional baking takes more than knowing recipes. It takes practical understanding, consistency, attention to detail and the confidence to work on your own, often under time pressure and for paying customers.
>
> Our professional baking course is designed to build exactly those skills through structured training and personal guidance. At Doodles, you do not watch from the back of a large class. You work through every technique yourself and get feedback throughout the programme.
>
> **The goal is not to bake one perfect entremet. It is to be able to bake it again tomorrow, and the day after.**

**CTA:** None

**Image:** None

**Internal links:** None

---

### DP-03 · Who is this diploma for

**Purpose:** Let career-minded visitors see themselves here.

**Layout:** Six cards in a 3 × 2 grid.

**Heading:** H2 · Who Is This Diploma For?

**Copy:**
> **H3 · Aspiring professional bakers** · You want baking to be your work, not just your hobby.
>
> **H3 · Future pastry chefs** · You are drawn to pastry and patisserie and want serious practical training.
>
> **H3 · Home bakers going professional** · You already bake well and want professional-level skills and structure.
>
> **H3 · Career changers** · You are leaving another field and need comprehensive training to start again in baking.
>
> **H3 · Bakery and café founders** · You plan to open your own place and need both the skills and the business basics.
>
> **H3 · Students after school or college** · You want full practical training before choosing your path in the industry.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### DP-04 · Professional baking curriculum

**Purpose:** Show the depth of the programme and drive brochure downloads. Main home for pastry, chocolate and confectionery keywords, only where confirmed.

**Layout:** Four large tabs or cards, each with photo, H3, short text and example bakes.

**Heading:** H2 · Explore the Professional Baking Curriculum

**Copy:**
> Our diploma brings together practical techniques and the knowledge you need to grow as a baker. The detailed curriculum lists every recipe, method and specialised module. [VERIFY all four areas and every example against the diploma brochure. Remove any that are not confirmed.]
>
> **H3 · Pastry and patisserie**
>
> Learn the layered, precise work of modern pastry, from mousse-based entremets to choux pastry, building each component and bringing them together.
>
> *Examples: entremets, choux pastry*
>
> **H3 · Laminated dough and viennoiserie**
>
> Fold butter and dough into the fine layers that make croissants rise, and learn the timing and temperature control laminated dough demands.
>
> *Examples: croissants, laminated doughs*
>
> **H3 · Chocolate and confectionery**
>
> Temper chocolate, mould bonbons and make truffles with a clean shine and snap, one of the most technical areas of pastry work.
>
> *Examples: chocolate bonbons, truffles*
>
> **H3 · The business of baking**
>
> Understand what it takes to sell what you make: costing your products, food safety basics under FSSAI, and marketing your work online.
>
> *Topics: product costing, FSSAI basics, digital marketing*
>
> Interested in pastry training, confectionery, chocolate making or commercial baking techniques? Speak with our team and we'll walk you through the full curriculum.

**CTA:** **Download Complete Diploma Curriculum** → diploma brochure PDF

**Image:** One photo per area. Files and alt text:
- `doodles-diploma-entremets.webp` · "Mirror-glazed entremets made in the Doodles professional diploma"
- `doodles-diploma-croissants.webp` · "Laminated croissants showing layers, baked by a diploma student"
- `doodles-diploma-chocolate-bonbons.webp` · "Hand-painted chocolate bonbons from the diploma chocolate module"
- `doodles-diploma-business-session.webp` · "Diploma students working on product costing in class"

**Internal links:** None

---

### DP-05 · A professional training environment

**Purpose:** Explain how Doodles teaches, using the four approved pillars.

**Layout:** Four tiles with icons.

**Heading:** H2 · Learn in a Professional Training Environment

**Copy:**
> **H3 · Hands-on practice**
>
> You take part in every session and build your skills through real, practical work.
>
> **H3 · Personal attention**
>
> Small batches mean you can talk to your instructor and get individual guidance on your technique.
>
> **H3 · Real confidence**
>
> You learn to approach baking tasks on your own and understand the technique behind every step.
>
> **H3 · Learning beyond recipes**
>
> You explore the knowledge and practical judgement that turn a good baker into a professional one.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### DP-06 · What professional bakers need

**Purpose:** Helpful, expert content that answers "what does a pro baker actually do differently?" and supports the career keywords.

**Layout:** Photo left, four short H3 blocks right.

**Heading:** H2 · What Professional Bakers Do Differently

**Copy:**
> The gap between a talented home baker and a professional is rarely one recipe. It is a set of habits that you build through repetition.
>
> **H3 · They work to a standard, not a mood**
>
> Every batch should match the last. Professionals measure precisely, follow a method and check their results.
>
> **H3 · They plan their time**
>
> Pastry has waiting built in: chilling, proving, setting. Professionals plan a day of work so that nothing waits for them and they never wait for nothing.
>
> **H3 · They know their costs**
>
> A beautiful product that loses money is not a business. Professionals know what every item costs to make and price it properly.
>
> **H3 · They take food safety seriously**
>
> Hygiene, storage and labelling protect customers and the business. Understanding FSSAI basics is part of working professionally in India.

**CTA:** None

**Image:** Left, 4:5. Shot: a clean, organised workstation with a timer, weighed ingredients and a pastry in progress. File: `doodles-professional-baking-workstation.webp`. Alt text: "Organised pastry workstation with weighed ingredients in the Doodles kitchen".

**Internal links:** None

---

### DP-07 · Starting your own baking business

**Purpose:** Speak to future owners and link to business guidance.

**Layout:** Text left, highlight card right.

**Heading:** H2 · Planning to Start Your Own Baking Business?

**Copy:**
> Many aspiring bakers dream of a home bakery, a café or an independent brand. At Doodles, we support students who want to explore entrepreneurship and understand the practical steps involved in setting up a baking business.
>
> Our approach combines skill development with [bakery business guidance](/home-baking-business), so you are ready for the decisions that come after the classroom: what to sell, how to price it, and how to find your first customers. Former Doodles students have gone on to open their own cafés and baking institutes.

**CTA:** None

**Image:** Right, 1:1. Shot: a small display of packaged, labelled bakes ready for sale. File: `doodles-diploma-products-ready-to-sell.webp`. Alt text: "Packaged and labelled bakes prepared for sale by a diploma student".

**Internal links:** bakery business guidance → `/home-baking-business` [CONDITIONAL: remove the link until that page is published]

---

### DP-08 · Certificate and career support

**Purpose:** Be clear and honest about the certificate and support, which builds trust.

**Layout:** Two cards side by side.

**Heading:** H2 · Course Certificate and Career Support

**Copy:**
> **H3 · Your certificate**
>
> When you complete the diploma, you receive a course completion certificate issued by Doodles Baking Institute.
>
> **H3 · Career and business guidance**
>
> We offer career and business guidance as part of the diploma. Speak with our admissions team to understand the career support, placement arrangements and business mentoring that apply to your batch. [VERIFY: no placement guarantee or partner names without documented terms]

**CTA:** **Ask About Career Support** → `#enquiry`

**Image:** None

**Internal links:** None

---

### DP-09 · Fees and duration

**Purpose:** State the investment clearly and show both schedules.

**Layout:** Two option cards.

**Heading:** H2 · Course Fees and Duration

**Copy:**
> The diploma fee is the same for weekday and weekend study. Choose the schedule that fits your life.
>
> **H3 · Weekday Professional Diploma** · 3 months · ₹1,80,000
>
> **H3 · Weekend Professional Diploma** · 6 months · ₹1,80,000
>
> Working full time? The [six-month weekend diploma](/weekend-baking-classes) lets you train without leaving your job. You can also [compare fees and schedules](/baking-course-fees) for every Doodles course.

**CTA:** **Get Batch Dates** → `#enquiry`

**Image:** None

**Internal links:** six-month weekend diploma → `/weekend-baking-classes` · compare fees and schedules → `/baking-course-fees`

---

### DP-09A · Choosing a baking diploma

**Purpose:** Helpful buyer guidance for people comparing diplomas across Bangalore. Builds trust by being useful, not salesy.

**Layout:** Five numbered rows, question on the left, short answer on the right.

**Heading:** H2 · Five Questions to Ask Before You Choose a Baking Diploma

**Copy:**
> A diploma is a real investment of time and money. Whichever institute you choose, these questions will help you compare fairly.
>
> **H3 · 1. How much of the time will I actually bake?**
>
> Ask whether you work on every recipe yourself or watch demonstrations. At Doodles, training is 100% hands-on.
>
> **H3 · 2. How many students are in a batch?**
>
> Batch size decides how much guidance you get. Small batches mean your instructor can see your work and correct it as you go.
>
> **H3 · 3. Can I see the full curriculum?**
>
> A serious programme should hand you a written curriculum before you pay. Ask for ours and compare it line by line.
>
> **H3 · 4. Who issues the certificate?**
>
> Know exactly who issues the certificate and what it represents. Ours is issued by Doodles Baking Institute, and we say so clearly.
>
> **H3 · 5. What happens after the course?**
>
> Ask what support continues once classes end, whether that is career guidance, business advice or simply a team you can call with questions.

**CTA:** **Ask Us These Questions** → `#enquiry`

**Image:** None

**Internal links:** None

---

### DP-10 · What is included

**Purpose:** Show value for a significant investment.

**Layout:** Six icon tiles.

**Heading:** H2 · What Is Included in Your Course?

**Copy:**
> **H3 · Hands-on professional training** · Every technique practised by you.
>
> **H3 · Small batches** · Personal guidance throughout the programme.
>
> **H3 · Full baking kit** · Included in the fee.
>
> **H3 · Course certificate** · Issued by Doodles Baking Institute.
>
> **H3 · Business guidance** · Costing, food safety basics and marketing your work.
>
> **H3 · Continued support** · Guidance after the course as you take your next step.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### DP-11 · Is the diploma right for you

**Purpose:** Help visitors compare the three levels and pick correctly.

**Layout:** Comparison table, diploma column highlighted.

**Heading:** H2 · Is the Diploma the Right Course for You?

**Copy:**
> | | Beginner | Intermediate | Professional Diploma |
> |---|---|---|---|
> | Best for | Starting from scratch | Building on the basics | Baking as a career or business |
> | Weekday duration | 1 month | [VERIFY] | 3 months |
> | Weekend duration | 2 months | 4 months | 6 months |
> | Fee | ₹55,000 | ₹1,15,000 | ₹1,80,000 |
> | Business learning | Pricing basics | Preparing for orders | Costing, FSSAI basics, marketing |
>
> If you are not sure, start a conversation with our team. We'll look at your experience and goals and recommend honestly.

**CTA:** **Help Me Choose** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** Column headings link: Beginner → `/courses/beginner-baking` · Intermediate → `/courses/intermediate-baking`

---

### DP-12 · Student journeys

**Purpose:** Real proof from people who did the course.

**Layout:** Two or three story cards with photo, name, what they do now. Hide the section until approved stories exist.

**Heading:** H2 · Where Our Students Go Next

**Copy:**
> Every aspiring baker has a different goal. Some want to work in the industry, while others want to build their own business. Explore the creations and experiences of students who have trained at Doodles.
>
> [Story cards: approved real alumni only · VERIFY names, photos and consent]

**CTA:** **View Student Success Stories** (only when a real page or gallery exists)

**Image:** Alumni photos with consent. File pattern: `doodles-alumni-[firstname].webp`. Alt text: "[Name], Doodles diploma graduate, at [their bakery or workplace]".

**Internal links:** None

---

### DP-13 · FAQ

**Purpose:** Handle serious buyers' questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · How long is the diploma?**
>
> Three months on weekdays, or six months on weekends.
>
> **H3 · What is the professional baking course fee?**
>
> ₹1,80,000 for either the weekday or the weekend format. Ask our team about payment options.
>
> **H3 · Can I join if I want to become a pastry chef?**
>
> The diploma is designed for aspiring baking professionals. Review the curriculum with our team to understand its pastry content and whether it suits your goals.
>
> **H3 · Is the diploma externally accredited?**
>
> The certificate is issued by Doodles Baking Institute. It is not presented as an external or government accreditation.
>
> **H3 · Does Doodles provide placement support?**
>
> We offer career guidance. Contact admissions for the placement arrangements, eligibility and conditions that apply to your batch.
>
> **H3 · Can you help me start a bakery?**
>
> Yes. Business guidance is part of how we support aspiring entrepreneurs.
>
> **H3 · Do I need experience before the diploma?**
>
> The diploma is comprehensive. Talk to our team about your current skills, and we'll tell you whether to start here or with a shorter course.
>
> **H3 · Is eggless baking covered?**
>
> Training at Doodles covers eggless, vegan, gluten-free and sugar-free baking. Ask which are included in the diploma modules.

**CTA:** None

**Image:** None

**Internal links:** None

---

### DP-14 · Final call to action (id `#enquiry`)

**Purpose:** Convert serious applicants.

**Layout:** Full-width band, text left, callback form right (course preset to Professional Diploma).

**Heading:** H2 · Invest in Your Future as a Baker

**Copy:**
> If you are serious about building professional baking skills, speak with our team about the programme, upcoming batches and admissions. Visit the kitchen, look through the curriculum and ask every question before you decide.
>
> Next weekday batch: [DATE] · Next weekend batch: [DATE]

**CTA:** **Apply for the Diploma** (form submit) · **Request Detailed Curriculum** → brochure PDF · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 5 · Weekend Baking Classes

| Item | Value |
|---|---|
| URL | `/weekend-baking-classes` |
| Status | New · Phase 1 |
| SEO title | Weekend Baking Classes in Bangalore \| Doodles |
| Meta description | Learn baking on weekends at Doodles Bangalore. Explore two, four and six-month weekend programmes with personalised, hands-on training. |
| H1 | Weekend Baking Classes in Bangalore |
| Primary keyword | weekend baking classes in bangalore |
| Secondary keywords (use naturally) | weekend baking courses in bangalore, part time baking courses in bangalore, baking classes for working professionals, weekend bakery course, weekend cake baking classes (only if cake modules are confirmed) |
| Breadcrumb | Home › Weekend Baking Classes |
| Schema | WebPage, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system |

---

### WK-01 · Hero

**Purpose:** Tell busy people right away that serious training fits around their week.

**Layout:** Two columns. Left: breadcrumb, H1, intro, three chips, two buttons. Right: photo.

**Heading:** H1 · Weekend Baking Classes in Bangalore

**Copy:**
> Make time for your passion without putting your weekday commitments aside. Our weekend programmes at Doodles Baking Institute are designed for working professionals, college students, home bakers and aspiring entrepreneurs who want a flexible way to learn baking properly.
>
> **2, 4 or 6 months** · **From ₹55,000** · **Small batches, 100% hands-on**

**CTA:** Primary: **Explore Weekend Batches** → `#weekend-courses` · Secondary: **WhatsApp Us** → `https://wa.me/918762553092`

**Image:** Right, 4:5. Shot: relaxed Saturday class, students in aprons laughing while shaping dough. File: `doodles-weekend-baking-class-bangalore.webp`. Alt text: "Students at a weekend baking class at Doodles in HBR Layout, Bengaluru".

**Internal links:** Breadcrumb: Home → `/`

---

### WK-02 · Learning that fits your schedule

**Purpose:** Show empathy for the visitor's real constraint: time.

**Layout:** Text column with three small "life" tags.

**Heading:** H2 · Professional Learning That Fits Your Schedule

**Copy:**
> You may have a full-time job, college classes or responsibilities at home that make weekday training impossible. That should not stop you from learning baking the right way.
>
> Our weekend courses give you the same practical, structured training as our weekday programmes, spread over a longer period so it fits into your life. You come in on the weekend, bake with your own hands, get feedback from your instructor, and go back to your week with new skills to practise.
>
> **Work during the week. Bake on the weekend. Keep both going.**

**CTA:** None

**Image:** None

**Internal links:** None

---

### WK-02A · Why weekend learning works

**Purpose:** Turn "slower" into a benefit. Answers the doubt "will weekends be enough?"

**Layout:** Four short benefit blocks in a row, each with an icon.

**Heading:** H2 · Why Many Bakers Learn Better on Weekends

**Copy:**
> A longer course is not a weaker course. For a lot of people, it is the format that actually leads to skill that sticks.
>
> **H3 · More time to practise**
>
> Each technique has a full week to settle before the next class. You come back having tried it again on your own.
>
> **H3 · No career break needed**
>
> You keep your job, your studies or your home routine, and you keep your income while you train.
>
> **H3 · Lower pressure, steadier progress**
>
> A weekend pace gives you room to make mistakes, ask questions and improve without rushing.
>
> **H3 · Test the path before you commit**
>
> If you are thinking about a career change or a home bakery, a weekend course lets you test the idea properly before you take a bigger step.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### WK-03 · Choose your weekend course (id `#weekend-courses`)

**Purpose:** The main decision section. Three clear options, each linking to its full course page.

**Layout:** Three cards side by side. Each: H3, duration, fee, who it suits, button. Middle card can be highlighted.

**Heading:** H2 · Choose Your Weekend Baking Course

**Copy:**
> **H3 · Two-Month Weekend Course · ₹55,000**
>
> A strong foundation for people starting from scratch. You learn the core techniques, ingredients and methods behind everyday baking, with plenty of time to practise between sessions. Covers the same ground as our [Beginner Baking Course](/courses/beginner-baking).
>
> **H3 · Four-Month Weekend Course · ₹1,15,000**
>
> For learners who already know the basics and want to develop their skills further. You work on more advanced techniques, finishing and presentation. Covers the same ground as our [Intermediate Baking Course](/courses/intermediate-baking).
>
> **H3 · Six-Month Professional Diploma · ₹1,80,000**
>
> Comprehensive training for people exploring a baking career or business while balancing other commitments. The weekend version of our [Professional Baking Diploma](/courses/professional-baking-diploma), with the same fee as the weekday format.

**CTA:** One button per card: **View Beginner Course** · **View Intermediate Course** · **View Professional Diploma** (links as above)

**Image:** Small photo on top of each card. Files and alt text:
- `doodles-weekend-foundation-course.webp` · "Freshly baked bread and cookies from the weekend foundation course"
- `doodles-weekend-intermediate-course.webp` · "Decorated cake made in the four-month weekend course"
- `doodles-weekend-professional-diploma.webp` · "Pastry plated by a weekend diploma student"

**Internal links:** Beginner Baking Course → `/courses/beginner-baking` · Intermediate Baking Course → `/courses/intermediate-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### WK-04 · Weekday vs weekend

**Purpose:** Let visitors compare the two formats side by side in seconds.

**Layout:** Simple comparison table.

**Heading:** H2 · Weekday or Weekend: How the Formats Compare

**Copy:**
> Both formats teach the same skills at the same fee. The difference is how the time is spread.
>
> | Course | Weekday | Weekend | Fee |
> |---|---|---|---|
> | Beginner / Foundation | 1 month | 2 months | ₹55,000 |
> | Intermediate | [VERIFY] | 4 months | ₹1,15,000 |
> | Professional Diploma | 3 months | 6 months | ₹1,80,000 |
>
> Weekday courses suit people who can take a block of time off. Weekend courses suit people who need to keep working or studying. If you are unsure, our team can help you weigh the two.

**CTA:** **Talk to Admissions** → `#enquiry`

**Image:** None

**Internal links:** None

---

### WK-04A · Which weekend course is right for you

**Purpose:** A quick self-check so visitors pick the right level without calling.

**Layout:** Three rows: "If you..." on the left, recommended course on the right.

**Heading:** H2 · Which Weekend Course Should You Choose?

**Copy:**
> **H3 · Choose the two-month course if...**
>
> You have never baked seriously, or you bake at home but learnt from videos and want to understand the basics properly. You want a strong foundation before deciding how far to go.
>
> **H3 · Choose the four-month course if...**
>
> You are comfortable with everyday baking and want to move into more advanced techniques, better finishing and more confident presentation. You may already take a few orders from friends or family.
>
> **H3 · Choose the six-month diploma if...**
>
> You are serious about baking as a career or a business. You want comprehensive training, including the business side, and you need to keep working while you learn.
>
> Still unsure? Send us a few photos of your recent bakes on WhatsApp. Our team will look at your current level and tell you honestly where to start.

**CTA:** **Send Us Your Bakes** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None

---

### WK-05 · Who can join

**Purpose:** Let each type of visitor find themselves on the page.

**Layout:** Six cards in a 3 × 2 grid with icons.

**Heading:** H2 · Who Can Join Our Weekend Classes?

**Copy:**
> **H3 · Working professionals** · Learn baking seriously without taking leave from your job.
>
> **H3 · College students** · Build a real skill alongside your studies.
>
> **H3 · Homemakers** · Turn time on the weekend into structured, practical learning.
>
> **H3 · Home bakers** · Improve technique and consistency in the bakes you already make.
>
> **H3 · Aspiring entrepreneurs** · Build the skills for a future home bakery or café while keeping your income.
>
> **H3 · Career changers** · Test and train for a new career in baking before you leave your current one.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### WK-06 · Hands-on sessions

**Purpose:** Reassure that weekend does not mean "lighter" training.

**Layout:** Photo left, text and three points right.

**Heading:** H2 · Learn Through Hands-on Sessions

**Copy:**
> Weekend students get the same approach as every Doodles student: small batches, practical training and personal guidance.
>
> **H3 · You bake, every session**
>
> Every student works through the techniques with their own hands. You learn by doing, not by watching.
>
> **H3 · Feedback as you go**
>
> In a small batch your instructor sees your work, answers your questions and helps you fix problems on the spot.
>
> **H3 · Time to practise between classes**
>
> The gap between weekends is an advantage. You can try what you learnt at home and come back with questions.

**CTA:** None

**Image:** Left, 4:5. Shot: instructor guiding one student's hand while piping. File: `doodles-weekend-hands-on-guidance.webp`. Alt text: "Instructor guiding a student's piping technique during a weekend class".

**Internal links:** None

---

### WK-07 · Making weekend learning work

**Purpose:** Practical, helpful advice for part-time learners. Supports "part time baking courses" naturally.

**Layout:** Four tips in a 2 × 2 grid.

**Heading:** H2 · How to Get the Most from a Part-Time Baking Course

**Copy:**
> Learning part-time works best with a little planning. These habits help weekend students progress steadily.
>
> **H3 · Practise one thing during the week**
>
> Pick one technique from the weekend and repeat it at home once or twice. Short, regular practice builds skill faster than one long session.
>
> **H3 · Keep simple notes**
>
> Write down what went well and what did not. Bring your notes and questions to the next class.
>
> **H3 · Protect your weekend slot**
>
> Treat class time like any other commitment. Consistent attendance matters more than anything else.
>
> **H3 · Share what you bake**
>
> Baking for family, friends or colleagues gives you honest feedback and a reason to keep practising.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WK-08 · What is included

**Purpose:** Show value; same inclusions as weekday.

**Layout:** Five icon tiles.

**Heading:** H2 · What Is Included in a Weekend Course?

**Copy:**
> **H3 · Hands-on training** · Every technique practised by you.
>
> **H3 · Small batches** · Personal attention from your instructor.
>
> **H3 · Full baking kit** · Included in the course fee.
>
> **H3 · Course certificate** · Issued by Doodles Baking Institute when you complete the course.
>
> **H3 · Guidance after the course** · Advice on your next step, whether that is further training, a job or your own business.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### WK-09 · Upcoming weekend batches

**Purpose:** Create a reason to act now, without inventing dates.

**Layout:** Highlight band with batch dates (or just the text if no dates are confirmed).

**Heading:** H2 · Upcoming Weekend Batches

**Copy:**
> Weekend batches generally open every two months. Seats are limited because we keep batches small. Contact admissions for confirmed start dates, class timings and seat availability.
>
> Next weekend batch: [DATE] · Class timing: [VERIFY]

**CTA:** **Check Weekend Batch Availability** → `#enquiry`

**Image:** None

**Internal links:** None

---

### WK-09A · How to join a weekend batch

**Purpose:** Remove friction by showing exactly what happens after the enquiry.

**Layout:** Four numbered steps in a horizontal line (stacked on mobile).

**Heading:** H2 · How to Join a Weekend Batch

**Copy:**
> **H3 · 1. Tell us about yourself**
>
> Send a WhatsApp message or fill in the form with your experience and what you want to learn.
>
> **H3 · 2. Speak with admissions**
>
> Our team will talk through your goals and recommend the course that fits your current skill level.
>
> **H3 · 3. Review the curriculum and fees**
>
> We'll share the course details, the fee and the dates of the next weekend batch. Visit the kitchen if you'd like to see it first.
>
> **H3 · 4. Confirm your seat**
>
> Complete admission as guided by our team, and you're ready for your first weekend class.

**CTA:** **Start Step 1 on WhatsApp** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None

---

### WK-10 · Visit the kitchen

**Purpose:** Local trust and directions. Encourages a visit before signing up.

**Layout:** Text left, small map or photo right.

**Heading:** H2 · Visit Our Kitchen in HBR Layout

**Copy:**
> Our institute is on the 3rd floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru 560043. We are open Tuesday to Sunday, 9 AM to 6 PM, and closed on Mondays, so a weekend visit is easy to plan. Come and see the kitchen, meet the team and ask about the course before you decide.
>
> The institute is a short drive from Kalyan Nagar, Hennur, Banaswadi and Hebbal, which makes weekend travel simple if you live or work in North Bengaluru. Message us before you come so someone is free to show you around, walk you through the curriculum and answer your questions about the weekend schedule.

**CTA:** **Get Directions** → Google Maps link [VERIFY] · **Call +91 87625 53092** → `tel:+918762553092`

**Image:** Right, 16:9. Shot: the training kitchen with workstations ready. File: `doodles-training-kitchen-hbr-layout.webp`. Alt text: "Training kitchen at Doodles Baking Institute, HBR Layout".

**Internal links:** None

---

### WK-11 · FAQ

**Purpose:** Answer weekend-specific questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Do you offer part-time baking courses in Bangalore?**
>
> Yes. Our weekend programmes are the part-time alternative to our weekday courses.
>
> **H3 · What do weekend baking classes cost?**
>
> Weekend courses start at ₹55,000 for two months. See our [fees and admissions](/baking-course-fees) page for every option.
>
> **H3 · Can working professionals join?**
>
> Yes. Weekend batches are designed for learners who cannot attend on weekdays.
>
> **H3 · Is the professional diploma available on weekends?**
>
> Yes. The six-month weekend diploma costs ₹1,80,000, the same as the weekday format.
>
> **H3 · Is the weekend course different from the weekday course?**
>
> The skills taught are the same. The weekend format spreads them over a longer period.
>
> **H3 · Do I need any experience for the two-month course?**
>
> No. The two-month weekend course is a foundation course for people starting out.
>
> **H3 · What are the weekend class timings?**
>
> Timings are confirmed for each batch. Contact admissions for the current schedule.

**CTA:** None

**Image:** None

**Internal links:** fees and admissions → `/baking-course-fees`

---

### WK-12 · Final call to action (id `#enquiry`)

**Purpose:** Convert with a short form.

**Layout:** Full-width band, text left, callback form right (preference preset to Weekend).

**Heading:** H2 · Find a Schedule That Works for You

**Copy:**
> Choose a course that fits your goals and your week, and start building real baking skills without putting the rest of your life on hold. Tell us a little about yourself and our admissions team will share the next weekend batch dates and help you choose the right programme.

**CTA:** **Check Weekend Batch Availability** (form submit) · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 6 · Fees & Admissions

| Item | Value |
|---|---|
| URL | `/baking-course-fees` |
| Status | New · Phase 1 |
| SEO title | Baking Courses in Bangalore: Fees & Admissions \| Doodles |
| Meta description | Compare Doodles baking course fees, durations and learning options. Weekday and weekend programmes from ₹55,000. Explore admissions and upcoming batches. |
| H1 | Baking Courses in Bangalore: Fees and Admissions |
| Primary keyword | baking classes in bangalore with fees |
| Secondary keywords (use naturally) | baking course fees in bangalore, professional baking course fees, baking diploma course fees, bakery course fees, baking course admission in bangalore. Placement and pastry-chef fee terms: tracking only, use only with verified detail. |
| Breadcrumb | Home › Fees & Admissions |
| Schema | WebPage, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system |
| Publishing rule | Resolve the intermediate weekday duration before publishing. Do not publish payment, instalment or refund terms until the client approves them. |

---

### FE-01 · Hero

**Purpose:** Give fee-searchers the numbers immediately and invite a conversation.

**Layout:** Single column, centred. Breadcrumb, H1, intro, three fee chips, two buttons.

**Heading:** H1 · Baking Courses in Bangalore: Fees and Admissions

**Copy:**
> Find the right programme for your goals, experience, schedule and budget. Every Doodles course fee is listed on this page, with weekday and weekend options side by side. Compare them, then speak with our admissions team before you decide.
>
> **Beginner ₹55,000** · **Intermediate ₹1,15,000** · **Professional Diploma ₹1,80,000**

**CTA:** Primary: **Enquire About Admissions** → `#enquiry` · Secondary: **WhatsApp Us** → `https://wa.me/918762553092`

**Image:** None (keep the hero light so the fee tables sit high on the page)

**Internal links:** Breadcrumb: Home → `/`

---

### FE-02 · Weekday fees

**Purpose:** The core fee table for weekday learners.

**Layout:** Clean table. Course names link to course pages. Diploma row highlighted.

**Heading:** H2 · Weekday Baking Course Fees

**Copy:**
> Weekday courses are the fastest route through each level. They suit people who can set aside a block of time.
>
> | Course | Duration | Fee |
> |---|---|---|
> | [Beginner Baking Course](/courses/beginner-baking) | 1 month | ₹55,000 |
> | [Intermediate Baking Course](/courses/intermediate-baking) | [VERIFY: 2 or 2.5 months] | ₹1,15,000 |
> | [Professional Baking Diploma](/courses/professional-baking-diploma) | 3 months | ₹1,80,000 |
>
> Weekday batches generally start every month.

**CTA:** **Get Weekday Batch Dates** → `#enquiry`

**Image:** None

**Internal links:** Beginner Baking Course → `/courses/beginner-baking` · Intermediate Baking Course → `/courses/intermediate-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### FE-03 · Weekend fees

**Purpose:** Same fees, longer format. Link to the weekend page.

**Layout:** Second table, matching style.

**Heading:** H2 · Weekend Baking Course Fees

**Copy:**
> Our [weekend options](/weekend-baking-classes) teach the same skills at the same fee, spread over a longer period for people who work or study during the week.
>
> | Course | Duration | Fee |
> |---|---|---|
> | Foundation (Beginner) | 2 months | ₹55,000 |
> | Intermediate | 4 months | ₹1,15,000 |
> | Professional Diploma | 6 months | ₹1,80,000 |
>
> Weekend batches generally start about every two months.

**CTA:** **Get Weekend Batch Dates** → `#enquiry`

**Image:** None

**Internal links:** weekend options → `/weekend-baking-classes`

---

### FE-03A · All fees at a glance

**Purpose:** One combined view for people who want to compare everything in one place.

**Layout:** Three columns, one per course: weekday duration, weekend duration, fee, "best for".

**Heading:** H2 · All Doodles Course Fees at a Glance

**Copy:**
> **H3 · Beginner** · ₹55,000
>
> 1 month on weekdays or 2 months on weekends. Best for people starting from scratch or self-taught bakers who want a proper foundation.
>
> **H3 · Intermediate** · ₹1,15,000
>
> [VERIFY] on weekdays or 4 months on weekends. Best for bakers who know the basics and want more advanced technique and better finishing.
>
> **H3 · Professional Diploma** · ₹1,80,000
>
> 3 months on weekdays or 6 months on weekends. Best for people planning a baking career or their own bakery business.
>
> The fee for each course stays the same whichever format you choose, so you can decide on schedule alone. Courses are taught in small batches at our institute in HBR Layout, Bengaluru.

**CTA:** **Download Course Brochures** → syllabus PDFs [VERIFY files]

**Image:** None

**Internal links:** None

---

### FE-04 · What the fee includes

**Purpose:** Justify the investment and answer "what am I paying for?"

**Layout:** Six icon tiles in a 3 × 2 grid.

**Heading:** H2 · What Does the Course Fee Include?

**Copy:**
> Your course fee covers more than class time. Every Doodles programme includes:
>
> **H3 · Hands-on training** · You practise every technique yourself, in every session.
>
> **H3 · Small batch learning** · Personal attention and feedback from your instructor.
>
> **H3 · Full baking kit** · The kit you need for the course is included.
>
> **H3 · Course certificate** · A completion certificate issued by Doodles Baking Institute.
>
> **H3 · Continued learning** · Support and guidance as you keep practising after the course.
>
> **H3 · Business guidance** · Advice on pricing, selling and setting up, for students with business plans.
>
> Ask our team for the complete list of inclusions for your chosen programme. [VERIFY exact kit contents and whether ingredients are included]

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### FE-05 · How to choose your course

**Purpose:** Help visitors match their level to a course and click through to the detail page.

**Layout:** Three cards: level, who it suits, link.

**Heading:** H2 · How to Choose Your Course

**Copy:**
> The right course depends on where you are now and where you want to go.
>
> **H3 · Beginner: build your fundamentals**
>
> For people starting out or self-taught bakers who want to learn properly. You learn core techniques, ingredients and methods. [Explore the Beginner Baking Course](/courses/beginner-baking).
>
> **H3 · Intermediate: improve your technique and confidence**
>
> For people who know the basics and want to bake more advanced products with better finishing. [Explore the Intermediate Baking Course](/courses/intermediate-baking).
>
> **H3 · Professional Diploma: prepare for a career or business**
>
> For people who want baking to be their work. Comprehensive, hands-on training plus the business basics. [Explore the Professional Baking Diploma](/courses/professional-baking-diploma).

**CTA:** **Help Me Choose** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** Explore the Beginner Baking Course → `/courses/beginner-baking` · Explore the Intermediate Baking Course → `/courses/intermediate-baking` · Explore the Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### FE-05A · Is it worth the investment

**Purpose:** Address the real hesitation behind fee searches: "is this worth it for me?" Honest, no income claims.

**Layout:** Text left, three short "worth it if" points right.

**Heading:** H2 · Is a Baking Course Worth the Investment?

**Copy:**
> It depends on what you want from it. A course fee buys structured practice, expert feedback and a faster route to skill than learning alone from videos. Whether that is worth it comes down to your goal.
>
> **H3 · Worth it if you want to bake for a living**
>
> If you plan to work in baking or start a business, solid technique and consistency are the foundation everything else stands on.
>
> **H3 · Worth it if you are stuck at home-baker level**
>
> If your bakes are inconsistent and you don't know why, a few weeks of guided, hands-on practice can fix problems you have struggled with for years.
>
> **H3 · Worth it if you value doing it properly**
>
> Some people simply want to learn a craft well. A structured course gives you that in a way scattered online recipes cannot.
>
> If you are only curious about baking, start small. Our team will tell you honestly whether a full course makes sense for you right now.

**CTA:** None

**Image:** None

**Internal links:** None

---

### FE-06 · Comparing value

**Purpose:** Helpful, honest guidance for people comparing fees across institutes. Supports fee keywords without claims about competitors.

**Layout:** Text column with a short checklist.

**Heading:** H2 · How to Compare Baking Course Fees in Bangalore

**Copy:**
> When you compare baking course fees across institutes, the number on its own does not tell you much. Two courses with the same fee can offer very different value. Look at what each fee actually buys.
>
> **H3 · Hours of hands-on practice**
>
> Ask how much of each session you spend baking yourself, not watching a demonstration.
>
> **H3 · Batch size**
>
> A smaller batch means more of your instructor's time is spent on your work.
>
> **H3 · What is included**
>
> Check whether the kit, ingredients and certificate are part of the fee, or charged separately.
>
> **H3 · The written curriculum**
>
> A clear curriculum shows exactly what you will learn for the money.
>
> **H3 · Support after the course**
>
> Career or business guidance after you finish adds real value to the fee.
>
> We are happy to answer every one of these questions about our own courses before you pay anything.

**CTA:** None

**Image:** None

**Internal links:** None

---

### FE-07 · Admission process

**Purpose:** Make enrolment feel simple and transparent.

**Layout:** Five numbered steps.

**Heading:** H2 · Admission Process

**Copy:**
> **H3 · 1. Explore the courses**
>
> Read the course pages and this fee guide to shortlist your options.
>
> **H3 · 2. Speak with admissions**
>
> Tell us about your experience and goals. We'll recommend the course that fits.
>
> **H3 · 3. Review the curriculum and fees**
>
> We'll share the detailed curriculum and confirm the fee for your chosen programme.
>
> **H3 · 4. Confirm your batch**
>
> Check the next available weekday or weekend batch and any enrolment requirements.
>
> **H3 · 5. Complete your admission**
>
> Finish enrolment as guided by our team, and get ready for your first class.

**CTA:** **Start Your Admission** → `#enquiry`

**Image:** None

**Internal links:** None

---

### FE-07A · Prepare for your admissions call

**Purpose:** Make the first conversation useful and quick for both sides.

**Layout:** Two columns: "Tell us" and "Ask us".

**Heading:** H2 · Getting Ready for Your Admissions Conversation

**Copy:**
> A short conversation with our team is the best way to pick the right course. It helps to think about a few things beforehand.
>
> **H3 · Things to tell us**
>
> How much baking you have done, what you bake now, and what you want to be able to do after the course. If you have photos of recent bakes, share them. Let us know whether weekdays or weekends suit you better, and roughly when you would like to start.
>
> **H3 · Things to ask us**
>
> What the curriculum covers, how big the batch is, what is included in the fee, when the next batch starts and what support you get after the course. Ask anything else that matters to you. There is no such thing as a silly question here.

**CTA:** **Book Your Admissions Call** → `#enquiry`

**Image:** None

**Internal links:** None

---

### FE-08 · Upcoming batch schedule

**Purpose:** Show how often batches start; insert real dates when confirmed.

**Layout:** Two columns, weekday and weekend, with a "Next batch" line each.

**Heading:** H2 · Upcoming Batch Schedule

**Copy:**
> **H3 · Weekday batches**
>
> Generally scheduled every month. Next batch: [DATE]
>
> **H3 · Weekend batches**
>
> Generally scheduled about every two months. Next batch: [DATE]
>
> Seats are limited because we keep batches small. Contact us to confirm dates and availability. If the next batch is full, we will tell you when the following one starts so you can plan ahead.

**CTA:** **Reserve a Callback** → `#enquiry`

**Image:** None

**Internal links:** None

---

### FE-09 · Career and placement support

**Purpose:** Answer placement queries honestly. Never promise placement.

**Layout:** Single highlight card.

**Heading:** H2 · Career Guidance and Placement Support

**Copy:**
> Many students ask whether a baking course comes with placement. At Doodles, we offer career guidance and business guidance to students. The placement arrangements, eligibility and conditions depend on your programme and batch, so our admissions team will explain exactly what applies to you before you enrol.
>
> We will never promise a job. We will help you build the skills employers and customers look for, and guide you on your next step. [VERIFY: no partner names or guarantee without documented terms]

**CTA:** **Ask About Career Support** → `#enquiry`

**Image:** None

**Internal links:** None

---

### FE-10 · Visit before you enrol

**Purpose:** Lower the risk of a big decision.

**Layout:** Photo right, text left.

**Heading:** H2 · See the Kitchen Before You Decide

**Copy:**
> A course is a significant investment, so we encourage you to visit first. See the training kitchen, meet the team and talk through the curriculum in person. Seeing where you will learn, the workstations you will use and the size of a batch tells you more than any brochure, and it gives you the chance to ask about fees, schedules and support face to face. We are at 3rd Floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru 560043, open Tuesday to Sunday from 9 AM to 6 PM.

**CTA:** **Book a Visit** → `https://wa.me/918762553092`

**Image:** Right, 4:3. Shot: a visitor being shown around the kitchen by a team member. File: `doodles-kitchen-visit-admissions.webp`. Alt text: "Prospective student touring the Doodles training kitchen in HBR Layout".

**Internal links:** None

---

### FE-11 · FAQ

**Purpose:** Fee and admission questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · How much does a baking course cost at Doodles?**
>
> Regular courses range from ₹55,000 for the beginner course to ₹1,80,000 for the professional diploma.
>
> **H3 · What is the baking diploma course fee?**
>
> ₹1,80,000, for either the three-month weekday or the six-month weekend format.
>
> **H3 · Is the weekend course cheaper than the weekday course?**
>
> No. Each course has the same fee in both formats. The weekend version takes longer.
>
> **H3 · Are instalments available?**
>
> Please contact our team for the payment arrangements currently available.
>
> **H3 · Are tools and ingredients included?**
>
> A full baking kit is included. Ask our team for the detailed inclusions for your programme.
>
> **H3 · Is placement support available?**
>
> We offer career guidance. Admissions will explain the support and placement arrangements that apply to your batch.
>
> **H3 · Can I visit before enrolling?**
>
> Yes. Contact us to arrange a visit and talk through the programmes.

**CTA:** None

**Image:** None

**Internal links:** None

---

### FE-12 · Final call to action (id `#enquiry`)

**Purpose:** Convert with a callback form and all contact options.

**Layout:** Full-width band, text left, form right.

**Heading:** H2 · Find the Right Course for Your Future

**Copy:**
> Speak with our admissions team to review your options, fees and upcoming dates. We'll help you choose the course that fits your goals, your schedule and your budget.
>
> Phone and WhatsApp: +91 87625 53092 · Email: doodlesbakinginstitute@gmail.com

**CTA:** **Enquire About Admission** (form submit) · **WhatsApp Us** → `https://wa.me/918762553092` · **Email Us** → `mailto:doodlesbakinginstitute@gmail.com`

**Image:** None

**Internal links:** None



---

## C-PAGE 7 · Cake Baking & Decorating Classes [CONDITIONAL PAGE]

| Item | Value |
|---|---|
| URL | `/courses/cake-baking` |
| Status | [CONDITIONAL PAGE] · Phase 2 · Build, keep `noindex`, publish only when a distinct cake offering is confirmed |
| SEO title | Cake Baking & Decorating Classes in Bangalore \| Doodles |
| Meta description | Explore cake baking and decorating training at Doodles Baking Institute, Bangalore. Learn practical techniques through personalised, hands-on sessions. |
| H1 | Cake Baking and Decorating Classes in Bangalore |
| Primary keyword | cake baking classes in bangalore |
| Secondary keywords (use naturally) | cake making classes, cake decorating classes, cake making course, cake decoration classes. Fondant, frosting, cake artistry: only where the curriculum confirms them. |
| Breadcrumb | Home › Courses › Cake Baking & Decorating |
| Schema | Course, BreadcrumbList, FAQPage (Course only when a real offering exists) |
| Layout | New page in the approved design system |
| Fallback | If no standalone cake offering is confirmed, do not publish. Move the cake keywords to verified cake modules on the beginner and intermediate pages. |

---

### CK-01 · Hero

**Purpose:** Capture cake-specific searches and route visitors to the right training.

**Layout:** Two columns. Left: breadcrumb, H1, intro, buttons. Right: hero photo of a finished cake being decorated.

**Heading:** H1 · Cake Baking and Decorating Classes in Bangalore

**Copy:**
> Discover the techniques behind beautifully baked and thoughtfully decorated cakes at Doodles Baking Institute. Whether you are exploring cake making as a passion or building skills for a future cake business, our practical, hands-on approach helps you bake with confidence and decorate with control.

**CTA:** Primary: **Enquire About Cake Training** → `#enquiry` · Secondary: **WhatsApp Us** → `https://wa.me/918762553092`

**Image:** Right, 4:5. Shot: student smoothing frosting on a tall layer cake on a turntable. File: `doodles-cake-decorating-class-bangalore.webp`. Alt text: "Student smoothing frosting on a layer cake during a cake decorating class at Doodles".

**Internal links:** Breadcrumb: Home → `/`

---

### CK-02 · The art behind every cake

**Purpose:** Show that good cakes come from good fundamentals, not only decoration.

**Layout:** Text column with one large pull line.

**Heading:** H2 · Learn the Art Behind Every Cake

**Copy:**
> A beautiful cake starts long before the decoration. It starts with a sponge that bakes evenly, layers that stack straight and a frosting that holds its shape. When those basics are right, decoration becomes easier and the cake tastes as good as it looks.
>
> At Doodles, we teach cake making the way professionals approach it: understand the baking process, build consistent techniques and pay attention to every detail. Then you add the creative layer on top.
>
> **Great decoration on a weak cake is still a weak cake. We start with the cake.**

**CTA:** None

**Image:** None

**Internal links:** None

---

### CK-03 · Explore cake making and decoration

**Purpose:** Let visitors say what they want to learn. Lists areas of interest, not promised modules.

**Layout:** Five selectable interest chips with short descriptions; selections pre-fill the enquiry form.

**Heading:** H2 · Explore Cake Making and Decoration

**Copy:**
> Tell us which skills you want to develop, and our team will point you to the programme that covers them. [VERIFY which areas are taught, and in which course]
>
> **H3 · Cake baking fundamentals** · Even sponges, the right texture and reliable results every time.
>
> **H3 · Preparation and assembly** · Levelling, filling, stacking and getting clean, straight layers.
>
> **H3 · Frosting and finishing** · Smooth coats, sharp edges and neat piping.
>
> **H3 · Fondant decoration** · Covering a cake and making simple fondant details.
>
> **H3 · Creative presentation** · Colour, design and making a cake look finished and professional.

**CTA:** **Tell Us What You Want to Learn** → `#enquiry`

**Image:** One small photo per chip. File pattern: `doodles-cake-[skill].webp` (e.g. `doodles-cake-frosting-finishing.webp`). Alt text describes the actual photo, e.g. "Close-up of piped buttercream border on a finished cake".

**Internal links:** None

---

### CK-04 · Why cakes go wrong

**Purpose:** Expert, helpful content that earns trust and attracts self-taught bakers.

**Layout:** Four problem cards: problem as H3, short fix underneath.

**Heading:** H2 · Common Cake Problems, and How Training Fixes Them

**Copy:**
> Most home bakers hit the same few problems. Each one has a cause you can learn to control.
>
> **H3 · The cake sinks in the middle**
>
> Usually a sign of oven temperature, mixing or measuring issues. Learning to measure precisely and read your oven solves most of it.
>
> **H3 · The layers come out uneven**
>
> Uneven batter, uneven tins or an oven with hot spots. Proper levelling and assembly technique gives you straight, stable layers.
>
> **H3 · The frosting will not go smooth**
>
> Often a temperature or consistency problem, plus technique. Practice with the right tools under guidance makes a big difference.
>
> **H3 · The design looks home-made**
>
> Clean edges, balanced colour and simple, confident detail separate a professional finish from a home one. That comes from practice and feedback.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CK-04A · How a cake comes together

**Purpose:** Show the full process so visitors understand what real cake training covers. Educational, keyword-rich without stuffing.

**Layout:** Six numbered steps in a horizontal timeline (vertical on mobile), each with a small photo.

**Heading:** H2 · From Batter to Finished Cake: The Six Stages

**Copy:**
> Every professional-looking cake goes through the same stages. Good training helps you get each one right, because a mistake early on shows up at the end.
>
> **H3 · 1. Mixing the batter**
>
> Accurate weighing and the right mixing method give you the texture you want, from light sponge to rich, dense cake.
>
> **H3 · 2. Baking**
>
> Tin preparation, oven temperature and timing decide whether the cake rises evenly and stays moist.
>
> **H3 · 3. Cooling and levelling**
>
> A properly cooled cake is easier to handle. Levelling gives you flat layers that stack straight.
>
> **H3 · 4. Filling and stacking**
>
> Even layers of filling and careful stacking keep the cake stable and neat when you cut it.
>
> **H3 · 5. Crumb coat and final coat**
>
> A thin first coat traps crumbs. The final coat gives you the smooth surface every decoration sits on.
>
> **H3 · 6. Decoration and presentation**
>
> Piping, fondant, colour and finishing details turn a well-made cake into one that people remember.

**CTA:** None

**Image:** Small photo per step. File pattern: `doodles-cake-stage-[1-6].webp`. Alt text describes each stage, e.g. "Student levelling a cooled sponge with a cake leveller".

**Internal links:** None

---

### CK-05 · Learn through practice

**Purpose:** Explain the teaching approach.

**Layout:** Photo left, three points right.

**Heading:** H2 · Develop Your Skills Through Practice

**Copy:**
> Our hands-on approach means you take part in every step, ask questions as you go and understand how each technique shapes the finished cake.
>
> **H3 · You do the work**
>
> Every student bakes, assembles and decorates with their own hands.
>
> **H3 · Small batches**
>
> Small batches mean your instructor can watch your technique and correct it while you work.
>
> **H3 · Feedback that sticks**
>
> You learn why something worked or didn't, so you can repeat it at home.

**CTA:** None

**Image:** Left, 4:5. Shot: instructor demonstrating a piping technique to two students at a workstation. File: `doodles-cake-piping-practice.webp`. Alt text: "Instructor showing students a piping technique in the Doodles kitchen".

**Internal links:** None

---

### CK-06 · Who cake training suits

**Purpose:** Help different visitors self-identify.

**Layout:** Four cards.

**Heading:** H2 · Who Is Cake Training For?

**Copy:**
> **H3 · Complete beginners** · You want to bake and decorate your first proper cakes.
>
> **H3 · Home bakers** · You already bake cakes and want them to look and taste more professional.
>
> **H3 · Celebration bakers** · You love making cakes for birthdays and family occasions and want better results.
>
> **H3 · Future cake sellers** · You want to take custom cake orders and need consistent, sellable quality.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### CK-07 · Turn your interest into a business

**Purpose:** Speak to future custom-cake sellers and link onward.

**Layout:** Text left, photo of a boxed custom cake right.

**Heading:** H2 · Turn Your Cake Skills into a Business

**Copy:**
> Custom cakes are one of the most popular ways bakers start selling from home. To do it well, you need cakes that are consistent every time, a clear idea of what each cake costs you to make and the confidence to say yes to an order.
>
> Before you take your first paid order, think through a few practical questions. What will you make, and in what sizes? What does each cake cost you in ingredients, packaging and time? How far ahead do customers need to order? How will you deliver a cake safely across Bengaluru traffic? Answering these early saves you from underpricing and last-minute stress.
>
> Food safety matters too. If you plan to sell regularly, learn the basics of hygiene, storage and labelling, and understand the FSSAI requirements that apply to food businesses in India.
>
> If you are serious about making cakes professionally, explore our [Professional Baking Diploma](/courses/professional-baking-diploma), which combines advanced training with business guidance, or read about our [bakery business guidance](/home-baking-business).

**CTA:** **Explore the Professional Diploma** → `/courses/professional-baking-diploma`

**Image:** Right, 1:1. Shot: a finished celebration cake in a branded box. File: `doodles-custom-cake-boxed.webp`. Alt text: "Finished custom celebration cake packed in a box, made by a Doodles student".

**Internal links:** Professional Baking Diploma → `/courses/professional-baking-diploma` · bakery business guidance → `/home-baking-business` [CONDITIONAL: remove until published]

---

### CK-08 · Find the right course

**Purpose:** Route visitors to the full courses (required links).

**Layout:** Three cards with level, short description and link.

**Heading:** H2 · Find the Right Course for Your Cake Goals

**Copy:**
> Depending on your experience, cake skills can be built through our structured programmes:
>
> **H3 · New to baking?**
>
> Start with our [beginner course](/courses/beginner-baking) to learn the fundamentals that every good cake depends on.
>
> **H3 · Already baking cakes?**
>
> Our [intermediate course](/courses/intermediate-baking) helps you build more advanced technique, finishing and presentation.
>
> **H3 · Planning a cake business?**
>
> The [Professional Baking Diploma](/courses/professional-baking-diploma) offers comprehensive training with business guidance.

**CTA:** **Compare Our Courses** → `/baking-course-fees`

**Image:** None

**Internal links:** beginner course → `/courses/beginner-baking` · intermediate course → `/courses/intermediate-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma` · Compare Our Courses → `/baking-course-fees`

---

### CK-09 · Eggless and special-diet cakes

**Purpose:** Address a common Bengaluru need. Only list what Doodles teaches.

**Layout:** Single text block with four small tags.

**Heading:** H2 · Eggless and Special-Diet Cakes

**Copy:**
> Many customers in Bengaluru ask for eggless cakes, and more people now look for vegan, gluten-free or sugar-free options. Training at Doodles covers eggless, vegan, gluten-free and sugar-free baking. Ask our team which of these are included in the course you choose, and how they apply to cakes.
>
> Baking without eggs, dairy, gluten or refined sugar changes how a cake rises, holds together and tastes. Each one needs its own adjustments to ingredients and method. Learning them properly means you can say yes to more customers and more occasions, from family birthdays to corporate orders.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CK-09A · Learning on your schedule

**Purpose:** Point working learners to the weekend format.

**Layout:** Slim highlight band.

**Heading:** H2 · Learn Cake Making on Weekdays or Weekends

**Copy:**
> Every Doodles course is available in a weekday or a weekend format at the same fee. If you work or study during the week, our [weekend baking classes](/weekend-baking-classes) let you build your cake skills on Saturdays and Sundays and practise at home in between. Speak with our team about the next weekday and weekend batches.

**CTA:** **See Weekend Options** → `/weekend-baking-classes`

**Image:** None

**Internal links:** weekend baking classes → `/weekend-baking-classes`

---

### CK-09B · Before you sign up

**Purpose:** Helpful buyer guidance for people comparing cake classes.

**Layout:** Four short rows.

**Heading:** H2 · What to Look for in Cake Making Classes

**Copy:**
> If you are comparing cake making classes in Bangalore, these questions help you choose well, wherever you decide to learn.
>
> **H3 · Will I bake and decorate myself?**
>
> Watching a demonstration is useful, but skill comes from doing it yourself. Ask how much of the class is hands-on.
>
> **H3 · Does the course cover the cake, not only the decoration?**
>
> Decorating classes that skip the baking leave a gap. Check that baking, assembly and finishing are all included.
>
> **H3 · How big is the batch?**
>
> Decorating is detailed work. A smaller batch means your instructor can see and correct your technique.
>
> **H3 · What will I take away?**
>
> Ask what you will be able to make on your own after the course, and what support you get if you get stuck.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CK-10 · Gallery

**Purpose:** Visual proof. Only real student work.

**Layout:** Masonry grid of 6 to 9 photos with short captions.

**Heading:** H2 · Cakes Made by Our Students

**Copy:**
> A selection of cakes baked and decorated by students at Doodles Baking Institute. Every cake here was made by a student, in our kitchen, during their course. [Real student work only · VERIFY consent]

**CTA:** **See More on Instagram** → Doodles Instagram profile [VERIFY link]

**Image:** File pattern: `doodles-student-cake-[number].webp`. Alt text describes each cake, e.g. "Two-tier white fondant cake with sugar flowers made by a Doodles student".

**Internal links:** None

---

### CK-11 · FAQ

**Purpose:** Answer cake-specific questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Can beginners learn cake baking?**
>
> Yes. Our beginner programme is designed for people starting out. Ask our team about the cake-related parts of the course.
>
> **H3 · Do you teach fondant and cake decorating?**
>
> Speak with our team to confirm which decorating modules are in the current curriculum.
>
> **H3 · What are the fees for cake training?**
>
> Fees depend on the programme you choose. See our [course fees](/baking-course-fees) or ask our team.
>
> **H3 · Can I learn eggless cakes?**
>
> Training at Doodles covers eggless baking. Ask which cakes are included in your course.
>
> **H3 · Will I be able to sell cakes after training?**
>
> That is a common goal. The right course and plenty of practice give you the consistency selling requires. Business guidance is available too.
>
> **H3 · Are there short cake workshops?**
>
> Short workshops are planned. Contact us to register your interest.

**CTA:** None

**Image:** None

**Internal links:** course fees → `/baking-course-fees`

---

### CK-12 · Final call to action (id `#enquiry`)

**Purpose:** Convert with a short form and WhatsApp.

**Layout:** Full-width band, text left, callback form right (interest preset to Cake).

**Heading:** H2 · Begin Your Cake Baking Journey

**Copy:**
> Tell us what you would like to learn and where you are starting from. Our team will help you find the training that fits, share the curriculum and let you know when the next batch starts. You are welcome to visit our kitchen in HBR Layout first, see student work up close and ask every question before you decide.

**CTA:** **Enquire on WhatsApp** → `https://wa.me/918762553092` · **Request a Callback** (form submit)

**Image:** None

**Internal links:** None



---

## C-PAGE 8 · Baking Workshops [CONDITIONAL PAGE · HOLD INDEXING]

| Item | Value |
|---|---|
| URL | `/baking-workshops` |
| Status | [CONDITIONAL PAGE] · Phase 2 · Workshops are planned, not active. Build as a "register interest" page, keep `noindex` until real topics, dates, fees and booking are confirmed. |
| SEO title | Upcoming Baking Workshops in Bangalore \| Doodles |
| Meta description | Register your interest in upcoming baking workshops at Doodles Bangalore. Short, hands-on sessions on cakes, chocolate and specialised baking. |
| H1 | Upcoming Baking Workshops in Bangalore |
| Primary keyword | baking workshops in bangalore |
| Secondary keywords (use naturally) | baking workshop in bangalore, cake workshop bangalore, weekend baking workshops, baking masterclass (only once a real masterclass is scheduled) |
| Breadcrumb | Home › Baking Workshops |
| Schema | WebPage, BreadcrumbList, FAQPage. Add Event schema per workshop only when a real date, price and booking link exist. |
| Layout | New page in the approved design system |
| Fallback | Until published, the workshop keywords are tracked against the Weekend page. |

---

### WS-01 · Hero

**Purpose:** Capture workshop demand honestly and collect interest before workshops launch.

**Layout:** Two columns. Left: breadcrumb, H1, intro, "Coming soon" tag, button. Right: photo.

**Heading:** H1 · Upcoming Baking Workshops in Bangalore

**Copy:**
> Want to learn one specific skill without signing up for a full course? We are planning short, focused baking workshops at Doodles Baking Institute in HBR Layout, Bengaluru. Each will cover one topic through hands-on, guided practice. Register your interest and be the first to hear when dates are announced.
>
> **Coming soon** · **1 to 2 days** · **Hands-on**

**CTA:** Primary: **Register Your Interest** → `#register` · Secondary: **WhatsApp Us** → `https://wa.me/918762553092`

**Image:** Right, 4:5. Shot: small group around one workstation, focused on a single technique. File: `doodles-baking-workshop-bangalore.webp`. Alt text: "Small group learning a baking technique at Doodles Baking Institute".

**Internal links:** Breadcrumb: Home → `/`

---

### WS-02 · Focused learning

**Purpose:** Explain what a workshop is and how it differs from a course.

**Layout:** Text column with a small two-row comparison below.

**Heading:** H2 · Focused, Hands-on Learning in a Day or Two

**Copy:**
> A workshop is a short, practical session built around one topic. Instead of covering the full range of baking, you spend one or two days going deep on a single skill, with an instructor guiding you through it step by step.
>
> Workshops are a good way to try baking with us, add one technique to your skills, or learn something specific for an upcoming occasion.
>
> **H3 · Workshop** · One topic, one or two days, ideal for a specific skill.
>
> **H3 · Full course** · Structured training over one to six months, ideal for building complete skills or a career.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-02A · Why a short workshop works

**Purpose:** Explain the value of a short format to people unsure if a day is enough.

**Layout:** Four benefit tiles with icons.

**Heading:** H2 · Why Learn in a Short Workshop?

**Copy:**
> A well-run workshop can teach you more in a day than weeks of trying alone with online videos. Here is why the format works.
>
> **H3 · One clear goal**
>
> Each workshop focuses on a single topic, so every minute goes towards one skill you can use straight away.
>
> **H3 · Someone watching your hands**
>
> Videos cannot tell you what you are doing wrong. An instructor in the room can, and fixes it while you work.
>
> **H3 · Real equipment, real kitchen**
>
> You practise with professional tools in a proper training kitchen, then learn how to adapt the technique at home.
>
> **H3 · A low-commitment start**
>
> A workshop is an easy way to find out whether you enjoy baking enough to go further, before you commit to a full course.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### WS-03 · Tell us what you want to learn

**Purpose:** Collect topic demand. Selections feed the registration form.

**Layout:** Four large topic cards; clicking one pre-selects it in the form.

**Heading:** H2 · Tell Us What You Want to Learn

**Copy:**
> We are deciding which workshops to run first, and your interest helps us choose. Pick the topics you would sign up for.
>
> **H3 · Cake making**
>
> Bake an even, moist sponge and assemble a neat layer cake.
>
> **H3 · Cake decoration**
>
> Frosting, piping and finishing techniques for a professional look.
>
> **H3 · Chocolate making**
>
> Working with chocolate to make simple, beautiful chocolate treats.
>
> **H3 · Specialised baking**
>
> Topics such as eggless or other special-diet baking.
>
> Topics, curriculum and availability will be announced once confirmed.

**CTA:** **Vote for a Topic** → `#register`

**Image:** One photo per card. Files and alt text:
- `doodles-workshop-cake-making.webp` · "Layer cake being assembled at Doodles"
- `doodles-workshop-cake-decoration.webp` · "Piped buttercream decoration on a cake"
- `doodles-workshop-chocolate.webp` · "Chocolates made in the Doodles kitchen"
- `doodles-workshop-specialised-baking.webp` · "Eggless bakes prepared at Doodles"

**Internal links:** None

---

### WS-03A · Why these topics

**Purpose:** Educational content on why each topic benefits from hands-on teaching. Builds expertise and supports workshop keywords naturally.

**Layout:** Four rows, topic on the left, explanation on the right.

**Heading:** H2 · Why These Skills Are Best Learnt Hands-on

**Copy:**
> Some baking skills are easy to pick up from a recipe. Others depend on feel, timing and small details that are much easier to learn with someone beside you.
>
> **H3 · Cake making**
>
> The difference between a dense cake and a light one often comes down to how you mix and how you read your oven. Seeing and feeling the right batter consistency teaches you more than any written instruction.
>
> **H3 · Cake decoration**
>
> Smooth frosting and sharp edges are about pressure, angle and temperature. These are physical skills that improve fastest with live correction.
>
> **H3 · Chocolate**
>
> Chocolate is sensitive to temperature, and small mistakes show up as dull, streaky or soft results. Watching it done and trying it under guidance takes away a lot of the guesswork.
>
> **H3 · Specialised baking**
>
> Eggless and other special-diet bakes need different ingredients and methods to rise and hold together. Learning why each swap works helps you adapt your own recipes later.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-04 · Planned format

**Purpose:** Set expectations clearly without committing to unconfirmed details.

**Layout:** Three fact tiles.

**Heading:** H2 · Planned Workshop Format

**Copy:**
> **H3 · Duration** · One or two days per workshop.
>
> **H3 · Expected fee** · Between ₹5,000 and ₹20,000, depending on the topic. [VERIFY]
>
> **H3 · Format** · Hands-on, in small groups, at our HBR Layout kitchen.
>
> Final fees, dates and topics will be shared for each confirmed workshop.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-05 · Who workshops suit

**Purpose:** Help visitors see if a workshop is right for them.

**Layout:** Five cards.

**Heading:** H2 · Who Are Workshops For?

**Copy:**
> **H3 · Curious beginners** · Try baking in a real kitchen before committing to a full course.
>
> **H3 · Home bakers** · Add one specific skill to what you already know.
>
> **H3 · Busy professionals** · Learn something new in a day, without a long commitment.
>
> **H3 · Friends and family** · Learn together and leave with something you made.
>
> **H3 · Past students** · Come back and sharpen a particular technique.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### WS-06 · What to expect on the day

**Purpose:** Make the experience feel real and safe to sign up for.

**Layout:** Four steps in a row.

**Heading:** H2 · What a Workshop Day Will Look Like

**Copy:**
> Every workshop will follow the same simple structure, so you know what to expect. [VERIFY final structure with the client]
>
> **H3 · 1. Welcome and walkthrough**
>
> Your instructor introduces the topic, the tools and what you will make.
>
> **H3 · 2. Demonstration**
>
> A short, clear demonstration of each technique before you try it.
>
> **H3 · 3. Hands-on practice**
>
> You make it yourself, with guidance and feedback as you go.
>
> **H3 · 4. Review and take-home tips**
>
> Go over what worked and how to repeat it in your own kitchen.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-06A · Getting ready for a workshop

**Purpose:** Practical preparation tips. Reduces no-shows and first-timer nerves.

**Layout:** Simple checklist with five ticks.

**Heading:** H2 · How to Prepare for Your First Workshop

**Copy:**
> If you have never baked in a training kitchen before, a little preparation helps you enjoy the day and learn more.
>
> **H3 · Wear comfortable, closed shoes**
>
> You will be on your feet for most of the session.
>
> **H3 · Tie back long hair and keep jewellery minimal**
>
> It keeps you safe and keeps the food clean.
>
> **H3 · Arrive a few minutes early**
>
> Use the time to settle in, wash your hands and meet your instructor.
>
> **H3 · Bring your questions**
>
> Think about what goes wrong when you bake at home. A workshop is the perfect place to ask.
>
> **H3 · Check what is provided**
>
> We will confirm what equipment, aprons and ingredients are provided with each workshop booking. [VERIFY]

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-07 · Workshop or full course

**Purpose:** Help visitors pick the right option and send serious learners to full courses (required links).

**Layout:** Two columns: "Choose a workshop if" and "Choose a full course if".

**Heading:** H2 · Workshop or Full Course: Which Is Right for You?

**Copy:**
> **H3 · Choose a workshop if...**
>
> You want to learn one specific technique, try baking for the first time, or make something for a particular occasion. You have a day or two, not a few months.
>
> **H3 · Choose a full course if...**
>
> You want complete, structured skills, consistent results across many products, or a path to baking as a career or business. A full course gives you time to practise, make mistakes and improve with feedback.
>
> Many people start with one and move to the other. A workshop can show you how much you enjoy baking. A course then gives you the depth to do it well. If you cannot attend on weekdays, our [weekend baking classes](/weekend-baking-classes) offer full courses on Saturdays and Sundays, so a busy week does not have to rule out structured training.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-08 · Looking for comprehensive training

**Purpose:** Route visitors who need more than a workshop to the course pages.

**Layout:** Three course cards with links.

**Heading:** H2 · Looking for Complete Baking Training?

**Copy:**
> If you want to build a foundation or pursue professional baking, our structured programmes are available now, on weekdays and weekends.
>
> **H3 · [Beginner Baking Course](/courses/beginner-baking)** · Learn the fundamentals from scratch. From ₹55,000.
>
> **H3 · [Intermediate Baking Course](/courses/intermediate-baking)** · Build on the basics with more advanced techniques. ₹1,15,000.
>
> **H3 · [Professional Baking Diploma](/courses/professional-baking-diploma)** · Comprehensive training for a career or business. ₹1,80,000.

**CTA:** **Explore Full-Length Courses** → `/baking-course-fees`

**Image:** None

**Internal links:** Beginner Baking Course → `/courses/beginner-baking` · Intermediate Baking Course → `/courses/intermediate-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma` · Explore Full-Length Courses → `/baking-course-fees`

---

### WS-09 · Private and group workshops

**Purpose:** Capture group and corporate demand without promising a service. Only show if the client confirms group bookings.

**Layout:** Slim band. [CONDITIONAL: hide unless confirmed]

**Heading:** H2 · Planning a Group Session?

**Copy:**
> Interested in a baking session for a group of friends, a team or a special occasion? Tell us about your group and what you would like to make. We will let you know what is possible once our workshop programme is confirmed. [VERIFY]

**CTA:** **Ask About Group Sessions** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None

---

### WS-09A · Where workshops will be held

**Purpose:** Local relevance and trust. Real address only.

**Layout:** Text left, map or kitchen photo right.

**Heading:** H2 · Workshops at Our HBR Layout Kitchen

**Copy:**
> Workshops will take place at our training kitchen on the 3rd floor, HBR Layout 2nd Block, Stage 1, HBR Layout, Bengaluru 560043. It is the same kitchen our full-course students train in, set up with individual workstations and professional equipment.
>
> We are open Tuesday to Sunday, 9 AM to 6 PM. If you would like to see the space before signing up, send us a message and we will arrange a time for you to visit.

**CTA:** **Get Directions** → Google Maps link [VERIFY]

**Image:** Right, 16:9. Shot: the training kitchen with workstations set up. File: `doodles-training-kitchen-hbr-layout.webp` (reuse). Alt text: "Training kitchen at Doodles Baking Institute, HBR Layout".

**Internal links:** None

---

### WS-10 · FAQ

**Purpose:** Answer early questions honestly. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Are baking workshops running now?**
>
> Not yet. Workshops are being planned. Register your interest and we will contact you when dates are confirmed.
>
> **H3 · How long will a workshop be?**
>
> One or two days, depending on the topic.
>
> **H3 · How much will workshops cost?**
>
> We expect fees between ₹5,000 and ₹20,000 depending on the topic. Final fees will be confirmed for each workshop.
>
> **H3 · Do I need baking experience?**
>
> That depends on the topic. Each workshop listing will say who it is for.
>
> **H3 · Will I get a certificate?**
>
> Details will be shared with each confirmed workshop.
>
> **H3 · Will workshops run on weekends?**
>
> We are planning dates now. Tell us your preferred days when you register, and we will take them into account.
>
> **H3 · How many people will be in a workshop?**
>
> Workshops will run in small groups so everyone gets hands-on time and guidance. The group size will be confirmed for each workshop.
>
> **H3 · Can I join a full course instead?**
>
> Yes. Our beginner, intermediate and diploma programmes run on weekdays and weekends. See our course pages for details.

**CTA:** None

**Image:** None

**Internal links:** None

---

### WS-11 · Register your interest (id `#register`)

**Purpose:** Collect leads: name, phone, topic(s), preferred days.

**Layout:** Full-width band, text left, form right. Fields: name, phone, email, topic (multi-select), weekday/weekend preference.

**Heading:** H2 · Register Your Interest

**Copy:**
> Share your preferred topic and the days that suit you. We will send you details as soon as a workshop you are interested in is confirmed. No payment is needed to register interest, and you can choose more than one topic. Registering does not commit you to anything. It simply means we will contact you as soon as dates for your chosen topic are confirmed.

**CTA:** **Notify Me About Upcoming Workshops** (form submit) · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 9 · Home Baking & Bakery Business Guidance [CONDITIONAL PAGE]

| Item | Value |
|---|---|
| URL | `/home-baking-business` |
| Status | [CONDITIONAL PAGE] · Phase 2 · Publish only if the client confirms enough detail about its business mentoring. Otherwise fold the key sections into the diploma page. |
| SEO title | Home Baking & Bakery Business Guidance \| Doodles |
| Meta description | Build your baking skills and explore starting your own bakery business with practical training and business guidance at Doodles Bangalore. |
| H1 | Turn Your Baking Passion into a Business |
| Primary keyword | home baking business course bangalore (use as a theme; never claim a standalone business course) |
| Secondary keywords (use naturally) | bakery business training, baking entrepreneurship, baking classes for home bakers, bakery startup, baking course for entrepreneurs |
| Breadcrumb | Home › Baking Business Guidance |
| Schema | WebPage, BreadcrumbList, FAQPage |
| Layout | New page in the approved design system |
| Claim rule | Describe guidance offered alongside courses. Never call it a separate course, certification or guaranteed income. |

---

### BZ-01 · Hero

**Purpose:** Speak directly to people who want to sell what they bake.

**Layout:** Two columns. Left: breadcrumb, H1, intro, buttons. Right: photo of a home baker packing an order.

**Heading:** H1 · Turn Your Baking Passion into a Business

**Copy:**
> Starting a baking business takes more than a love for baking. It takes practical skills, consistency, planning and an understanding of what it means to work for yourself. At Doodles Baking Institute in Bengaluru, we combine hands-on baking training with business guidance for aspiring home bakers and bakery owners.

**CTA:** Primary: **Discuss Your Business Goals** → `#enquiry` · Secondary: **WhatsApp Us** → `https://wa.me/918762553092`

**Image:** Right, 4:5. Shot: a baker packing a labelled box of bakes for a customer order. File: `doodles-home-baking-business-bangalore.webp`. Alt text: "Home baker packing a customer order of fresh bakes".

**Internal links:** Breadcrumb: Home → `/`

---

### BZ-02 · From home baker to entrepreneur

**Purpose:** Name the journey and set honest expectations.

**Layout:** Text column with a three-step visual path: Skills → Plan → First orders.

**Heading:** H2 · From Home Baker to Baking Entrepreneur

**Copy:**
> Maybe you want to take your first paid orders. Maybe you want to build a home bakery, or one day open a café. Whatever the goal, the first step is the same: build skills strong enough that customers come back.
>
> Our training helps aspiring bakers strengthen their technique while thinking seriously about the business side. You leave with better bakes and a clearer picture of what it takes to sell them.
>
> People order home-baked cakes, cookies, breads and desserts for everything from birthdays to festive gifting. Standing out takes quality customers can rely on, prices that cover your costs and a product people remember.
>
> **Skills first. Then a plan. Then your first orders.**

**CTA:** None

**Image:** None

**Internal links:** None

---

### BZ-03 · Who this is for

**Purpose:** Let each type of future business owner see themselves.

**Layout:** Five cards.

**Heading:** H2 · Who Is This For?

**Copy:**
> **H3 · Home bakers ready to sell** · You bake well and want to start taking paid orders.
>
> **H3 · Homemakers exploring a business** · You want to build an income from home around your other responsibilities.
>
> **H3 · Future bakery or café owners** · You are planning your own space and want to prepare properly.
>
> **H3 · Existing home baking businesses** · You already sell and want better skills, consistency and range.
>
> **H3 · Aspiring professionals** · You want to work independently in baking rather than for someone else.

**CTA:** None

**Image:** Line icons.

**Internal links:** None

---

### BZ-04 · Build your skills first

**Purpose:** Route visitors to the right course, especially the diploma (required link).

**Layout:** Three course cards, diploma highlighted.

**Heading:** H2 · Build Your Skills First

**Copy:**
> Every successful baking business starts with reliable products. Our programmes offer different routes depending on your experience.
>
> **H3 · [Beginner Baking Course](/courses/beginner-baking)**
>
> If you are new to baking, start with the fundamentals before you think about selling.
>
> **H3 · [Intermediate Baking Course](/courses/intermediate-baking)**
>
> If you already bake, build more advanced techniques and the finishing customers notice.
>
> **H3 · [Professional Baking Diploma](/courses/professional-baking-diploma)**
>
> If your goal is a baking business, the diploma is our most comprehensive option. It combines professional training with costing, food safety basics and marketing your work.

**CTA:** **Explore the Professional Baking Diploma** → `/courses/professional-baking-diploma`

**Image:** None

**Internal links:** Beginner Baking Course → `/courses/beginner-baking` · Intermediate Baking Course → `/courses/intermediate-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### BZ-05 · Business guidance beyond the classroom

**Purpose:** Describe what guidance looks like without inventing a programme.

**Layout:** Text left, four topic tags right.

**Heading:** H2 · Business Guidance Beyond the Classroom

**Copy:**
> We believe students should be able to talk about their goals, not just finish a course. Speak with our team about guidance for setting up and growing your venture. The scope of mentoring is discussed during your course consultation. [VERIFY scope with the client]
>
> Conversations often cover topics like these:
>
> **H3 · What to sell** · Choosing products you can make well, consistently and profitably, and building a short menu around your strongest bakes.
>
> **H3 · Pricing and costing** · Working out what each product really costs and pricing it properly.
>
> **H3 · Food safety basics** · Hygiene, storage, labelling and FSSAI basics for food businesses.
>
> **H3 · Finding customers** · Getting your first orders and marketing your work online.

**CTA:** **Ask About Business Guidance** → `#enquiry`

**Image:** None

**Internal links:** None

---

### BZ-06 · Five questions before you start

**Purpose:** Genuinely useful planning content for aspiring home bakers. Supports "bakery startup" and "home baking business" naturally.

**Layout:** Five numbered rows.

**Heading:** H2 · Five Questions to Answer Before You Start a Home Bakery

**Copy:**
> Most baking businesses that struggle do so because of planning, not baking. Answer these five questions before you take your first order.
>
> **H3 · 1. What will you sell?**
>
> Start with a short menu of products you can make perfectly every time. A small range done well beats a big range done unevenly.
>
> **H3 · 2. Who will buy it?**
>
> Think about your first customers: neighbours, offices, friends of friends, event planners. Knowing who you are baking for shapes everything else.
>
> **H3 · 3. What does each item really cost?**
>
> Add up ingredients, packaging, gas or electricity and your time. Many home bakers underprice because they forget the last two.
>
> **H3 · 4. How much can you make in a day?**
>
> Your oven size, your kitchen and your hours set a limit. Know it before you accept a big order.
>
> **H3 · 5. What rules apply to you?**
>
> Food businesses in India need to understand FSSAI requirements. Find out which registration or licence applies to your scale of business before you start selling.

**CTA:** None

**Image:** None

**Internal links:** None

---

### BZ-06A · Choosing your business model

**Purpose:** Help visitors understand the main routes into a baking business. Educational, supports "bakery startup" and "entrepreneurship" naturally.

**Layout:** Three columns, one per model: what it is, what it needs, who it suits.

**Heading:** H2 · Home Bakery, Custom Orders or Café: Which Route Fits You?

**Copy:**
> There is more than one way to build a baking business. Each needs different skills, money and time.
>
> **H3 · Home bakery**
>
> You bake from your own kitchen and sell to people nearby, often through WhatsApp and social media. It needs the lowest investment and lets you start small, but your kitchen and your hours limit how much you can make.
>
> **H3 · Custom and celebration orders**
>
> You specialise in made-to-order cakes and desserts for birthdays, events and corporate gifting. It can command higher prices, but it needs strong decorating skills, reliable timing and clear communication with customers.
>
> **H3 · Café or bakery shop**
>
> You open a physical space with daily customers. It offers the most room to grow, but needs significant investment, staff, licences and a strong grasp of costs.
>
> Many bakers start with one route and move to the next as their skills, savings and confidence grow. Our team can help you think through which route fits where you are today.

**CTA:** None

**Image:** None

**Internal links:** None

---

### BZ-07 · Common mistakes

**Purpose:** Expert advice that builds trust and shows Doodles understands the real problems.

**Layout:** Four cards, mistake as H3, short fix below.

**Heading:** H2 · Common Mistakes New Baking Businesses Make

**Copy:**
> **H3 · Selling before the product is consistent**
>
> One bad order can cost you a customer. Make sure you can repeat a product reliably before you sell it.
>
> **H3 · Pricing to match others, not your costs**
>
> Copying someone else's price ignores what your bake actually costs you. Price from your own numbers.
>
> **H3 · Saying yes to everything**
>
> Taking orders outside your skill or capacity leads to stress and disappointed customers. Grow your range gradually.
>
> **H3 · Ignoring photos and presentation**
>
> Customers often decide from a photo. Clean presentation and good packaging make a big difference to how your work is valued.

**CTA:** None

**Image:** None

**Internal links:** None

---

### BZ-07A · What makes customers come back

**Purpose:** Practical advice on repeat business. Positions Doodles as a guide, not just a school.

**Layout:** Four short blocks in a 2 × 2 grid.

**Heading:** H2 · What Turns a First Order into a Regular Customer

**Copy:**
> Your first customers are often friends and family. Your business grows when strangers order again. That usually comes down to four things.
>
> **H3 · The same quality every time**
>
> Customers return when they know exactly what they will get. Consistency is a skill you build through practice and good method.
>
> **H3 · On time, every time**
>
> A cake that arrives late for a birthday is a lost customer. Plan your baking and delivery around the moment it is needed.
>
> **H3 · Clear communication**
>
> Confirm the order, the price and the delivery time in writing. Small misunderstandings cause most complaints.
>
> **H3 · A product people remember**
>
> One signature bake that people talk about can do more for you than a long menu.

**CTA:** None

**Image:** None

**Internal links:** None

---

### BZ-08 · Student journeys

**Purpose:** Real proof that students have gone on to start businesses. Approved evidence only.

**Layout:** Story cards with photo, name, business name and one line. Hide until approved stories exist.

**Heading:** H2 · Learn from Other Student Journeys

**Copy:**
> Students at Doodles have gone on to explore different paths, including starting their own cafés and baking institutes. Read their stories and see where baking education can lead.
>
> [Story cards: approved real alumni only · VERIFY names, businesses, photos and consent]

**CTA:** **View Student Success Stories** (only when a real page or gallery exists)

**Image:** Alumni photos with consent. File pattern: `doodles-alumni-business-[firstname].webp`. Alt text: "[Name], Doodles graduate, at [their business]".

**Internal links:** None

---

### BZ-09 · Learn around your life

**Purpose:** Many future business owners are working or caring for family. Point to weekend format.

**Layout:** Slim highlight band.

**Heading:** H2 · Train Without Pausing Your Life

**Copy:**
> Many people planning a baking business are still working, studying or running a home. Our [weekend baking classes](/weekend-baking-classes) let you train on Saturdays and Sundays, including a six-month weekend version of the Professional Baking Diploma, so you can build your skills while keeping your income.
>
> The gap between weekend classes is useful too. You can test recipes at home, try small batches on friends and family, and bring real questions from your early orders back to class. By the time you finish, you will have practised not only the baking but the routine of running a small kitchen alongside the rest of your life.

**CTA:** **See Weekend Options** → `/weekend-baking-classes`

**Image:** None

**Internal links:** weekend baking classes → `/weekend-baking-classes`

---

### BZ-10 · FAQ

**Purpose:** Answer business-related questions. FAQPage schema.

**Layout:** Accordion, first item open.

**Heading:** H2 · Frequently Asked Questions

**Copy:**
> **H3 · Can Doodles help me start a home bakery?**
>
> Yes. Business guidance is available to students who are exploring entrepreneurship.
>
> **H3 · Is there a separate bakery business course?**
>
> Business guidance is offered alongside our baking programmes rather than as a separate course. Speak with our team about the current training and mentoring options.
>
> **H3 · Which programme suits aspiring bakery owners?**
>
> The [Professional Baking Diploma](/courses/professional-baking-diploma) is our most comprehensive option for building professional baking skills and preparing for a business.
>
> **H3 · Do you cover FSSAI and food safety?**
>
> FSSAI basics are part of the business learning in the diploma. Ask our team for the details covered in your course. [VERIFY]
>
> **H3 · Can I start selling during the course?**
>
> That depends on your skills and goals. Our team can talk through when it makes sense to start taking orders.
>
> **H3 · I already run a home baking business. Can I still join?**
>
> Yes. Many courses suit existing home bakers who want better skills and consistency. Tell us what you make now and we will recommend a course.

**CTA:** None

**Image:** None

**Internal links:** Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### BZ-11 · Final call to action (id `#enquiry`)

**Purpose:** Convert with a conversation, not a hard sell.

**Layout:** Full-width band, text left, form right. Extra field: "Tell us about the business you want to build".

**Heading:** H2 · Take the Next Step Towards Your Baking Business

**Copy:**
> Tell us about your experience, your ambitions and the business you would like to build. Our team will recommend the training that fits and talk you through the guidance available.
>
> You do not need a finished business plan to start the conversation. Whether you are still deciding what to sell or already taking orders, we can help you work out the next sensible step. Visit our kitchen in HBR Layout, look through the curriculum and ask every question before you commit.

**CTA:** **Speak to Our Team** (form submit) · **WhatsApp +91 87625 53092** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

## C-PAGE 10 · Baking Career Guide (Blog Article)

| Item | Value |
|---|---|
| URL | `/blog/baking-career-guide` |
| Status | New article · Phase 3 |
| SEO title | Baking Courses After 10th & 12th: A Career Guide \| Doodles |
| Meta description | Thinking about a career in baking after school or graduation? Understand your course options, career paths and how to choose a baking institute in Bangalore. |
| H1 | How to Start a Career in Baking After 10th or 12th |
| Primary keyword | baking courses after 12th in bangalore |
| Secondary keywords (use naturally) | baking courses after 10th, bakery courses after graduation, baking career courses, baking courses for college students, baking courses for homemakers, job oriented baking courses |
| Breadcrumb | Home › Blog › Baking Career Guide |
| Schema | Article (author: Doodles Baking Institute or the named founder [VERIFY], datePublished, dateModified, image), BreadcrumbList |
| Layout | Blog article template: narrow reading column, table of contents at top, author box, related courses at the end |
| Tone rule | Helpful and neutral. Educational first, promotional only in the final two sections. No salary figures or job guarantees. |

---

### CG-01 · Article header

**Purpose:** Hook readers searching for career options and set out what the guide covers.

**Layout:** Breadcrumb, H1, author and date line, reading time, wide header image, intro paragraph.

**Heading:** H1 · How to Start a Career in Baking After 10th or 12th

**Copy:**
> Baking can start as a hobby and grow into a skill, a career or a business of your own. If you enjoy working with food, experimenting with ingredients and making things people love to eat, professional baking may be worth exploring.
>
> This guide explains your options after 10th, after 12th and after graduation, the careers baking can lead to, and how to choose the right course and institute before you spend any money.
>
> By Doodles Baking Institute · [DATE] · 8 min read

**CTA:** None

**Image:** Full width, 16:9. Shot: a young student in chef whites shaping bread dough, natural light. File: `doodles-baking-career-guide-header.webp`. Alt text: "Young baking student shaping bread dough in a training kitchen".

**Internal links:** Breadcrumb: Home → `/` · Blog → `/blog` [only if a blog index exists]

---

### CG-02 · Table of contents

**Purpose:** Help scanning readers jump to their situation.

**Layout:** Boxed list of jump links to each H2.

**Heading:** H2 · In This Guide

**Copy:**
> Can you learn baking after 10th? · Baking courses after 12th · Switching to baking after graduation · Baking for homemakers · What careers baking can lead to · Skills that matter in a baking career · How to choose a baking institute · Your first steps · Common questions about baking careers · Courses at Doodles

**CTA:** None

**Image:** None

**Internal links:** Jump links to each H2 on the page

---

### CG-03 · After 10th

**Purpose:** Answer the "after 10th" query honestly, including eligibility.

**Layout:** Body text.

**Heading:** H2 · Can You Learn Baking After 10th?

**Copy:**
> Yes, students interested in baking can start building practical skills after finishing school. What matters most at this stage is finding out whether you genuinely enjoy the work: the early starts, the precision and the time on your feet.
>
> Before you enrol anywhere, check the institute's minimum age, any educational requirements and who is eligible for each course. Requirements differ from place to place. [VERIFY Doodles' minimum age before publishing any specific number]
>
> A short beginner course is a sensible first step. It lets you learn the fundamentals and find out whether baking is something you want to pursue seriously, without committing to a long programme straight away.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-04 · After 12th

**Purpose:** The primary keyword section. Explain what to look for in a course after 12th.

**Layout:** Body text with a short checklist.

**Heading:** H2 · Baking Courses After 12th

**Copy:**
> If you have finished 12th and want to explore baking as a career, look for a programme that combines structured learning with plenty of practical experience. A good course after 12th should give you:
>
> **H3 · A clear curriculum**
>
> You should know exactly what you will learn before you pay.
>
> **H3 · Real hands-on practice**
>
> Baking is a practical skill. Most of your time should be spent baking, not watching.
>
> **H3 · Guidance from experienced instructors**
>
> Feedback on your own work is how you improve fastest.
>
> If you are serious about building industry-level skills, a professional baking diploma is worth exploring. It covers more ground than a short course and prepares you for work in baking or for running your own business. At Doodles, our [Professional Baking Diploma](/courses/professional-baking-diploma) runs for three months on weekdays or six months on weekends.

**CTA:** None

**Image:** Inline, 3:2. Shot: diploma students working on pastry side by side. File: `doodles-baking-course-after-12th.webp`. Alt text: "Students training in a professional baking diploma class".

**Internal links:** Professional Baking Diploma → `/courses/professional-baking-diploma`

---

### CG-05 · After graduation

**Purpose:** Speak to graduates and career changers; point to weekend classes.

**Layout:** Body text.

**Heading:** H2 · Can Graduates Switch to a Baking Career?

**Copy:**
> Yes. People come into baking from every kind of background: engineering, commerce, design, teaching, IT and more. A degree in another subject does not hold you back. What matters is practical skill and consistent practice.
>
> Start by building a solid foundation and working out which area of baking interests you most. Some people love bread, others pastry, cakes or chocolate. You will only know once you have tried them properly.
>
> If you are working and cannot take months off, [weekend baking classes](/weekend-baking-classes) let you train on Saturdays and Sundays while you keep your job. It is a lower-risk way to test a career change before you commit to it fully.

**CTA:** None

**Image:** None

**Internal links:** weekend baking classes → `/weekend-baking-classes`

---

### CG-06 · College students

**Purpose:** Short section for students studying something else.

**Layout:** Body text.

**Heading:** H2 · Learning Baking While You Are in College

**Copy:**
> If you are still in college, you do not have to choose between your degree and baking. You can build baking skills on weekends or during breaks, then decide after graduation whether to make it their career, a side business or simply a skill for life. Learning early gives you time to practise and a head start whichever way you go. Baking also teaches planning, patience and attention to detail, which are useful in any career you choose.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-07 · Homemakers

**Purpose:** Address homemakers looking at a home business.

**Layout:** Body text.

**Heading:** H2 · Baking Opportunities for Homemakers

**Copy:**
> For many homemakers, baking is a natural route to a business from home. Training helps you build the practical knowledge and confidence to sell what you make.
>
> Technique is only part of it. If you plan to sell, you also need to understand pricing, what customers expect, food safety and basic business planning. A course that covers both baking and the business side gives you a much stronger start than recipes alone.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-08 · Career options

**Purpose:** Realistic overview of paths, with an honesty caveat.

**Layout:** Six short cards, then a note.

**Heading:** H2 · What Careers Can Baking Lead To?

**Copy:**
> Depending on your training, experience and any further qualifications, baking can open several paths:
>
> **H3 · Professional baker** · Working in a bakery, hotel or production kitchen.
>
> **H3 · Pastry kitchen roles** · Working in pastry sections of restaurants, cafés and hotels.
>
> **H3 · Cake decorator** · Specialising in custom and celebration cakes.
>
> **H3 · Home baking business** · Selling your own products from home.
>
> **H3 · Bakery or café owner** · Running your own space.
>
> **H3 · Product development** · Creating new recipes and products for food brands.
>
> Real opportunities depend on your skills, your experience and what each employer requires. No course can guarantee a job. A good one gives you the skills and confidence to go after the opportunities you want.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-09 · Skills that matter

**Purpose:** Add depth beyond the source draft; useful for readers deciding if baking suits them.

**Layout:** Five short blocks.

**Heading:** H2 · Skills That Matter in a Baking Career

**Copy:**
> Talent helps, but these habits matter more over a long career.
>
> **H3 · Precision**
>
> Baking is closer to chemistry than cooking. Accurate weighing and following a method are non-negotiable.
>
> **H3 · Consistency**
>
> Customers and employers need the same result every time, not just on a good day.
>
> **H3 · Time management**
>
> Proving, chilling and baking all take time. Planning your work is a core professional skill.
>
> **H3 · Hygiene and food safety**
>
> Clean, safe working habits protect customers and every business you work for.
>
> **H3 · Willingness to keep learning**
>
> Techniques, trends and customer tastes change. The best bakers keep practising and learning throughout their careers.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-10 · Choosing an institute

**Purpose:** Neutral buyer guidance. Supports "how to choose" intent.

**Layout:** Checklist with seven items.

**Heading:** H2 · How to Choose a Baking Institute in Bangalore

**Copy:**
> Before you enrol anywhere, ask these questions:
>
> **H3 · Is the training hands-on?** · How much will you bake yourself?
>
> **H3 · How big are the batches?** · Smaller batches mean more personal guidance.
>
> **H3 · What does the curriculum include?** · Ask for it in writing.
>
> **H3 · Are the fees clear?** · Know the full cost and what it covers.
>
> **H3 · Who teaches?** · Find out about the instructors' experience.
>
> **H3 · What certificate will you receive?** · Know who issues it and what it represents.
>
> **H3 · Is career or business guidance available?** · Ask what support continues after the course.
>
> Choose based on your goals, not on duration or price alone. Visit the kitchen if you can, and trust what you see.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-10A · Your first steps

**Purpose:** A simple, practical roadmap readers can follow. Matches the "Your first steps" TOC item.

**Layout:** Five numbered steps.

**Heading:** H2 · Your First Steps Towards a Baking Career

**Copy:**
> If you are ready to explore baking seriously, here is a simple order to work in.
>
> **H3 · 1. Bake regularly at home**
>
> Try different kinds of bakes for a few weeks. Notice what you enjoy and what you keep coming back to.
>
> **H3 · 2. Learn the fundamentals properly**
>
> A structured beginner course fixes the gaps that self-teaching leaves and gives you a reliable base.
>
> **H3 · 3. Decide on your direction**
>
> Do you want to work in a professional kitchen, specialise in cakes or pastry, or build your own business? Your answer shapes your next course.
>
> **H3 · 4. Go deeper with professional training**
>
> Once you know your direction, a longer programme such as a diploma builds the depth and consistency the work demands.
>
> **H3 · 5. Get real-world experience**
>
> Bake for real customers, take small orders or look for opportunities in kitchens. Experience is what turns training into a career.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-10B · Common questions

**Purpose:** Answer quick career questions. Plain content only (no FAQPage schema on this article).

**Layout:** Simple question-and-answer list.

**Heading:** H2 · Common Questions About Baking Careers

**Copy:**
> **H3 · Do I need a degree to become a baker?**
>
> No. Practical skill and experience matter most. A good course helps you build both faster.
>
> **H3 · Is a short course enough to work professionally?**
>
> A short course gives you the basics. Professional work usually needs deeper training and plenty of practice.
>
> **H3 · Can I learn while I work or study?**
>
> Yes. Weekend courses are designed for exactly that.
>
> **H3 · Is it too late to start baking at 30, 40 or later?**
>
> No. People start baking careers and businesses at every age. Commitment and practice matter more than when you begin.

**CTA:** None

**Image:** None

**Internal links:** None

---

### CG-11 · Courses at Doodles

**Purpose:** The promotional section. Introduce Doodles and link to the courses (required links).

**Layout:** Short intro, then three course cards.

**Heading:** H2 · Explore Baking Courses at Doodles

**Copy:**
> Doodles Baking Institute in HBR Layout, Bengaluru, has offered hands-on baking education since 2020. We teach in small batches with personal attention, on weekdays and weekends, with regular course fees starting at ₹55,000.
>
> **H3 · [Beginner Baking Course](/courses/beginner-baking)** · Learn the fundamentals. 1 month on weekdays or 2 months on weekends.
>
> **H3 · [Professional Baking Diploma](/courses/professional-baking-diploma)** · Comprehensive training for a career or business. 3 months on weekdays or 6 months on weekends.
>
> **H3 · [Weekend Baking Classes](/weekend-baking-classes)** · Every course in a weekend format for working professionals and students.
>
> Our team can help you work out which programme suits your current skills and ambitions.

**CTA:** **Explore Baking Courses at Doodles** → `/baking-course-fees`

**Image:** None

**Internal links:** Beginner Baking Course → `/courses/beginner-baking` · Professional Baking Diploma → `/courses/professional-baking-diploma` · Weekend Baking Classes → `/weekend-baking-classes` · Explore Baking Courses at Doodles → `/baking-course-fees`

---

### CG-12 · Closing

**Purpose:** End with a clear next step.

**Layout:** Short closing text, then a CTA box with WhatsApp.

**Heading:** H2 · Start with the Right Training

**Copy:**
> A career in baking starts with a strong foundation and steady practice. Take time to understand the curriculum, visit the training kitchen and talk through your goals before you enrol. The right course is the one that fits where you are now and where you want to be.
>
> Have a question about your own situation? Message our team on WhatsApp at +91 87625 53092.

**CTA:** **Talk to Our Team** → `https://wa.me/918762553092`

**Image:** None

**Internal links:** None



---

# PART D · Launch checklist and open items

## D1. Developer launch checklist (all pages)

- [ ] Layout identical to the approved draft and wireframe at 375, 768 and 1440 px
- [ ] Every "New" value applied; every "Keep as is" untouched
- [ ] No element wraps onto an extra line because of new text (else use the current text)
- [ ] One H1 per page; heading order matches A3 and B3
- [ ] Title, meta description, canonical, OG tags set on production
- [ ] `noindex` meta tag and `X-Robots-Tag` header removed on production only; preview stays `noindex`
- [ ] `robots.txt` and `sitemap.xml` point to the production domain; sitemap lists only live, indexable pages
- [ ] All internal links in A6 and B6 work; links to unpublished pages are plain text
- [ ] Alt text applied exactly as listed
- [ ] JSON-LD validates in Google's Rich Results Test and Schema Markup Validator; no `[VERIFY]` text left in schema
- [ ] FAQ text on the page matches FAQPage schema word for word
- [ ] Name, address, phone, hours match the Google Business Profile exactly
- [ ] No `[VERIFY]`, `[DATE]`, `[landmark]` or `confirm` text visible anywhere
- [ ] Forms, WhatsApp, phone and email links tested on mobile
- [ ] Gifting page: `?product=` preselect works, canonical stays clean, thank-you page is `noindex`, conversion fires only on success
- [ ] New pages: breadcrumb on every page, Course / WebPage / Article schema as in C5, `#enquiry` form on every page
- [ ] Conditional pages (cake, workshops, business): built, `noindex, nofollow`, not in the sitemap or menus, and no live links point to them
- [ ] Every new page copy matches Part C word for word
- [ ] Search Console: submit the sitemap, request indexing for `/`, `/corporate-gifting-bangalore` and each live new page

## D2. Client confirmations needed before launch

| # | Item | Page | If not confirmed |
|---|---|---|---|
| 1 | Production domain (doodlesbaking.com?) | Both | Do not launch |
| 2 | Founder display name: Suman Sasanapuri or Sai Sumani | Both, schema | Use "Chef Suman" only |
| 3 | Intermediate duration: the card says 2 months, the PDF file is named 2-5-month | Homepage cards, footer, schema, Intermediate, Diploma, Weekend and Fees pages | Confirm and use one value everywhere; hide the weekday duration cell until then |
| 4 | Placement tie-ups (Smoor, Theobroma, Blue Tokai, Taj) with written proof | Homepage stats | Hide the logo strip |
| 5 | Awards and credentials in the chef section | Both | Keep hidden |
| 6 | Batch size number, landmark, parking | Homepage FAQ | Keep the current wording |
| 7 | Live Google rating and review count | Homepage reviews | Update at launch |
| 8 | Geo coordinates from the Google Business Profile | Homepage schema | Remove the `geo` block |
| 9 | Mysore delivery | Gifting page | Bangalore-only wording |
| 10 | Plum cake weights, unit price, eggless / alcohol-free, packaging | Gifting page | Hide those spec rows |
| 11 | Hamper contents, tax, minimum order | Gifting page | Hide those rows; no Product schema |
| 12 | GST invoice, custom branding, payment terms, shelf life, allergens | Gifting page FAQ and tiles | Hide those FAQs and tiles |
| 13 | Order cutoff date | Gifting page | Hide the cutoff lines |
| 14 | Real corporate order and kitchen photos | Gifting page | Do not launch with placeholders |
| 15 | Syllabus modules per course (entremets, choux, croissants, laminated dough, bonbons, truffles, costing, FSSAI basics, digital marketing; cake and fondant topics) | Beginner, Intermediate, Diploma, Cake | Remove unconfirmed modules and their keywords |
| 16 | Kit contents and whether ingredients are included | Fees and course pages | Keep "full baking kit included" only |
| 17 | Batch dates, class timings, instalments | All course pages, Weekend, Fees | Hide `[DATE]` lines, keep "contact admissions" |
| 18 | Standalone cake classes | Cake page | Do not publish; keep the cake keywords on verified modules |
| 19 | Workshop topics, dates, fees and booking | Workshops page | Keep `noindex`, interest form only |
| 20 | Business mentoring scope | Business page, Diploma | Do not publish; keep the business section on the Diploma page |
| 21 | Approved alumni stories and photos with consent | Homepage, Diploma, Business, Cake gallery | Hide story and gallery sections |
| 22 | Payment and refund policy | Fees, footer | Do not publish or link |
| 23 | Minimum age and eligibility | Career Guide, course pages | Keep the general "check eligibility" wording |

---

*End of handover · Prepared by Pixelizt for Doodles Baking Institute*
