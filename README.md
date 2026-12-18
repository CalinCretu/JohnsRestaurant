# John's Restaurant — Todi

Website for a restaurant in Todi (Umbria), live at **[johnpatersontodi.com](https://johnpatersontodi.com)**.
I designed and built it myself in 2024 and I still maintain it: the restaurant's menu and wine list are updated regularly.

## What it does
- Home page with the restaurant's story, guest reviews and photo sliders
- **Menu**, **special menus** and **wine & drinks list**, loaded from JSON files so they can be updated without touching the code
- Cooking-school page, contacts and opening hours
- **Multilingual** (vue-i18n) and fully responsive
- Installable as an app (**PWA**) and optimised images (a script with *sharp* resizes and compresses them before the build)

## Built with
Vue 3 · Vite · Vue Router · vue-i18n · SCSS · Swiper · AOS · vite-plugin-pwa · hosted on Netlify (with a copy on Vercel)

## Run it locally
```bash
npm install
npm run dev              # development server
npm run optimize-images  # resize and compress the images
npm run build            # production build
```
