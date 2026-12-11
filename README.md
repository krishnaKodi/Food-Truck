# Fast Fusion Food Truck — UX and Accessibility Case Study

A responsive Next.js website concept for a South Indian food truck in Long Beach, California. The project demonstrates accessible navigation, a text-first menu, a client-side cart, and a catering inquiry form prototype.

**Live website:** https://krishnakodi.github.io/Food-Truck/  
**Repository:** https://github.com/krishnaKodi/Food-Truck

## Problem and users

Local customers need to browse food and prices and find weekly locations. Event organizers need a clear way to ask about catering. Keyboard and screen-reader users need predictable structure, labels, visible focus, and helpful form feedback.

## Project goals

- Make menu, location, and catering tasks easy to find on mobile and desktop.
- Use semantic structure, keyboard-accessible navigation, descriptive links, and readable content.
- Demonstrate form labels, client-side validation, field-level errors, and an error summary.
- Use clear dish names and descriptions without placeholder imagery.
- Keep prototype-only behavior clearly identified instead of implying that real orders or inquiries are processed.

## UX process and research

The repository contains the implementation and employer feedback that prompted this revision. It does not contain verified interviews, survey results, usability-test notes, or customer feedback. No research findings are claimed.

## Information architecture

- **Home:** Introduction, signature dishes, menu, and catering calls to action.
- **Menu:** 29 items grouped into Dosa, Breads, Curries, Chaat, Sides, and Drinks, with text-only cards and working add-to-cart controls.
- **Cart:** Client-side cart demonstration. Payment and order submission are not connected.
- **Catering and contact:** Accessible client-side inquiry form demonstration. It validates fields but does not transmit or store submissions.
- **Footer:** Weekly location examples and map links. Confirm schedule and addresses before relying on them.

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| Background | #F5F5F5 | Page background |
| Foreground | #333333 / #1F2937 | Text |
| Primary | #FFD54F | Turmeric yellow |
| Accent | #FFA000 | Amber accent |
| Secondary | #FFF9C4 | Section background |
| Focus | #1D4ED8 | Keyboard focus |
| Error | #991B1B | Form errors |

## Components and accessibility

The project includes a responsive header and footer, semantic page structure, a skip link, labelled navigation, text-only menu cards, dish-specific add-to-cart accessible names, labelled form controls, and field-level plus summary form feedback. Menu option selectors use buttons, and cart quantity/removal controls have descriptive accessible names.

The implementation aims to follow WCAG 2.1 AA practices. The GitHub Actions accessibility workflow is configured to run axe and Lighthouse against the deployed site after a successful deployment. See its latest run and uploaded report artifact for measured results once the workflow has completed. A Lighthouse score alone does not establish WCAG conformance; manual keyboard, screen-reader, zoom, and form-error testing remains necessary.

The catering form demonstrates front-end validation only. It does not transmit or store requests. Connect a secure server-side endpoint and publish privacy and data-retention details before using it for real customer submissions.

The cart is also a front-end demonstration. It can add, update, and remove items, but it does not process payments or submit orders. A real checkout requires a secure order backend and payment provider.

## Technology

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

## Run locally

    npm ci
    npm run dev

Open http://localhost:3000.

Build the project with:

    npm run build

GitHub Actions uses the committed npm lockfile (npm ci) to build and deploy the static export to GitHub Pages.

## Menu presentation

All 29 menu items use text-only cards with dish names, descriptions, prices, dietary category, and spice level. This avoids placeholder and mismatched photos being presented as images of specific dishes. French fries and tater tots are listed under Sides rather than Chaat.

## Content notes

Verify prices, weekly hours, and locations with the business before launch. Delivery is not advertised.

## Portfolio checklist

- [ ] Add genuine research and usability-test evidence.
- [ ] Connect the catering form to a secure endpoint.
- [ ] Connect a secure order and payment workflow if online ordering is intended.
- [ ] Review the latest axe and Lighthouse workflow artifacts, fix all reported issues, and record final measured scores after a clean run.
- [ ] Verify menu prices, hours, locations, and image rights.
- [ ] Test keyboard, screen reader, zoom, and mobile behavior.