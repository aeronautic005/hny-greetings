# Happy New Year 2027 — Greetings for Fio

A custom, pastel-pink **Hello Kitty–themed** Happy New Year 2027 greeting website built with pure HTML, CSS, and Vanilla JavaScript. Designed as a thoughtful, interactive digital scrapbook celebrating every month of 2026 and welcoming 2027 together.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## Screenshots

### Opening Envelope Surprise
![Opening Envelope](screenshots/envelope.png)

### Hero & New Year Countdown
![Hero Section](screenshots/hero.png)

### 12 Months of 2026 — Photo Scrapbook
![2026 Memories Gallery](screenshots/memories.png)

### Love Letter & Drifting Bonus Photo Ribbons
![Love Letter Section](screenshots/letter.png)

### Interactive 2027 Wishes Flip Cards
![2027 Wishes Flip Cards](screenshots/wishes.png)

---

## Features

- **Interactive Opening Envelope**: A peeking Hello Kitty–inspired SVG mascot over a bow-sealed pink envelope that opens with a burst of pink and gold heart fireworks.
- **Hero & Live Midnight Countdown**: Pastel-pink polka-dot aesthetic with custom SVG bows, floating background hearts/dots, and a live countdown to 2027 that automatically switches into a celebration banner + fireworks show at 12:00 AM.
- **12-Month 2026 Memory Gallery**: Organized from January through December with quick month filter tabs, auto-balanced responsive photo grids, proper framing for vertical photobooth strips, and a full-screen lightbox viewer with keyboard navigation.
- **Heartfelt Love Letter & Bonus Photo Ribbons**: A clean pastel stationery letter card signed with a handwritten signature, framed above and below by two continuously drifting captionless photo ribbons (pauses on hover, tap any photo to zoom).
- **Interactive 2027 Wishes**: Six 3D flip cards in a balanced 3×2 grid revealing personal wishes and promises for 2027.
- **Virtual Hug & Kiss Counter + Fireworks Canvas**: Lightweight HTML5 Canvas particle engine that launches pink/gold heart fireworks on demand.
- **Mobile-First Responsive Design**: Looks clean and organized across desktop, tablet, and mobile screens.

---

## Tech Stack

- **HTML5** — Semantic layout and custom inline SVG illustrations
- **CSS3** — Custom properties, responsive CSS Grid/Flexbox, 3D card flips, infinite marquee animations
- **Vanilla JavaScript** — Data-driven rendering, live countdown timer, lightbox modal, scroll reveal, and HTML5 Canvas fireworks
- **Google Fonts** — `Fredoka` and `Quicksand`

No frameworks or build tools required.

---

## Project Structure

```text
hny-greetings/
├── index.html          # Main page structure and inline SVG mascots/bows
├── styles.css          # Hello Kitty pastel-pink theme, animations & responsive layout
├── data.js             # Central config for letter, wishes, monthly photos & bonus photos
├── script.js           # Interactive envelope, countdown, gallery, lightbox & fireworks
├── images/             # Monthly photos (jan..dec), bonus photos (extra-1..14) & signature
├── screenshots/        # Preview screenshots used in this README
└── README.md
```

---

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/aeronautic005/hny-greetings.git
   cd hny-greetings
   ```
2. Open `index.html` directly in your browser, or run a quick local static server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Or using Node.js
   npx serve .
   ```
3. Visit `http://localhost:8000`.

---

## Customization

All personal content is centralized in `data.js`:

- **Recipient & Countdown**: Edit `recipientName`, `petName`, `senderName`, and `newYearTarget`.
- **Love Letter**: Update `letter.salutation`, `letter.paragraphs`, `letter.signOff`, and `letter.signature`.
- **2027 Wishes**: Edit the `wishes` array to customize the flip card titles and messages.
- **Photos**: Add images inside `images/` and update `months` (January–December) or `bonusPhotos` in `data.js`. Set `fit: "contain"` on tall vertical photobooth strips so they display without cropping.

---

## Deployment

### Vercel (Recommended)
1. Go to [vercel.com/new](https://vercel.com/new) and import the `hny-greetings` repository.
2. Keep **Framework Preset** as `Other` and **Root Directory** as `./`.
3. Click **Deploy** — every push to `main` automatically redeploys.

### GitHub Pages
1. Open **Settings → Pages** in the repository.
2. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.

---

Made with love for **Fio** by **Kiel**.
