# WasteZero Bangladesh

**An AI-assisted waste management web app: report waste with one photo, get it collected, and earn points.**

### 🌐 Live demo: [wastezerobd.vercel.app](https://wastezerobd.vercel.app)

![Landing page](docs/screenshots/landing-hero.jpg)

## Contents

- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [How the main flows work](#how-the-main-flows-work)
- [Database](#database)
- [API routes](#api-routes)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Deployment](#deployment)
- [Known limitations](#known-limitations)

---

## Screenshots

Taken from the live site. Most pages are shown logged out.

### Landing page

#### How it works

![How it works](docs/screenshots/landing-how-it-works.jpg)

The loop in three steps: one person **snaps and reports** waste, a collector **picks it up**, and **both earn** points.

#### Features

![Features](docs/screenshots/landing-features.jpg)

A grid of the platform's tools: AI reporting, collection tasks, certificates and doorstep pickup, plus rewards, recycling AI and the marketplace.

#### Community impact

![Community impact](docs/screenshots/landing-impact.jpg)

Totals read from the database through `/user/api/stats`: waste reported, reports, verified cleanups, members, points and an estimated CO₂ saving.

---

### Dashboard

![Dashboard](docs/screenshots/dashboard.jpg)

The app home, with a collapsible sidebar, the point balance, notifications, login and live community totals.

![Dashboard shortcuts and latest reports](docs/screenshots/dashboard-impact.jpg)

Shortcuts to each tool, a summary of how points are earned, and the latest reports waiting for a collector.

---

### Report waste

![Report waste](docs/screenshots/report.jpg)

Upload a photo, let Gemini identify the **waste type and quantity**, then pin the spot on an OpenStreetMap map by searching, using your location or clicking. Submitting earns **10 points**.

---

### Collect waste

![Collection tasks](docs/screenshots/collect.jpg)

Reported spots with their status (**Pending → In progress → Verified**), searchable by area. A collector uploads a photo, the AI checks it against the report, and a successful check earns **10–59 points**.

---

### Residential pickup

![Residential pickup](docs/screenshots/residential.jpg)

Households send a location and photo. An admin assigns a cleaner, and the resident is notified to confirm and pay.

---

### Rewards

![Rewards](docs/screenshots/rewards.jpg)

Point balance, earned and spent totals, transaction history and the rewards that points can be exchanged for.

---

### Leaderboard

![Leaderboard](docs/screenshots/leaderboard.jpg)

Members ranked by points, with a podium for the top three.

---

### Certificate

![Certificate questions](docs/screenshots/certificate.jpg)

Answer five environmental questions, wait for admin review, pay the fee (demo payment) and download the certificate as a PDF.

---

### Marketplace

![Buy recyclables](docs/screenshots/market-buy.jpg)

Buyers browse sorted materials, filter by category, search and add listings to a cart.

![Sell waste](docs/screenshots/market-sell.jpg)

Sellers create a listing with a photo and price, with a live preview of the card.

---

### Recycling AI

![Recycling assistant](docs/screenshots/recycling-ai.jpg)

Upload or capture a photo of an item to get a recycling method, drop-off guidance, environmental impact and practical tips, downloadable as a PDF.

---

### Zero, the chat assistant

![Chat assistant](docs/screenshots/chat.jpg)

A floating assistant, powered by Gemini, that answers questions about the app and recycling. If the AI service is unavailable, it falls back to prepared answers.

---

### On a phone

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-landing.jpg" alt="Landing page on a phone" width="250"></td>
    <td align="center"><img src="docs/screenshots/mobile-dashboard.jpg" alt="Dashboard on a phone" width="250"></td>
    <td align="center"><img src="docs/screenshots/mobile-market.jpg" alt="Marketplace on a phone" width="250"></td>
  </tr>
  <tr>
    <td align="center">Landing page</td>
    <td align="center">Dashboard</td>
    <td align="center">Marketplace</td>
  </tr>
</table>

The layout adapts from phones to large desktop monitors.

---

## Architecture

One Next.js application serves both the interface and the backend.

```mermaid
flowchart LR
    U[Browser<br/>React UI] -->|pages| N[Next.js on Vercel]
    U -->|server actions| N
    U -->|API routes| N
    U -->|email and social login| W[Web3Auth]
    U -->|map tiles and address search| O[OpenStreetMap]
    N -->|Drizzle ORM| D[(Neon PostgreSQL)]
    N -->|photo analysis and chat| G[Google Gemini]
```

- **Server actions** (`utils/db/actions.ts`) handle most database reads and writes, so database code stays on the server.
- **API routes** (`app/user/api`) handle AI calls, uploads, payments, notifications and admin tasks.
- **Photos** are resized in the browser, then stored in the database and served from `/user/api/uploads/[name]`.
- The server functions run in Singapore (`sin1`), close to the database.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 18, TypeScript |
| Styling and UI | Tailwind CSS 3, Radix UI, Lucide icons |
| Admin panel | Material UI, Nivo charts, FullCalendar |
| Database | Neon serverless PostgreSQL, Drizzle ORM |
| Authentication | Web3Auth (Sapphire Devnet) |
| AI | Google Gemini API |
| Maps | Leaflet, OpenStreetMap, leaflet-geosearch |
| PDF | jsPDF |
| Payments | Demo payment screen; no money is charged |
| Hosting | Vercel |

## How the main flows work

### Report and collect

```mermaid
sequenceDiagram
    actor R as Reporter
    participant App
    participant AI as Gemini
    participant DB as Database
    actor C as Collector

    R->>App: Upload photo
    App->>AI: Identify type and quantity
    AI-->>App: Result
    R->>App: Pin location and submit
    App->>DB: Save report, add 10 points
    C->>App: Start collection
    App->>DB: Mark in progress
    C->>App: Upload verification photo
    App->>AI: Compare with the report
    AI-->>App: Match and confidence
    App->>DB: Mark verified, add reward points
```

A collection is accepted when the waste type and quantity both match and the confidence is above 0.7.

### Sign-in

Web3Auth handles email and social login. The app identifies each member by email address and creates a user record on first login.

## Database

17 tables are defined in [`utils/db/schema.ts`](my-app/utils/db/schema.ts).

| Area | Tables |
| --- | --- |
| Members and points | `users`, `rewards`, `transactions`, `notifications` |
| Waste | `reports`, `collected_wastes` |
| Residential pickup | `residential_services`, `cleaners` |
| Marketplace | `waste_listings`, `cart`, `marketplace_orders`, `buy_requests` |
| Certificates and payments | `certificates`, `certificate_reviews`, `payments` |
| Files | `uploads`, `images` |

## API routes

All paths start with `/user/api`.

| Route | Method | Purpose |
| --- | --- | --- |
| `/ai` | POST | Identify, verify or recommend from a photo |
| `/chat` | POST | Chat assistant replies |
| `/stats` | GET | Community totals |
| `/uploads` | POST | Save a photo |
| `/uploads/[name]` | GET | Serve a saved photo |
| `/users` | POST | Create or fetch a user at login |
| `/getNotifications` | GET | A member's notifications |
| `/market/buy` | GET | Marketplace listings |
| `/market/sell` | POST | Create a listing |
| `/residential/request` | POST | Request a home pickup |
| `/residential/cleaners` | GET | List cleaners |
| `/residential/status` | PATCH | Update a pickup's status |
| `/assignCleaner` | POST | Assign a cleaner to a request |
| `/certificates/submit` | POST | Submit certificate answers |
| `/certificates/review` | POST | Approve or reject answers |
| `/payment` | POST | Record a demo payment |
| `/transactions` | GET | Payment records |

## Project structure

```
WasteZeroBD/
├── docs/screenshots/        # Images used in this README
└── my-app/
    ├── app/
    │   ├── landing/         # Public landing page
    │   ├── user/            # Member pages
    │   │   └── api/         # API routes
    │   └── admin/           # Admin panel
    ├── components/          # Shared UI (header, sidebar, chat, map)
    ├── utils/
    │   ├── db/              # Schema, connection and server actions
    │   ├── ai.ts            # Photo analysis client
    │   └── uploadImage.ts   # Photo upload client
    ├── lib/                 # Small helpers and fonts
    └── public/              # Illustrations and icons
```

## Run it locally

**Requirements:** Node.js 22, a Neon (PostgreSQL) database, a Web3Auth project on Sapphire Devnet and a Gemini API key.

```bash
git clone https://github.com/Siyam-Bhuiyan/WasteZeroBD.git
cd WasteZeroBD/my-app
npm install
```

Create `my-app/.env`:

```env
DATABASE_URL=your_neon_connection_string
APP_GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
NEXT_PUBLIC_WEB3AUTH_CLIENT_ID=your_web3auth_client_id
STRIPE_SECRET_KEY=your_stripe_test_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_test_publishable_key
```

Add `http://localhost:3000` to your Web3Auth project's allowed domains. For a new, empty database, create the tables, then start the app:

```bash
npm run db:push
npm run dev
```

Open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run db:push` | Apply the schema to the database |
| `npm run db:studio` | Browse the database |

## Deployment

The app is hosted on Vercel.

1. Add the variables from `.env` in **Vercel → Settings → Environment Variables**.
2. Add your live address to the Web3Auth project's allowed domains.
3. Deploy from the `my-app` folder:

```bash
npx vercel --prod
```

## Known limitations

- This is a university project. Payments are simulated.
- Web3Auth runs on its Devnet (testing) network.
- If the AI service is unavailable, photo analysis returns a sample answer and the app says so.
- The admin panel and several API routes do not yet check who is calling them, so the app is not ready for real user data.

## Contributing

1. Fork the repository.
2. Create a branch: `git checkout -b feature-name`
3. Commit your changes and open a pull request.

## Contact

- **Email:** [bhuiyansiyam294@gmail.com](mailto:bhuiyansiyam294@gmail.com)
- **GitHub:** [Siyam-Bhuiyan](https://github.com/Siyam-Bhuiyan)
