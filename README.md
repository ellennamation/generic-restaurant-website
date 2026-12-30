# Grano Rosso

A portfolio sample: a complete website for a small, independent Italian restaurant in Lincoln, Nebraska. The restaurant is fictional, and so are its people, reviews, address and phone number.

Pages: home (with gallery and a mocked Google Reviews section), menu (with happy hour and a dietary filter), reservations, pickup ordering, catering, gift cards, about, reviews, contact, FAQ, jobs and a 404. Every footer has a newsletter signup and social links.

## Run it

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Where to change things

| What | File |
| --- | --- |
| Name, address, hours, closed dates, booking limits | `src/data/site.ts` |
| Dishes, prices, dietary tags | `src/data/menu.ts` |
| Sample reviews | `src/data/reviews.ts` |
| Catering pans, job openings, FAQ answers | top of the matching file in `src/pages/` |
| Social profiles, navigation | `src/data/site.ts` |
| Photos | `src/data/photos.ts` |
| Colors and type | top of `src/styles/global.css` |

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`). Live at https://ellennamation.github.io/generic-restaurant-website/

To use a custom domain, set it under Settings > Pages, add the DNS record GitHub asks for, then run the workflow again.

## What is mocked

- **Reservations:** availability is generated in `slotsFor()` in `src/scripts/dates.ts`. Nothing is sent or saved. Replace that function and the form's submit handler to connect a booking service.
- **Pickup orders:** no payment is taken. The cart is kept in the browser tab with `sessionStorage` and nothing is sent.
- **Contact, catering, gift card, job and newsletter forms:** each validates, then shows a thank-you message. Nothing is sent. They share `demoForm()` in `src/scripts/forms.ts`.
- **Social links:** open each network's home page, because the restaurant has no profiles.
- **Google Reviews:** invented reviews, labeled as a mock-up on the page. No Google service is called.

Photos load from Unsplash under the Unsplash License. The map is an OpenStreetMap embed. Built with [Astro](https://astro.build).
