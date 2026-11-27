# BytNext

**Software. Proxies. Intelligence.** BytNext is a one-stop technology partner: custom software, infrastructure (VPS, dedicated servers, proxies), and applied AI / machine learning, delivered by one team from idea to deployment.

This repository contains the BytNext marketing website and its supporting API.

## What the site does

The website introduces BytNext's services, builds trust with visitors, and turns interest into enquiries.

### Home page (`/`)

| Section | Purpose |
| --- | --- |
| **Hero** | Headline offer — VPS, proxies, dedicated servers, custom software and AI / ML — with animated stats (satisfied clients, reviews, solutions provided) and quick links to services and proxy plans. |
| **The BytNext Advantage** | "One partner. From idea to deployment." — explains the full-stack offer: build software, host it, and launch and scale it with one team. |
| **01 / Software Solutions** | Custom software and applications, illustrated with an interactive fintech dashboard demo (on a phone mock-up). |
| **02 / Proxy Access** | Residential and datacenter proxies for legitimate workflows: market research, ad verification and public-web data collection. |
| **03 / AI & Machine Learning** | How BytNext turns business knowledge (documents, data, systems) into AI agents, ML models and automated workflows with measurable goals. |
| **04 / Our Approach** | The delivery process — one team from first conversation to launch and beyond. |
| **Social proof** | Logos of companies BytNext has worked with, plus client reviews and testimonials. |
| **05 / Start a Conversation** | Contact form: visitors pick a service (software, VPS / servers, proxies, AI / ML, other) and describe their project. Submitting opens their email app with the message ready to send to hello@bytnext.com. |
| **Footer** | Service links, social links and a newsletter sign-up. |

### Other pages

- **`/blog`** — the BytNext Journal. A placeholder for upcoming guides and updates.
- **`/sign-in`** — a dedicated page for signing in or creating an account (the same form also opens as a modal from the **Sign in** link in the header).

### User accounts

Visitors can create a BytNext account and sign in:

- **Email and password** — fully working. Sign up with name, email and password (minimum 8 characters), then sign in and out. Once signed in, the header greets the user by name.
- **Google and Apple** — buttons are in place but not connected yet.

Passwords are hashed with scrypt, and sessions are kept in a secure, HTTP-only cookie valid for 7 days. Users are currently stored in a JSON file (`apps/api/data/users.json`); this should be replaced with a database before going to production.

## Tech stack

```text
apps/
  web/  Next.js (App Router) + React + Tailwind CSS — the website (port 3000)
  api/  Express + TypeScript — the API (port 4000)
```

### API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| POST | `/api/auth/signup` | Create an account (`name`, `email`, `password`) and sign in |
| POST | `/api/auth/login` | Sign in (`email`, `password`) |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Return the signed-in user, or `401` |

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The API runs at [http://localhost:4000](http://localhost:4000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the website and API together |
| `npm run dev:web` | Start only the website |
| `npm run dev:api` | Start only the API |
| `npm run build` | Build both apps |
| `npm run start` | Start both production servers |

### Environment variables

| Variable | Used by | Default | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | web | `http://localhost:4000` | Where the website finds the API |
| `PORT` | api | `4000` | API port |
| `WEB_ORIGIN` | api | `http://localhost:3000` | Website origin allowed by CORS |
| `SESSION_SECRET` | api | dev-only value | **Required in production.** Use a long random string. |
| `USERS_FILE` | api | `apps/api/data/users.json` | Where user accounts are stored |
