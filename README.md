# IronPulse – AI-Powered Fitness & Health Coach

A full-stack MERN web application (MongoDB, Express, React, Node.js) built for the IST Web Technologies semester project by team **404 Brain Not Found**.

IronPulse lets users create a fitness profile, generate AI workout and diet plans, chat with an AI coach, browse an exercise library, log workouts, meals, water and body measurements, and follow their progress with charts and achievements. It also includes Medical Guidance, a Supplements & Protein Guide, and News & Articles.

---

## 1. Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router 6, HTML5, CSS3, JavaScript, Recharts (charts), Vite (dev server and build tool) |
| Backend | Node.js 18+, Express 5 |
| Database | MongoDB Atlas with Mongoose |
| Auth | JWT (jsonwebtoken) and bcrypt.js password hashing |
| AI | OpenAI Chat Completions API (any OpenAI-compatible API works) |
| Hosting | Vercel (React as a static site, Express as a serverless function) |

## 2. Project structure

```
ironpulse/
├── api/
│   └── index.js            Vercel serverless entry: exports the Express app
├── backend/
│   ├── app.js              Express app (middleware + routes)
│   ├── server.js           Local entry: app.listen(5000)
│   ├── config/db.js        MongoDB connection (reused between requests)
│   ├── controllers/        Route logic (auth, profile, dashboard, workouts, meals, progress, ai, articles, exercises)
│   ├── middleware/         auth.js (JWT protect), errorHandler.js
│   ├── models/             12 Mongoose schemas
│   ├── routes/             REST routes
│   ├── utils/              ai.js (OpenAI call), calc.js (calories, dates, streak), seed.js
│   └── data/               Built-in exercises, articles and workout programmes
├── frontend/
│   ├── index.html
│   ├── vite.config.js      Dev proxy: /api -> http://localhost:5000
│   └── src/
│       ├── main.jsx, App.jsx (routes), index.css (all styles)
│       ├── components/     Sidebar, Modal, Accordion, WorkoutLogger, MealForm, BodyForm, PlanViews ...
│       ├── context/        AuthContext (user + login/logout), ToastContext
│       ├── layouts/        DashboardLayout (sidebar), AuthLayout
│       ├── pages/          One file per page
│       ├── services/api.js Fetch wrapper that adds the JWT token
│       ├── data/           Supplements, medical guidance and food library (local data files)
│       └── assets/         Logo
├── package.json            Backend dependencies + scripts
├── vercel.json             Vercel build + routing settings
└── .env.example            Environment variables template
```

### Database models
`User`, `FitnessProfile`, `Workout`, `Exercise`, `Meal`, `Progress`, `AIPlan`, `Article`, `ChatHistory`, `Supplement`, `Doctor`, `Appointment`.

`Supplement`, `Doctor` and `Appointment` are prepared for future features (an admin supplement manager and appointment booking). The Supplements and Medical Guidance pages currently read from local data files, as the brief allows.

The exercise library and the built-in articles are inserted into MongoDB automatically the first time they are requested, so a brand-new database works straight away.

### Main API routes (all under `/api`)

| Method & path | Purpose |
|---|---|
| `POST /auth/register`, `POST /auth/login` | Create account / log in (returns a JWT) |
| `GET/PUT/DELETE /auth/me`, `PUT /auth/password` | Current user, settings (theme, units), delete account, change password |
| `GET/PUT /profile`, `GET /profile/targets` | Fitness profile and daily calorie/macro targets |
| `GET /dashboard` | Everything the dashboard shows, in one request |
| `GET /exercises?search=&muscle=&level=` | Exercise library with search and filters |
| `GET/POST/PUT/DELETE /workouts`, `GET /workouts/templates`, `GET /workouts/next` | Workout history, ready-made programmes, next session of the active plan |
| `GET/POST/PUT/DELETE /meals` | Nutrition tracker |
| `GET/POST/PUT/DELETE /progress`, `GET/PUT /progress/water` | Weight, measurements, water |
| `GET/POST/DELETE /ai/chat` | AI coach conversation |
| `POST /ai/workout-plan`, `POST /ai/diet-plan` | Generate a plan (preview, not saved) |
| `GET/POST /ai/plans`, `PUT /ai/plans/:id/activate`, `DELETE /ai/plans/:id` | Saved plans |
| `GET/POST/PUT/DELETE /articles` | News & Articles (reading is public, writing needs login) |

Every query for personal data filters by the logged-in user's id, so users can only see and change their own records.

---

## 3. What you need first

1. **Node.js 18 or newer**: https://nodejs.org (LTS).
2. **A free MongoDB Atlas database**:
   1. Create an account at https://www.mongodb.com/cloud/atlas and create a free **M0** cluster.
   2. *Database Access* → add a database user with a password.
   3. *Network Access* → add IP address **`0.0.0.0/0`** (allow from anywhere). Vercel's servers do not have fixed IP addresses, so this is required for deployment.
   4. *Connect* → *Drivers* → copy the connection string. Replace `<password>` and add the database name `ironpulse` before the `?`, for example:
      `mongodb+srv://ironuser:MyPass123@cluster0.abcde.mongodb.net/ironpulse?retryWrites=true&w=majority`
