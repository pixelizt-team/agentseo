# Doodles website: changes for the developer (28 Nov 2026)

**Checked version:** `Pixelizt/doodles-dev`, commit `60df282` ("SEO handover V3"), 28 Nov 2026
**From:** Pixelizt

The SEO handover is done well. Homepage, gifting page and all 9 new pages match it. This list is only what is left.

**Rule for every change:** do the same change on all 11 pages that have the header and footer (they are copied in each HTML file). After each change, check it at 375 px, 768 px and 1440 px.

---

## 1. Header menu (all pages)

Keep the same 6 slots and the same hide classes, so the header design does not change. Only the labels and links change.

| Slot | Now | Change to | Link |
|---|---|---|---|
| 1 | Courses → `#courses` | **Courses** (same label) | `/baking-course-fees` |
| 2 (`.nx`) | Christmas gifts | Keep | `/corporate-gifting-bangalore` |
| 3 (`.p2`) | Online classes | **Weekend classes** | `/weekend-baking-classes` |
| 4 (`.p3`) | Corporate hampers (same page as slot 2) | **Online classes** | `/#more` (opens the online tab, as now) |
| 5 | Chef Suman | Keep | `/#chef` |
| 6 (`.p4`) | Reviews | Keep | `/#reviews` |

**On every page except the homepage,** homepage links must start with `/` (for example `/#chef`, not `#chef`).

## 2. Full menu (the ☰ button, all pages)

Replace the list with this, in this order:

1. Courses & fees → `/baking-course-fees`
2. Beginner baking → `/courses/beginner-baking`
3. Intermediate baking → `/courses/intermediate-baking`
4. Professional diploma → `/courses/professional-baking-diploma`
5. Weekend classes → `/weekend-baking-classes`
6. Christmas gifts → `/corporate-gifting-bangalore`
7. Online classes → `/#more` (online tab)
8. The kitchen → `/#watch`
9. Chef Suman → `/#chef`
10. Graduates → `/#graduates`
11. Reviews → `/#reviews`
12. Cakes to order → `/#more` (order tab)
13. Questions → `/#faq`
14. Visit → `/#visit`
15. Baking career guide → `/blog/baking-career-guide`

**Removed:** "Corporate hampers" (it went to the same page as "Christmas gifts").
**Check:** the menu must still fit and scroll on a 375 × 667 phone. If it is too long, drop "The kitchen" and "Graduates".

## 3. Footer (all pages)

- In the Courses column, **remove "Corporate hampers"** (same page as "Corporate Christmas gifts").
- Rename **"Corporate Christmas gifts" → "Corporate gifts"**. It stays the same after Christmas, so it never needs changing.

## 4. Do not add to any menu

- Cake classes, workshops and business guidance pages. They stay `noindex` until the client confirms them.
- Thank-you page.
- Privacy (keep it only in the footer).

---

## 5. Fixes

| # | What | Where | What to do |
|---|---|---|---|
| F1 | `/privacy` is `noindex` but is listed in `sitemap.xml` | `sitemap.xml` | Remove the privacy line from the sitemap. |
| F2 | Course pages don't link to the course terms | Fees page (FE-02 weekday fees, FE-11 FAQ), and the fee section of the Beginner, Intermediate, Diploma and Weekend pages | Add one small text link under each fee table: **"Course terms and refund policy"** → `/privacy#course-terms`. Same link style as the homepage. |
| F3 | Gifting page top strip shows a course message ("New batch starts Tue 22 Dec · Reserve your seat") | `corporate-gifting-bangalore.html`, `.ann` | Change to: **"Christmas corporate orders now open · Minimum 10 plum cakes · Get a quote"**, with the button "Get a quote" → `#quote`. |
| F4 | Gifting page scrolls sideways by 3 px on phones | `corporate-gifting-bangalore.html` at 375 px | Find the element that is wider than the screen (probably an animated or fixed element) and fix it. Do not use `overflow-x:hidden` on `body` as the fix. |
| F5 | Christmas online course has no event schema | `index.html` | Add the JSON-LD in section 6 below, so Google can show the date. |

## 6. Christmas online course: event schema (homepage)

Add this as one more JSON-LD block in `index.html`. Fill in the fee when the client gives it. If there is no fee yet, delete the whole `offers` part.

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Christmas Special Online Baking Course",
  "description": "A live online class covering four Christmas bakes: millet-based sugar-free plum cake, Christmas cake pops, Yule log choco berry Swiss roll and Christmas gingerbread muffins, with costing, packaging and presentation.",
  "startDate": "2026-12-13T15:00:00+05:30",
  "endDate": "2026-12-13T18:00:00+05:30",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
  "location": { "@type": "VirtualLocation", "url": "https://doodlesbaking.com/#more" },
  "image": "https://doodlesbaking.com/assets/img/more-online-glazing-fruit-loaf-1200.webp",
  "organizer": { "@id": "https://doodlesbaking.com/#organization" },
  "offers": {
    "@type": "Offer",
    "price": "[FEE]",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock",
    "url": "https://doodlesbaking.com/#more",
    "validFrom": "2026-11-28T00:00:00+05:30"
  }
}
```

## 7. Dates to change later

| Date | Change |
|---|---|
| **14 Dec 2026** (after the online course) | Remove the event schema from section 6. In the "Live online classes" tab, take the Christmas course out and put the regular online class content back. |
| **17 Dec 2026** (after Christmas orders close) | Header slot 2 and full menu item 6: change "Christmas gifts" to **"Corporate gifts"** and remove the `.nx` highlight colour. The link stays `/corporate-gifting-bangalore`. Pixelizt will send the new gifting page copy. |

## 8. Launch day only (not on the preview)

- [ ] Remove the `X-Robots-Tag: noindex, nofollow` header from `vercel.json` for the live domain only. The preview keeps it.
- [ ] Connect the domain `doodlesbaking.com` (to be confirmed by the client).
- [ ] Submit `sitemap.xml` in Google Search Console.

---

## 9. Waiting for the client (Pixelizt will send answers)

Do not change these until we send the answer. They are already hidden with `confirm` flags.

| # | Question for the client | Where it shows |
|---|---|---|
| 1 | Pincode: 560043 or 560045? It must match the Google Business Profile. | Footer, Visit section, schema on every page |
| 2 | Intermediate course: 2 months or 2.5 months on weekdays? | Course cards, footer, Intermediate, Fees, Weekend pages, schema |
| 3 | Fee for the Christmas online course, and how students join (Zoom, Google Meet?) | Homepage online tab, event schema |
| 4 | Gifting page photos: is the fruit and nut loaf cake the Christmas plum cake? What goes in the ₹1,500 hamper (the card shows tiramisu jars)? | Gifting page product cards |
| 5 | Hamper contents, plum cake weights and price, eggless / no alcohol, packaging, GST invoice, cutoff date | Gifting page specs and FAQ |
| 6 | Landmark and parking | Homepage FAQ and Visit section |
| 7 | Founder display name, awards, placement partner logos | Homepage chef and stats sections |
