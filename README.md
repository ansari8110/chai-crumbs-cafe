# Chai & Crumbs Café – Landing Page

A fast, mobile-first landing page for a neighbourhood café. Built as a portfolio project to show the kind of website a small business (café, restaurant, salon, clinic, gym) can get in a few days.

### ▶️ [Try it live: chai-crumbs-cafe.pages.dev](https://chai-crumbs-cafe.pages.dev)

[![Chai & Crumbs home page](docs/screenshots/home.jpg)](https://chai-crumbs-cafe.pages.dev)

<table>
<tr><th>Menu tabs</th><th>On a phone</th></tr>
<tr>
<td><img src="docs/screenshots/menu.jpg" alt="Brunch menu tab" width="620"></td>
<td><img src="docs/screenshots/mobile.jpg" alt="Mobile layout" width="200"></td>
</tr>
</table>

## The problem it solves

Many local cafés only have a social media page, so customers can't quickly see the menu, the opening hours or a way to book.
This site answers all three on one page, and bookings arrive on WhatsApp, which the owner already uses. There is no booking software to buy or learn.

## Features
- Responsive layout that works on phones, tablets and desktops, with a mobile menu
- Menu with Drinks / Bakes / Brunch tabs, rendered from a simple JS data object
- Table booking form that validates input and opens WhatsApp with the booking message ready to send (no backend needed)
- Live "Open now / Closed" status based on Mumbai time
- Floating WhatsApp chat button, click-to-call and email links
- Embedded OpenStreetMap location
- SEO meta tags, Open Graph tags and an emoji favicon
- Accessible: semantic HTML, keyboard focus styles, ARIA on tabs and menu, respects reduced-motion settings
- No frameworks and no build step: about 25 KB of HTML, CSS and JS before compression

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
Built by **Mohd Faisal Ansari**. Full-stack and mobile developer in Jaipur, India, open to full-time roles and freelance work. Need a website like this for your business? Get in touch through GitHub: [@ansari8110](https://github.com/ansari8110).

_The business, reviews and contact details are fictional demo content._
