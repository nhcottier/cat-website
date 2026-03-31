# Cat Lab

A warm, playful cat-themed web app built with React and Vite. Browse live cat photos by breed, let AI dream up names and personalities, save your favourites, and explore 10,000 years of feline history on an animated timeline.

---

## Features

- **Cat Gallery** — Live photos from [The Cat API](https://thecatapi.com), loaded in pages of 12. A warm gradient background and shimmer loading skeletons greet you while images arrive.
- **Breed filter** — A dropdown lets you narrow the gallery to any of ~67 recognised breeds. The filter fetches breeds on page load, passes the selection through to the API, and resets the grid automatically when you switch breeds.
- **Hover-reveal cards** — Each card keeps a clean face until you hover: a gradient overlay fades in, the image zooms slightly, and the action buttons slide up into view.
- **AI cat naming** — Click "Name This Cat" on any card to send the photo to Claude. The model returns a creative name and a one-sentence personality description that appears inline on the card.
- **Favourites** — Heart any cat to save it to localStorage. Saved cats retain their AI name and personality if they had one. A live badge on the nav link shows your current count.
- **Cat History timeline** — An alternating left/right timeline of 10 key moments in cat history, plus a Famous Cats grid. Each item fades in as you scroll.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
#    Create a .env file in the project root (see Environment Variables below)

# 3. Start the development server
npm run dev
# → http://localhost:5173
```

---

## Environment Variables

Create a `.env` file in the project root with the following keys:

```
VITE_CAT_API_KEY=your_cat_api_key_here
VITE_ANTHROPIC_API_KEY=your_anthropic_key_here
```

| Variable | Required | Purpose | Where to get it |
|---|---|---|---|
| `VITE_ANTHROPIC_API_KEY` | Yes | Powers "Name This Cat" AI naming | [console.anthropic.com](https://console.anthropic.com) |
| `VITE_CAT_API_KEY` | Recommended | Unlocks 12 images per request (1 without it) | [thecatapi.com](https://thecatapi.com) — free, no credit card |

Without `VITE_CAT_API_KEY` the gallery still works, but the API returns only one image per request. A notice is shown in the gallery UI when the key is absent.

Without `VITE_ANTHROPIC_API_KEY` the "Name This Cat" button will error immediately.

> **Security note:** Both keys are embedded in the browser bundle at build time. This is fine for personal or demo use. For a production deployment, proxy these calls through a server-side function.

---

## Architecture

```
src/
├── main.jsx                  React root — mounts App inside BrowserRouter
├── App.jsx                   Route table + FavouritesProvider shell
├── index.css                 Design tokens (CSS custom properties) and global utilities
│
├── pages/
│   ├── HomePage.jsx          Hero section + three feature cards
│   ├── HistoryPage.jsx       Scrolling timeline + Famous Cats grid
│   ├── GalleryPage.jsx       Photo grid with breed filter, skeletons, Load More
│   └── FavouritesPage.jsx    Saved cats pulled from localStorage
│
├── components/
│   ├── Nav.jsx               Sticky nav with active-link highlighting and favourites badge
│   ├── CatCard.jsx           Photo card with hover overlay, AI naming, and heart toggle
│   ├── TimelineItem.jsx      Single history event with scroll-triggered fade-in
│   ├── FeatureCard.jsx       Reusable home page feature card
│   └── LoadingSpinner.jsx    Inline spinner (light and dark variants)
│
├── hooks/
│   ├── useCatImages.js       Fetches and paginates cat images; accepts a breedId filter
│   ├── useFavourites.js      Reads and writes the favourites array to localStorage
│   └── useNameCat.js         Calls claudeApi and returns { name, personality }
│
├── services/
│   ├── catApi.js             Thin wrapper around The Cat API (fetchCats + fetchBreeds)
│   └── claudeApi.js          Anthropic Messages API call with vision support
│
├── context/
│   └── FavouritesContext.jsx Provides { favourites, isFavourited, toggleFavourite } app-wide
│
└── data/
    └── historyData.js        Static array of 10 timeline events and 5 famous cats
```

Each page and component has a co-located CSS file (e.g. `GalleryPage.css` alongside `GalleryPage.jsx`). Global design tokens and utility classes live in `src/index.css`.

The app has three runtime dependencies: `react`, `react-dom`, and `react-router-dom`. No state management library is used — context covers the one piece of truly shared state (favourites), and everything else is local component or hook state.

---

## Pages

| Route | Page | What it does |
|---|---|---|
| `/` | Home | Hero banner with a live "Cat of the Day" card, plus three feature cards linking to the other pages |
| `/history` | Cat History | Alternating left/right timeline of 10 events from ancient Egypt to today; Famous Cats section below |
| `/gallery` | Gallery | Live photo grid with breed filter dropdown, shimmer skeletons, hover-reveal cards, AI naming, and Load More |
| `/favourites` | My Favourites | All hearts you've saved, with their AI name and save date if available |

---

## How the Breed Filter Works

1. `GalleryPage` calls `fetchBreeds()` once on mount. This hits `https://api.thecatapi.com/v1/breeds` and returns all ~67 breeds sorted alphabetically.
2. The breeds populate a `<select>` dropdown. Selecting a breed sets `selectedBreed` state (a breed ID string such as `"abys"`).
3. `selectedBreed` is passed to `useCatImages(12, selectedBreed)`. Whenever it changes, the hook resets `page` to 0, clears the current image list, and shows the shimmer skeleton grid again before fetching.
4. Inside `useCatImages`, the `breedId` is forwarded to `fetchCats(limit, page, breedId)` in `catApi.js`, which appends `&breed_ids=<id>` to the Cat API search URL.
5. When a breed is active, the Cat API includes breed metadata on each returned image object. `CatCard` reads `cat.breeds[0].name` and renders a small gold breed tag below the photo.
6. A "Clear" button resets `selectedBreed` to `''`, which removes the filter and returns to the full random feed.

If the breed list fails to load (network error, etc.), the dropdown is hidden and the gallery continues to work unfiltered.

---

## How AI Naming Works

1. The user clicks "Name This Cat" on any gallery or favourites card.
2. `CatCard` calls `getName(cat.url)` from the `useNameCat` hook.
3. `useNameCat` delegates to `claudeApi.nameCat(imageUrl)`, which POSTs to `https://api.anthropic.com/v1/messages` using:
   - Model: `claude-haiku-4-5-20251001`
   - A vision message with the image URL as `source.type: "url"` — no base64 encoding required
   - The header `anthropic-dangerous-direct-browser-access: true`, which is required for browser-direct calls to the Anthropic API
   - A prompt asking for a name and a one-sentence personality in a specific `Name: ... / Personality: ...` format
4. The response is parsed with two regex matches. If parsing fails for any reason, the name falls back to `"Mystery Cat"`.
5. The name and personality are stored in the hook's local state and displayed inline on the card. If the cat is then hearted, the name is saved to localStorage alongside it.

---

## Design System

All design tokens are CSS custom properties defined in `src/index.css`. Every component and page CSS file uses these tokens rather than hardcoded values.

### Key colour tokens

| Token | Value | Use |
|---|---|---|
| `--cream` | `#FDF6EC` | Page background base |
| `--orange` | `#E8834A` | Primary action buttons |
| `--terracotta` | `#C4623A` | Active nav links, heading accents |
| `--gold` | `#D4A017` | Breed tags, timeline highlights, fun-fact boxes |
| `--brown` | `#6B3A2A` | Body text on light backgrounds |
| `--text-dark` | `#2C1810` | Primary text |

### Typography

| Token | Font | Use |
|---|---|---|
| `--font-display` | Playfair Display (700, 800) | Headings, logo |
| `--font-body` | Inter (400, 500, 600) | Body text, buttons, UI labels |

### Other token groups

- **Shadows:** `--shadow-xs` through `--shadow-lg` — four levels used for card depth and hover lift
- **Radii:** `--radius-xs` (4px) through `--radius-full` (9999px)
- **Spacing:** `--space-1` (4px) through `--space-20` (80px) on a custom scale
- **Transitions:** `--transition-fast` (0.15s), `--transition-base` (0.25s), `--transition-slow` (0.4s)

---

## Build and Deploy

```bash
npm run build    # Outputs to dist/
npm run preview  # Local preview of the production build
```

The output is a standard static SPA. For hosts like Netlify or Vercel, all routes must redirect to `index.html`. On Netlify, create a `public/_redirects` file:

```
/* /index.html 200
```

Remember to set `VITE_CAT_API_KEY` and `VITE_ANTHROPIC_API_KEY` as environment variables in your hosting dashboard — they will be baked into the bundle at build time.
