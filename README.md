# Masaha — مساحة

Arabic (RTL) real-estate listings site for sale and rent in Egypt. Angular 19 + Tailwind CSS, single page app.

**Live:** https://masaha-real-estate.vercel.app

## What it does

- Search and filter listings: sale or rent, property type, district, budget, number of rooms, and sort by newest / cheapest / most expensive.
- 12 listings with realistic Egyptian market data (price per metre, area, delivery date, amenities) and photos.
- Listing detail page: gallery, specifications, price per metre, the assigned consultant, and a WhatsApp button with a prefilled message.
- Viewing booking with date and time, and a favourites list that survives a reload (localStorage).
- Owners can add a listing through a full form; it appears immediately in the results, marked as "your listing".
- District pages with the average price per metre.
- Dark / light theme, RTL layout, responsive from 320px up.

## Stack

| | |
|---|---|
| Framework | Angular 19 (standalone components, signals) |
| Styling | Tailwind CSS 3 with a custom theme |
| Data | In-repo TypeScript data set (`src/app/data.ts`), no backend |
| Build | `@angular-devkit/build-angular:application` |
| Deploy | Vercel (static) |

## Run it locally

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build to dist/browser
```

## Project layout

```
src/app/app.component.ts   search, filters, listing grid, detail view, owner form
src/app/data.ts            listings, districts, consultants
src/app/icon.component.ts  inline SVG icon set
src/assets/img/            listing photos
```

## Notes

Listings added by an owner live in memory for the session; nothing is persisted to a server. The WhatsApp link uses a placeholder number.
