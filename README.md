# Chai & Crumbs Café – Landing Page

A fast, mobile-first landing page for a neighbourhood café. Built as a portfolio project to show the kind of website a small business (café, restaurant, salon, clinic, gym) can get in a few days.

**Live demo:** https://chai-crumbs-cafe.pages.dev

## Features
- Responsive layout that works on phones, tablets and desktops, with a mobile menu
- Menu with Drinks / Bakes / Brunch tabs, rendered from a simple JS data object
- Table booking form that validates input and opens WhatsApp with the booking message ready to send (no backend needed)
- Live "Open now / Closed" status based on Mumbai time
- Floating WhatsApp chat button, click-to-call and email links
- Embedded OpenStreetMap location
- SEO meta tags, Open Graph tags and an emoji favicon
- Accessible: semantic HTML, keyboard focus styles, ARIA on tabs and menu, respects reduced-motion settings
- No frameworks and no build step: about 25 KB of HTML, CSS and JS

## Tech stack
HTML5, CSS3 (Grid, Flexbox, custom properties, animations), vanilla JavaScript. Hosted on Cloudflare Pages.

## Run locally
```bash
npx serve .
```
or just open `index.html` in a browser.

## Make it your own
- Change the business name, text and prices in `index.html` and the `MENU` object in `script.js`
- Set your WhatsApp number in `WHATSAPP_NUMBER` at the top of `script.js` (country code, no `+`)
- Change colours in the `:root` variables at the top of `styles.css`

## Deploy
Connected to Cloudflare Pages: every push to `main` deploys automatically. No build command, output directory `/`.

---
Built by **Mohd Faisal Ansari**. Need a website like this for your business? Get in touch through GitHub: [@ansari8110](https://github.com/ansari8110).

_The business, reviews and contact details are fictional demo content._
