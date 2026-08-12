# Hustlers Agency — Website

Single-page marketing site for **Hustlers Agency**, a youth-driven brand & PR management agency based in Polokwane, Limpopo, South Africa.

Built with **React + Vite**, deployed on **Vercel**.

---

## Quick start

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

---

## How the enquiry form works

There is **no backend**. The contact form validates client-side and then opens a
[`wa.me`](https://wa.me) deep link with the enquiry pre-formatted as a WhatsApp message
addressed to `+27 67 931 2561`. The visitor taps send in WhatsApp and the enquiry
arrives as a normal chat.

This means:

- No server, database, form service or API keys to maintain.
- Nothing is stored on the site, so there is no visitor data to protect.
- Enquiries only arrive **once the visitor presses send in WhatsApp** — someone who
  abandons the WhatsApp screen is not captured anywhere.

If you later want every submission captured regardless, add a form backend
(Formspree, Web3Forms or a Vercel serverless function) alongside the WhatsApp hand-off.

---

## Changing content

Almost everything lives in one file: [`src/data/site.js`](src/data/site.js).

| What to change | Where |
| --- | --- |
| Phone / WhatsApp number | `contact.phoneDisplay`, `contact.phoneIntl`, `contact.whatsappNumber` |
| Instagram / YouTube links | `contact.instagramUrl`, `contact.youtubeUrl` |
| Services (titles, blurbs, bullets) | `services` |
| Dropdown options on the form | `serviceOptions` |
| Portfolio tiles | `portfolio` |
| "We work with" chips | `clientTypes` |
| Nav items | `navLinks` |

Hero and About copy sit in `src/components/Hero.jsx` and `src/components/About.jsx`.

### The phone number appears in three formats

All three are in `contact` and must stay in sync:

```js
phoneDisplay:    '067 931 2561'   // shown to humans
phoneIntl:       '+27679312561'   // used by tel: links
whatsappNumber:  '27679312561'    // used by wa.me (no "+", no spaces)
```

---

## Swapping the placeholder portfolio images

The nine tiles in the Work section are royalty-free stock photos from
[Unsplash](https://unsplash.com) (free to use commercially under the
[Unsplash licence](https://unsplash.com/license)), standing in until real client work
is supplied.

To replace one:

1. Drop the new image into `public/images/` (portrait, roughly 900×1100, JPG).
2. Point the matching entry in `portfolio` (in `src/data/site.js`) at the new filename
   and update its `category` and `title`.

Once real work replaces all of them, delete the placeholder notice at the bottom of
`src/components/Portfolio.jsx`.

---

## Brand assets

| File | Used for |
| --- | --- |
| `public/hustlers-agency-logo.png` | Header and footer logo |
| `public/favicon-16/32/48/512.png` | Browser favicons |
| `public/favicon-180.png` | Apple touch icon |

> **Note:** the supplied logo is only 150 × 150 px. It is rendered below native size so it
> stays crisp, but a higher-resolution export (or an SVG) would sharpen it on retina
> screens and is worth requesting from the client.

### Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--bg` | `#0B0F17` | Page background |
| `--primary` | `#8AA3DD` | Periwinkle accent |
| `--secondary` | `#5D6B85` | Slate blue-grey |
| `--text` | `#FFFFFF` | Body text |

Defined at the top of [`src/index.css`](src/index.css).

---

## Deploying to Vercel

The repo is already configured (`vercel.json` sets the framework, build command,
output directory and cache/security headers).

**Option A — GitHub (recommended, gives automatic deploys):**

1. Create an empty repo on GitHub.
2. `git remote add origin <your-repo-url>` then `git push -u origin main`.
3. In Vercel: **Add New → Project → Import** that repo. The settings auto-detect; just
   click **Deploy**.

Every later push to `main` redeploys automatically.

**Option B — Vercel CLI:**

```bash
npx vercel        # preview deployment
npx vercel --prod # production deployment
```

### Live

- Production: <https://hustlers-agency.vercel.app>
- Repository: <https://github.com/prometheusweb86-maker/hustlers-agency>

The Vercel project is linked to the GitHub repo, so **every push to `main` redeploys
automatically**.

### When the custom domain is connected

Add the domain in Vercel (Project → Settings → Domains), then update the three
absolute URLs in `index.html` — `canonical`, `og:url` and `og:image` — to the new
domain. Link previews on WhatsApp and Instagram read those absolute URLs and will keep
pointing at the `.vercel.app` address until they are changed.

The share image itself is `public/og-image.jpg` (1200 × 630).

---

## Project structure

```
public/
  images/            portfolio + about photography
  hustlers-agency-logo.png
  favicon-*.png
src/
  components/        Header, Hero, About, Services, Portfolio, Contact, Footer,
                     FloatingActions, Icons
  hooks/useReveal.jsx  scroll-reveal animation (respects prefers-reduced-motion)
  data/site.js       all content and contact details
  index.css          design system + every component style
  App.jsx
  main.jsx
```

---

Website by [Prometheus Digital](https://www.prometheusdigital.co.za).
