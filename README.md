# Portfolio — Neo Brutalist × High-End Tech

Kompletne portfolio SPA w stylu Neo-Brutalizmu zbudowane na Next.js 14+ z App Router.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (warianty, spring, scroll-triggered)
- **Icons**: Lucide React + custom SVG
- **Fonts**: Syne (nagłówki) + JetBrains Mono (body)

## Szybki Start

```bash
# 1. Zainstaluj zależności
npm install

# 2. Uruchom dev server
npm run dev

# 3. Otwórz http://localhost:3000
```

## Struktura

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout + fonty + metadata
│   ├── page.tsx          # Główna strona (SPA)
│   └── globals.css       # Zmienne CSS, grain overlay, scrollbar
├── components/
│   ├── CustomCursor.tsx  # Kursor z efektem difference + trail
│   ├── Hero.tsx          # Hero z animacją tekstu + mouse parallax
│   ├── StatsBanner.tsx   # Marquee ticker
│   ├── Portfolio.tsx     # Bento grid — Youniqbiker case study
│   ├── Services.tsx      # Brutalist cards [01][02][03]
│   ├── About.tsx         # O mnie + Terminal widget
│   ├── Contact.tsx       # Sekcja kontaktowa
│   └── Dock.tsx          # macOS-style magnetic dock
├── package.json
├── tailwind.config.js
├── next.config.js
└── postcss.config.js
```

## Personalizacja

### Dodaj projekty do portfolio
W `components/Portfolio.tsx` — duplikuj strukturę bento grid.


### Deployment (Vercel)
```bash
npm run build
# Lub połącz repo z Vercel — auto-deploy
```

## Funkcjonalności

| Feature | Status |
|---------|--------|
| Custom cursor z difference blend | ✅ |
| Cursor trail (6 punktów) | ✅ |
| Hero staggered text animation | ✅ |
| Mouse parallax gradient | ✅ |
| Stats marquee banner | ✅ |
| Bento grid portfolio | ✅ |
| Brutalist service cards | ✅ |
| Terminal scan widget | ✅ |
| macOS magnetic dock | ✅ |
| Scroll reveal animations | ✅ |
| Grain texture overlay | ✅ |
| Glassmorphism dock | ✅ |
| next/font optimization | ✅ |
| SEO metadata | ✅ |
