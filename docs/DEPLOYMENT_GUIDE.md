# ANIME VERSE — Deployment Guide

## 1. Prerequisites
- Node.js 18+ or 20+
- Supabase project (Free tier or Pro tier)
- Vercel account for frontend hosting

## 2. Supabase Setup
1. Create a project at [https://database.new](https://database.new).
2. Go to **SQL Editor** and run `supabase/migrations/20261129_init_schema.sql`.
3. Run `supabase/migrations/20261129_seed_characters.sql` to populate canonical rosters.
4. Under **Authentication -> Providers**, enable **Anonymous Sign-in**.
5. Copy Project URL and Anon Public Key into `.env`.

## 3. Local Development
```bash
npm install
npm run dev
```

## 4. Production Deployment to Vercel
1. Push repository to GitHub.
2. Import project into Vercel.
3. Add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_APP_URL`
4. Build command: `npm run build`
5. Output directory: `dist`
