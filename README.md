# Grano Rosso

A portfolio sample: a complete website for a small, independent Italian restaurant in Lincoln, Nebraska. The restaurant is fictional, and so are its people, reviews, address and phone number.

Pages: home (with gallery and a mocked Google Reviews section), menu, reservations, about, reviews, contact and a 404.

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
| Photos | `src/data/photos.ts` |
| Colors and type | top of `src/styles/global.css` |

## What is mocked

- **Reservations:** availability is generated in `slotsFor()` in `src/scripts/dates.ts`. Nothing is sent or saved. Replace that function and the form's submit handler to connect a booking service.
- **Contact form:** validates, then shows a thank-you message. Nothing is sent.
- **Google Reviews:** invented reviews, labeled as a mock-up on the page. No Google service is called.

Photos load from Unsplash under the Unsplash License. The map is an OpenStreetMap embed. Built with [Astro](https://astro.build).
