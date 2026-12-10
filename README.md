# Fast Fusion Food Truck — UX and Accessibility Case Study

A responsive Next.js website concept for a South Indian food truck in Long Beach, California. This portfolio project focuses on accessible navigation, clear menu information, representative food photography, and an inclusive catering inquiry flow.

## Problem and users

Local customers need to browse food and prices and find weekly locations. Event organizers need a clear way to ask about catering. Keyboard and screen-reader users need predictable structure, labels, visible focus, and helpful form feedback.

## Project goals

- Make menu, location, and catering tasks easy to find on mobile and desktop.
- Use semantic structure, keyboard-accessible navigation, descriptive links, and readable content.
- Demonstrate form labels, client-side validation, field-level errors, and an error summary.
- Use properly attributed representative food images.
- Keep prototype-only behavior clearly identified instead of implying that real orders or inquiries are processed.

## UX process and research

The repository contains the implementation and employer feedback that prompted this revision. It does not contain verified interviews, survey results, usability-test notes, or customer feedback. No research findings are claimed.

**Figma wireframes/prototype:** Not yet attached. Add the actual Figma share URL when the design artifact exists.

## Information architecture

- **Home:** Introduction, signature dishes, menu, and catering calls to action.
- **Menu:** 29 items grouped into Dosa, Breads, Curries, Chat, and Drinks, with working add-to-cart controls.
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

The project includes a responsive header and footer, semantic page structure, a skip link, labelled navigation, accessible cart controls, menu cards, text-based spice labels, labelled form controls, and field-level plus summary form feedback. Menu option selectors use buttons, and cart quantity/removal controls have descriptive accessible names.

The implementation aims to follow WCAG 2.1 AA practices. **axe and Lighthouse have not yet been run against this revision in a browser.** Do not claim zero axe violations or a Lighthouse score of 100 until those tests have been completed and documented. A successful GitHub Pages build/deployment is not a substitute for an accessibility audit.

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

## Food image sources and attribution

The menu uses images hosted on Wikimedia Commons through each file's Special:FilePath endpoint. These are remote images, not binary files committed to this repository.

The images are representative photographs and are not claimed to be actual Fast Fusion dishes or business photography. The linked Commons pages are the places to confirm the original author and applicable reuse license.

| Menu items | Image source | Author | License shown on Commons |
| --- | --- | --- | --- |
| Mysore Masala Dosa and generic dosa variants | [Mysore Masala Dosa.jpg](https://commons.wikimedia.org/wiki/File:Mysore_Masala_Dosa.jpg) | Arjunm101 | CC BY-SA 3.0 |
| Chicken Kari Dosa | [Chicken masala dosa.jpg](https://commons.wikimedia.org/wiki/File:Chicken_masala_dosa.jpg) | See Commons page | See Commons page |
| Paneer Masala Dosa | [Paneer Masala Dosa.jpg](https://commons.wikimedia.org/wiki/File:Paneer_Masala_Dosa.jpg) | Gauravv14 | CC BY-SA 4.0 |
| Kothu Parotta and Chilli Parotta | [Kothu Parotta.jpg](https://commons.wikimedia.org/wiki/File:Kothu_Parotta.jpg) | Nittu22 | CC BY-SA 4.0 |
| Parotta | [Famous south india food parotta.jpg](https://commons.wikimedia.org/wiki/File:Famous_south_india_food_parotta.jpg) | Balanagaraj | See Commons page |
| Samosa Chat | [Samosa Chaat.jpg](https://commons.wikimedia.org/wiki/File:Samosa_Chaat.jpg) | Gaurav Dhwaj Khadka | CC BY-SA 4.0 |
| Pani Puri | [Paani Puri.jpg](https://commons.wikimedia.org/wiki/File:Paani_Puri.jpg) | Prads2189 | See Commons page |
| Dahi Puri | [Dahi paani puri.JPG](https://commons.wikimedia.org/wiki/File:Dahi_paani_puri.JPG) | POOJAKALSE | CC BY-SA 4.0 |
| Sev Puri | [Dahi Sev Puri.jpg](https://commons.wikimedia.org/wiki/File:Dahi_Sev_Puri.jpg) | kuldipem | CC BY-SA 4.0 |
| French Fries | [French fries.jpg](https://commons.wikimedia.org/wiki/File:French_fries.jpg) | Sidg13 | See Commons page for license |
| Lemonade | [Lemonade.jpg](https://commons.wikimedia.org/wiki/File:Lemonade.jpg) | Sam Howzit | CC BY 2.0 |
| Coke | [Coca-Cola bottle.jpg](https://commons.wikimedia.org/wiki/File:Coca-Cola_bottle.jpg) | Martin Abegglen | See Commons page |
| Fanta | [Fanta in bottle.jpg](https://commons.wikimedia.org/wiki/File:Fanta_in_bottle.jpg) | Sashimi02224 | See Commons page |
| Sprite | [Sprite bottle.JPG](https://commons.wikimedia.org/wiki/File:Sprite_bottle.JPG) | Surachit | CC BY-SA 2.5 |
| Water | [Bottled water.jpg](https://commons.wikimedia.org/wiki/File:Bottled_water.jpg) | H.A.W.C 101 | CC BY-SA 4.0 |
| Tater Tots | [Tater Tots (50864711221).jpg](https://commons.wikimedia.org/wiki/File:Tater_Tots_(50864711221).jpg) | formulanone | CC BY-SA 2.0 |
| Paneer Masala curry | [Paneer butter masala.jpg](https://commons.wikimedia.org/wiki/File:Paneer_butter_masala.jpg) | Ajay Amirth | CC BY-SA 4.0 |
| Coca-Cola can | [Coca-cola.jpg](https://commons.wikimedia.org/wiki/File:Coca-cola.jpg) | 些細な日常 | CC BY-SA 4.0 |
| Fanta can | [Fanta-Orange-Can-330ml 84177](https://commons.wikimedia.org/wiki/File:Fanta-Orange-Can-330ml_(7116950883).jpg) | See Commons page | See Commons page |
| Sprite can | [20220912 Sprite can.jpg](https://commons.wikimedia.org/wiki/File:20220912_%EC%8A%A4%ED%94%84%EB%9D%BC%EC%9D%B4%ED%8A%B8_%EC%BA%94.jpg) | Striker9498 | CC BY-SA 3.0 |

Please review each individual Commons page before redistributing an image. Confirm its current author, license, and attribution requirements. Where an image is marked CC BY-SA, comply with its attribution and share-alike conditions. Brand and product photographs are illustrative only and do not imply sponsorship or endorsement.

Some photos are representative rather than exact photographs of each plated item. Replace them with original or properly licensed photographs of the actual menu items when available.

## Content notes

Verify prices, weekly hours, and locations with the business before launch. Generic social-media links have been removed; add only verified business profile URLs. Delivery is not advertised.

## Portfolio checklist

- [ ] Add actual Figma wireframes and prototype.
- [ ] Add genuine research and usability-test evidence.
- [ ] Connect the catering form to a secure endpoint.
- [ ] Connect a secure order and payment workflow if online ordering is intended.
- [ ] Run axe and Lighthouse on the deployed production build and record results.
- [ ] Verify menu prices, hours, locations, and image rights.
- [ ] Test keyboard, screen reader, zoom, and mobile behavior.