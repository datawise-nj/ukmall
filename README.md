# UK Mall Quetta – Next.js website

A redesign of https://ukmall.pk. It uses the mall's original content and photographs.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Before every `dev` and `build`, `scripts/migrate-assets.mjs` runs on its own. It copies the original photographs, logos, icons and hero video from ukmall.pk into `public/assets/`. It copies them byte-for-byte, so quality is unchanged, and it skips files that are already there. To fetch them again, run `npm run assets -- --force`.

If an image can't be downloaded, its slot shows a neutral "Original image pending" frame. No substitute picture is ever used.

## Production

```bash
npm run build
npm start
```

## Structure

```
src/
  app/                  routes: /, about-us, brands, services, gallery, faqs, contact-us,
                        privacy-policy, terms-and-conditions (+ sitemap, robots, 404)
  components/           Navbar, Footer, PageHero, Gallery (lightbox), BrandGrid, ContactSection …
  components/home/      Hero, Introduction, BrowseBrands, Amenities, Entertain, Testimonials, AboutPreview
  lib/site.ts           ALL site content (text, contact, hours, reviews, services, FAQs, image lists)
  lib/legal.ts          Privacy Policy & Terms text
scripts/migrate-assets.mjs   original image migration
```

To change any text, edit `src/lib/site.ts`. The components only read from it.

## Notes

- Old WordPress URLs redirect to the new ones: `/privacy-policy-2`, `/term-condition`, `/top-brands` and `/nggallery/*`.
- The contact form opens the visitor's email app, addressed to info@ukmall.pk. To send messages from the server instead, connect it to an API route or a form service.
- The original Services and Terms pages contained template placeholders such as `[Mall Name]` and `[phone number]`. These were filled in with UK Mall's real name and phone number. The governing-law clause still reads "arbitration/mediation", so management should confirm it.
