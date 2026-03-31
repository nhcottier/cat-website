# Cat Lab

A warm, playful cat-themed website built with React + Vite. Browse live cat photos, explore 10,000 years of cat history on a visual timeline, ask AI to name any cat, and save your favourites.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up your API keys (see Environment Variables below)
cp .env.example .env

# 3. Start the dev server
npm run dev
# → http://localhost:5173
```

---

## Environment Variables

Create a `.env` file in the project root (it is gitignored):

```
VITE_CAT_API_KEY=your_cat_api_key_here
VITE_ANTHROPIC_API_KEY=your_anthropic_key_here
```

| Variable | Required | Where to get it |
|---|---|---|
| `VITE_ANTHROPIC_API_KEY` | Yes — for "Name This Cat" | https://console.anthropic.com |
| `VITE_CAT_API_KEY` | No — but recommended | https://thecatapi.com (free, no credit card) |

> **Without** `VITE_CAT_API_KEY`: The Cat API returns only 1 image per request instead of 12. A notice is shown in the Gallery UI.
>
> **Without** `VITE_ANTHROPIC_API_KEY`: The "Name This Cat" button will fail with an error.

> **Security note:** Both keys are embedded in the browser bundle at build time. This is acceptable for a personal/demo project. For a production deployment, proxy these calls through a server-side function.

---

## Architecture

```
src/
├── main.jsx                  React root + BrowserRouter
├── App.jsx                   Layout shell + Routes
├── index.css                 Design tokens (CSS custom properties) + global styles
│
├── pages/
│   ├── HomePage.jsx          Hero section + three feature cards
│   ├── HistoryPage.jsx       Visual timeline + Famous Cats section
│   ├── GalleryPage.jsx       Live cat photo grid + Load More
│   └── FavouritesPage.jsx    Saved cats from localStorage
│
├── components/
│   ├── Nav.jsx               Sticky top nav with active-tab highlighting and favourites badge
│   ├── CatCard.jsx           Image card with Name This Cat button + heart toggle
│   ├── TimelineItem.jsx      Single history event (scroll-triggered fade-in via IntersectionObserver)
│   ├── FeatureCard.jsx       Reusable home page feature card
│   └── LoadingSpinner.jsx    Inline spinner (light and dark variants)
│
├── hooks/
│   ├── useCatImages.js       Fetches + paginates cat images from The Cat API
│   ├── useFavourites.js      Reads/writes favourites array to localStorage
│   └── useNameCat.js         Calls Claude API and returns { name, personality }
│
├── services/
│   ├── catApi.js             Thin wrapper around The Cat API
│   └── claudeApi.js          Anthropic Messages API call with vision support
│
├── context/
│   └── FavouritesContext.jsx Provides { favourites, isFavourited, toggleFavourite } app-wide
│
└── data/
    └── historyData.js        Static array of 10 timeline events + 5 famous cats
```

---

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero banner + feature cards |
| `/history` | Cat History | Alternating left/right timeline, Famous Cats grid |
| `/gallery` | Gallery | Live photos from Cat API, Name This Cat, heart button |
| `/favourites` | My Favourites | Saved cats from localStorage |

---

## AI Naming — How It Works

1. User clicks "Name This Cat" on any gallery card
2. `useNameCat` hook calls `claudeApi.nameCat(imageUrl)`
3. `claudeApi.js` sends a POST to `https://api.anthropic.com/v1/messages` with:
   - Model: `claude-haiku-4-5-20251001`
   - A vision message containing the cat image URL (passed as `source.type: "url"` — no base64 needed)
   - The header `anthropic-dangerous-direct-browser-access: true` (required for browser-direct calls)
4. Response is parsed for `Name:` and `Personality:` lines
5. Name and personality appear inline on the card, animated in

---

## Favourites — localStorage Schema

Key: `catlab_favourites`

```json
[
  {
    "id": "string",
    "url": "https://cdn2.thecatapi.com/...",
    "width": 500,
    "height": 400,
    "savedAt": "2026-03-31T10:30:00.000Z",
    "aiName": "Sir Fluffington",
    "aiPersonality": "A distinguished gentleman who judges your life choices."
  }
]
```

`aiName` and `aiPersonality` are only present if the cat was named before being saved.

---

## Design System

All design tokens are CSS custom properties defined in `src/index.css`:

| Token | Value | Use |
|---|---|---|
| `--cream` | `#FDF6EC` | Page background |
| `--orange` | `#E8834A` | Primary action buttons |
| `--terracotta` | `#C4623A` | Active links, headings accent |
| `--gold` | `#D4A017` | Fun fact boxes, highlights |
| `--font-display` | Playfair Display | Headings, logo |
| `--font-body` | Inter | Body text, UI |

---

## Build & Deploy

```bash
npm run build    # outputs to dist/
npm run preview  # local preview of the build
```

For static hosting (Netlify, Vercel, GitHub Pages), all routes must redirect to `index.html`. For Netlify, add a `public/_redirects` file:

```
/* /index.html 200
```
