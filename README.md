# Sanjana Suryadevara — Portfolio

A full-stack portfolio site: React + Vite frontend, Express + MongoDB backend
(for the contact form), structured the same way as the reference project you
uploaded — but with your own data and the same dark/gold visual theme.

## Structure

```
sanjana-portfolio/
├── client/     React + Vite frontend
└── server/     Express + MongoDB backend (contact form API)
```

## Setup

### 1. Frontend
```bash
cd client
npm install
npm run dev
```
Runs at http://localhost:5173. `.env` already points VITE_API_URL at
http://localhost:5000 — change it if you deploy the backend elsewhere.

Drop your resume PDF into `client/public/Sanjana_Resume.pdf` — the Resume
section and the navbar's Download button both expect that exact filename.

### 2. Backend
```bash
cd server
npm install
cp .env.example .env
# edit .env and paste your own MongoDB connection string into MONGO_URI
npm run dev
```
Runs at http://localhost:5000. The contact form POSTs to `/api/contact` and
stores submissions in MongoDB. If MONGO_URI isn't set, the server still
starts (just without persistence) — useful for a quick preview.

### 3. Get a free MongoDB database (if you don't have one)
Create a free cluster at https://www.mongodb.com/cloud/atlas, then copy the
connection string into `server/.env` as `MONGO_URI`.

## Customizing

All your content — projects, skills, experience, education, certifications,
social links — lives in one file: `client/src/data/portfolioData.js`. Edit
that file and every page updates automatically.

## Deploying

- **Frontend**: Vercel or Netlify (point at the `client` folder, build
  command `npm run build`, output `dist`).
- **Backend**: Render, Railway, or similar (point at the `server` folder,
  start command `npm start`). Set `MONGO_URI` and `CLIENT_ORIGIN` (your
  deployed frontend URL) as environment variables there.
- After deploying the backend, update `client/.env`'s `VITE_API_URL` to the
  backend's live URL and redeploy the frontend.
