# ACME Financial Dashboard

![Next.js](https://img.shields.io/badge/Next.js-App_Router-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

My implementation of the **ACME financial dashboard**, a full-stack web app I built by following the official [Next.js App Router course](https://nextjs.org/learn/dashboard-app) by Vercel. I made it for the Web Development 2 – Full Stack course at Laurea University of Applied Sciences.

## Project Info

The app is a dashboard for a small (made-up) company called ACME. It gives them one place to see their finances and manage their customers' invoices. Only logged-in users can see the dashboard.

The course starts from a starter template, and each chapter adds one new part: styling, routing, the database, data fetching, forms, error handling, accessibility, login and metadata. I worked through the chapters one by one, connected my own database using Supabase and deployed my own version to Vercel.

![ACME dashboard on desktop and mobile](public/hero-desktop.png)

## Links

| | |
|---|---|
| Live app | https://nextjs-dashboard-nine-gamma-51.vercel.app |
| GitHub repository | https://github.com/LawinKh/nextjs-dashboard |
| Course | https://nextjs.org/learn/dashboard-app |
| Demo video | *coming soon* |

**Demo login:** `user@nextmail.com` / `123456` (the course's sample user from the seed data).

## Features

- Public home page and a login page
- Protected dashboard with summary cards, a revenue chart and the latest invoices
- Invoices page with search and pagination (saved in the URL)
- Create, edit and delete invoices, with form validation
- Error page and a 404 page for invoices that don't exist
- Page titles and a preview image for sharing links

## Environment

- **Framework:** Next.js with the App Router (React, TypeScript)
- **Styling:** Tailwind CSS (plus a CSS Module and `clsx`)
- **Database:** PostgreSQL on Supabase
- **Login:** NextAuth.js (Auth.js) with hashed passwords (bcrypt)
- **Validation:** Zod
- **Hosting:** Vercel, which deploys automatically on every push to GitHub
- **Tools:** Node.js, pnpm, Git, ESLint

## Getting Started

You need **Node.js**, **pnpm** and a **PostgreSQL database** (I used Supabase through Vercel's Storage tab).

```bash
git clone https://github.com/LawinKh/nextjs-dashboard.git
cd nextjs-dashboard
pnpm install
```

Copy `.env.example` to `.env` and fill in these values (never commit `.env`):

| Variable | What it is |
|---|---|
| `POSTGRES_URL` | Connection string for the database |
| `AUTH_SECRET` | Random secret that NextAuth uses to encrypt the login session |
| `AUTH_URL` | The auth address when running locally (`http://localhost:3000/api/auth`) |

Then start the app and add the sample data:

```bash
pnpm dev
```

Open http://localhost:3000, and visit http://localhost:3000/seed **once** to fill the database.

| Script | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the app for production |
| `pnpm start` | Runs the production build |
| `pnpm lint` | Checks the code with ESLint |

## Project Structure

```
app/
├── dashboard/        # Protected pages: overview, invoices, customers
├── lib/              # Database queries (data.ts) and Server Actions (actions.ts)
├── login/            # Login page
├── ui/               # UI components (cards, tables, forms, ...)
├── seed/             # Route that fills the database with sample data
└── layout.tsx        # Root layout and page metadata
auth.ts, auth.config.ts, proxy.ts   # Login and route protection
public/               # Images
```

## Implementation Summary

| Chapters | What I built |
|---|---|
| 1–5 | Project setup, global styles with Tailwind, fonts and images, pages and a shared dashboard layout, navigation with active links |
| 6–8 | Deployed to Vercel, connected and seeded a PostgreSQL database, fetched the dashboard data in Server Components |
| 9 | Streaming: loading skeletons and `Suspense`, so slow parts don't block the page |
| 10 | Search and pagination using the URL |
| 11 | Create, edit and delete invoices with Server Actions |
| 12 | Error handling with `try/catch`, `error.tsx` and a 404 page |
| 13 | Form validation with Zod and accessible error messages, ESLint accessibility checks |
| 14 | Login and route protection with NextAuth.js |
| 15 | Metadata: page titles, favicon and Open Graph image |

**Things I did differently from the course:**
- I used **Supabase** instead of Neon for the database. Supabase's connection pooler needs `prepare: false` in every database connection, otherwise queries fail.
- I set `metadataBase` to my own Vercel address, so link previews point to my deployment.

## Acknowledgements

This project started from the **Next.js App Router Course starter template**, which contains the starting code for the dashboard application ([vercel/next-learn](https://github.com/vercel/next-learn), MIT licence). For more information, see the [course curriculum](https://nextjs.org/learn) on the Next.js website.

**Course:** [Next.js App Router Course](https://nextjs.org/learn/dashboard-app)

Made by **Lawin Khalil**, December 2026.
