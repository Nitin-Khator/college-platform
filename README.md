# College Discovery Platform MVP

A production-grade Next.js MVP for a College Discovery platform (similar to Careers360 / CollegeDunia), built with the App Router, Prisma, PostgreSQL, and NextAuth.

## Architecture & Tech Stack

- **Frontend**: Next.js 14 App Router, React (hooks + functional components), TailwindCSS, `shadcn/ui` components for rapid styling, and Tailwind animations for premium UI.
- **Backend**: Next.js Route Handlers (REST APIs) for all operations.
- **Database**: PostgreSQL (via Neon) with Prisma ORM. Prisma is configured as a singleton for development mode.
- **Auth**: NextAuth.js (Credentials Provider) using `bcryptjs` for hashing passwords.

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Fill in the `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL`.

### 3. Database Setup
Ensure your PostgreSQL database is running, then run the Prisma migrations and seed the database with 20 Indian colleges and cutoff data.
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Built

1. **College Listing & Search**: Home page with debounced search input, max-fees slider, and college cards showing core stats.
2. **College Details**: Detailed tabbed view (Overview, Courses, Placements, Reviews) leveraging Shadcn Tabs. Includes the ability to save colleges.
3. **Compare Colleges**: Compare up to 3 selected colleges side-by-side using the `CompareBar` built directly into the home page and a dedicated `/compare` route.
4. **Predictor Tool**: Input an exam and rank to fetch a list of colleges matching past cutoffs.
5. **Authentication**: Sign up / Log in with NextAuth. Sessions are handled via JWT.

## Deployment Instructions

### Vercel (Frontend & API)
1. Import the repository in Vercel.
2. Set the `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` environment variables.
3. Vercel will automatically run `npm run build` which will generate the Prisma Client. Ensure your `package.json` build script or `postinstall` runs `prisma generate`.

### Database
1. Use a managed Postgres service like Neon, Railway, or Render.
2. The provided Neon `DATABASE_URL` works natively with Prisma.


 ## " LIVE WORKING URL OF PROJECT 🎓 CampusCompass — Your One-Stop Solution for College Admission = https://campus-compass-your-one-stop-soluti.vercel.app/ "
