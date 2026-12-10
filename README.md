# Fast Fusion Food Truck — UX and Accessibility Case Study

A responsive website concept for a South Indian food truck in Long Beach, California. This portfolio project focuses on accessible navigation, clear menu information, and an inclusive catering inquiry flow.

## Problem and users
Local customers need to browse food and prices and find weekly locations. Event organizers need a clear way to ask about catering. Keyboard and screen-reader users need predictable structure, labels, visible focus, and helpful form feedback.

## Project goals
- Make menu, location, and catering tasks easy to find on mobile and desktop.
- Use semantic structure, keyboard-accessible navigation, descriptive links, and readable content.
- Demonstrate form labels, client-side validation, field-level errors, and an error summary.

## UX process and research
The current repository contains the implementation and employer feedback that prompted this revision. It does **not** contain verified interviews, survey results, usability-test notes, or customer feedback. No research findings are claimed. Add actual research notes and a task-based usability test before presenting this as a completed research-led case study.

**Figma wireframes/prototype:** Not yet attached. Add the real Figma share URL when the design artifact exists; do not use a placeholder URL.

## Information architecture
- Home: introduction, signature dishes, menu and catering calls to action.
- Menu: 29 items grouped into Dosa, Breads, Curries, Chat, and Drinks.
- Catering and contact: accessible event inquiry form.
- Footer: weekly locations and map links.

## Design tokens
| Token | Value | Use |
| --- | --- | --- |
| Background | `#F5F5F5` | Page background |
| Foreground | `#333333` / `#1F2937` | Text |
| Primary | `#FFD54F` | Turmeric yellow |
| Accent | `#FFA000` | Amber accent |
| Secondary | `#FFF9C4` | Section background |
| Focus | `#1D4ED8` | Keyboard focus |
| Error | `#991B1B` | Form errors |

## Components and accessibility
Shared responsive header/footer, skip link, main landmark, menu cards, descriptive link names, text spice labels, labelled form controls, `aria-invalid`, `aria-describedby`, error summary, status feedback, visible focus, and reduced-motion support.

This implementation aims to follow WCAG 2.1 AA practices. **axe and Lighthouse have not yet been run against this revision in a browser.** Do not claim zero axe violations or a Lighthouse score of 100 until those tests are run and their reports recorded here.

The form demonstrates front-end validation only. It does not transmit or store requests. Connect a secure server-side endpoint and publish privacy/retention details before using it for real customer submissions.

## Technology
Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide icons.

## Run locally
```bash
npm ci
npm run dev
```
Open http://localhost:3000. Build with `npm run build`.

## Content notes
The available repository photos are used where appropriate. Some dishes use representative category images rather than exact dish photography, with alternative text describing the actual image. Replace these with original/licensed dish photos when available. Verify prices, weekly hours, and locations with the business before launch. Social profile links were removed because verified business URLs were not supplied. Delivery is not advertised.

## Portfolio checklist
- [ ] Add actual Figma wireframes and prototype.
- [ ] Add genuine research and usability-test evidence.
- [ ] Connect the form to a secure endpoint.
- [ ] Run axe and Lighthouse on the deployed production build and record results.
- [ ] Verify menu prices, hours, locations, and image rights.
- [ ] Test keyboard, screen reader, zoom, and mobile behavior.