3. **An OpenAI API key**: https://platform.openai.com/api-keys (the AI features need credit on the account).
4. **A GitHub account and a Vercel account** (sign in to Vercel with GitHub): https://vercel.com

## 4. Run locally

```bash
# 1. Install backend dependencies (in the ironpulse folder)
npm install

# 2. Install frontend dependencies
npm install --prefix frontend

# 3. Create your .env file from the template and fill in your values
#    Windows PowerShell:  Copy-Item .env.example .env
#    macOS / Linux:       cp .env.example .env
```

Then run the backend and the frontend in **two terminals**:

```bash
# Terminal 1 – API on http://localhost:5000
npm run server

# Terminal 2 – React app on http://localhost:5173
npm run client
```

Open http://localhost:5173, register an account and complete the onboarding.

## 5. Deploy to Vercel

The whole app deploys as **one Vercel project**:

- `npm run build` builds the React app into `frontend/dist`, which Vercel serves as static files.
- `api/index.js` becomes a serverless function that runs the Express app for every `/api/*` request.
- `vercel.json` sends `/api/*` to that function and every other path to `index.html` so React Router pages (e.g. `/dashboard`) work on refresh.

### Option A – GitHub + Vercel dashboard (recommended)

1. Create a new **empty** repository on GitHub (for example `ironpulse`).
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "IronPulse MERN app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/ironpulse.git
   git push -u origin main
   ```
   `.env` and `node_modules` are listed in `.gitignore`, so your secrets are not uploaded.
3. In Vercel: **Add New… → Project → Import** your GitHub repository.
4. Leave **Framework Preset** as *Other* and **Root Directory** as `./`. The build settings come from `vercel.json`.
5. Open **Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `MONGO_URI` | your Atlas connection string |
   | `JWT_SECRET` | a long random string (e.g. 40+ random characters) |
   | `OPENAI_API_KEY` | your OpenAI key |
   | `OPENAI_MODEL` | *(optional)* defaults to `gpt-4o-mini` |
   | `ADMIN_EMAIL` | *(optional)* the email that becomes admin and can edit all articles |

6. Click **Deploy**. When it finishes, open the URL Vercel gives you (e.g. `https://ironpulse.vercel.app`).
7. Every `git push` to `main` redeploys automatically. If you change environment variables later, use **Deployments → … → Redeploy** so the new values are used.

### Option B – Vercel CLI (no GitHub needed)

```bash
npm install -g vercel
vercel login
vercel            # first time: answer the questions, accept the detected settings
```
Then add the environment variables in the Vercel dashboard (Project → Settings → Environment Variables) and run:
```bash
vercel --prod
```

### Check the deployment

1. Visit `https://<your-app>.vercel.app/api/health`. You should see `{"status":"ok","ai":true}`.
   - `ai: false` means `OPENAI_API_KEY` is missing.
   - An error mentioning MongoDB means `MONGO_URI` is wrong or Atlas *Network Access* does not include `0.0.0.0/0`.
2. Register, complete onboarding, then try: log a meal, log water, generate a workout plan, ask the AI coach a question.

## 6. Troubleshooting

| Problem | Fix |
|---|---|
| `MONGO_URI is not set` | Add it to `.env` (local) or Vercel environment variables, then redeploy. |
| `querySrv ENOTFOUND` / timeout connecting to MongoDB | Check the connection string and Atlas Network Access (`0.0.0.0/0`). |
| `The AI coach is not configured yet` | Add `OPENAI_API_KEY` and redeploy. |
| AI error about quota or billing | Add credit to your OpenAI account. |
| Refreshing `/dashboard` on Vercel shows 404 | Make sure `vercel.json` is in the repository root. |
| On a locked-down Windows PC, `vite build` or `npm run client` fails with *"An Application Control policy has blocked this file … rollup.win32-x64-msvc.node"* | Windows is blocking Rollup's native file. Add `"overrides": { "rollup": "npm:@rollup/wasm-node@^4" }` to `frontend/package.json`, delete `frontend/node_modules`, run `npm install --prefix frontend` again. (Vercel builds on Linux and is not affected.) |

## 7. Safety notes

- AI answers and plans are general fitness education, not medical advice. The prompts tell the model not to diagnose or prescribe and to refer users to professionals for pain, injuries and medical conditions.
- Medical Guidance and the Supplements guide are educational signposting only and include emergency warnings and disclaimers.
- Calorie and macro targets are estimates (Mifflin–St Jeor equation).
- Passwords are hashed with bcrypt; API keys stay on the server in environment variables.
