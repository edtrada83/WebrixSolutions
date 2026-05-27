# Webrix Solutions

A full-stack professional business website and admin dashboard for Webrix Solutions. This project includes a modern React + Vite frontend and a secure Node.js + Express backend with PostgreSQL, Stripe payments, JWT authentication, and email notifications.

## Features

- Premium SaaS-style homepage with animations and glassmorphism
- Services, portfolio, booking, contact, and about pages
- Admin dashboard with protected routes
- Custom booking system with Stripe deposit checkout
- JWT authentication, secure API routes, and environment variables
- Nodemailer email confirmations and admin notifications
- Mobile-first responsive design with dark mode support

## Tech Stack

- Frontend: React, Vite, TypeScript, TailwindCSS, Framer Motion, React Router
- Backend: Node.js, Express, TypeScript, PostgreSQL, Stripe, Nodemailer
- Database: PostgreSQL (Supabase or Neon recommended)
- Deployment: Vercel frontend, Render/Railway backend

## Repository Structure

- `frontend/` - React application
- `backend/` - Express API server
- `sql/` - PostgreSQL schema and seed scripts

## Get Started

### 1. Set up the database

Create a PostgreSQL database and run the schema in `sql/schema.sql`.

### 2. Configure environment variables

Copy `.env.example` to `backend/.env` and fill in required values.

### 3. Install dependencies

```bash
cd backend
npm install
cd ../frontend
npm install
```

### 4. Run locally

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

### 5. Deploy

- Frontend: Deploy `frontend` to Vercel or GitHub Pages
- Backend: Deploy `backend` to Render or Railway
- Database: Use Supabase or Neon for PostgreSQL

### GitHub Pages Frontend Hosting

The frontend can be deployed as a static site to GitHub Pages. This is ideal for the website landing pages and public marketing site.

The backend API cannot be hosted on GitHub Pages, so you should deploy the backend separately on Render, Railway, or a similar provider.

To complete the GitHub Pages deployment:

1. Create a repository on GitHub named `WebrixSolutions`.
2. Push the `WebrixSolutions` project to GitHub.
3. Ensure the repository default branch is `main` (or `master`).
4. The workflow in `.github/workflows/deploy-frontend.yml` will automatically build the frontend and deploy `frontend/dist` to GitHub Pages whenever you push to `main`.
5. After the workflow finishes, your public website will be available at:
   `https://<your-github-username>.github.io/WebrixSolutions/`

### Final finishing steps

1. Push the repository to GitHub.
2. Confirm GitHub Actions runs successfully for `deploy-frontend`.
3. Open the GitHub Pages URL above to see the live site.

## Environment Variables

Frontend: use `VITE_API_BASE_URL` for API calls.

Backend: see `backend/.env.example`.

## Notes

This project is designed to be a production-ready starting point with a premium user experience, secure API patterns, and deployment-ready configuration.
