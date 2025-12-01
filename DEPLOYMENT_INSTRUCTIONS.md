# Deployment Instructions (Ready-to-use)

நான் உங்களுக்கு **local-ready scaffold** கொடுத்திருக்கேன். இப்போ நான் இங்கே படி படியாக சொல்லுறேன் எப்படி **LIVE host** செய்யலாம் — *நான் நேரடியாக host செய்ய முடியாது*, ஆனா இதெல்லாம் follow பண்ணினா உங்க app live ஆகும். நான் உங்களுக்கு தேவையான Dockerfiles மற்றும் docker-compose, மற்றும் host provider வழிமுறை கொடுத்திருக்கேன்.

## 1) Quick options overview
- **Frontend (recommended):** Vercel or Netlify (static hosting, free tiers)  
- **Backend (recommended):** Render (easy), Railway (easy), or DigitalOcean App Platform  
- **All-in-one Docker:** Use Docker Compose on a VPS (DigitalOcean droplet / AWS EC2)

## 2) Option A — Deploy frontend to Vercel (fastest)
1. Create a GitHub repo and push the project (push `frontend` folder as root or monorepo).  
2. Go to https://vercel.com, sign up and create a new project -> import GitHub repo.  
3. Set the root to `frontend` if monorepo. Vercel will auto-detect Vite and build command `npm run build` and publish directory `dist`.  
4. After deploy, Vercel gives a live URL.  
5. In Vercel project settings, set Env Var `VITE_API_URL` to your backend URL (e.g., `https://api.yourdomain.com/api`).

## 3) Option B — Deploy backend to Render (recommended)
1. Create a GitHub repo and push the whole project.  
2. Go to https://render.com -> New -> Web Service -> Connect GitHub repo.  
3. Choose `backend` directory as the root.  
4. Render will detect Dockerfile (we included one). It will build the Docker image and deploy.  
5. Set Environment variables on Render:
   - `NODE_ENV=production`
   - `JWT_SECRET=your_secret_here`
   - (If using Postgres later: DB config vars)
6. After deploy Render gives public URL, e.g., `https://it-hr-backend.onrender.com`. Use that as `VITE_API_URL` in frontend.

## 4) Option C — Use Docker Compose on a VPS
1. Provision a VPS (DigitalOcean droplet recommended).  
2. Install Docker & Docker Compose.  
3. Copy project files to the server (git clone or scp).  
4. Run:
   ```bash
   docker-compose up -d --build
   ```
5. Backend will be at `http://<server-ip>:4000` and frontend at `http://<server-ip>:8080`.

## 5) Android APK (how to get .apk)
I included `android-wrapper/` as a Cordova skeleton. I cannot compile the APK here, but options:

**A) Build locally on your PC (recommended)**
- Install Node, Java JDK (11+), Android SDK, and Cordova.
- In `android-wrapper`:
  ```bash
  npm install -g cordova
  cd android-wrapper
  cordova platform add android
  cordova build android --release
  ```
- The APK will be in `platforms/android/app/build/outputs/apk/`.

**B) Automated build using GitHub Actions (optional)**
- You can set up a GitHub Actions workflow to build the APK automatically on push and upload the artifact (I can help prepare this workflow file).
- Note: Building in CI requires Android SDK setup and possibly secrets (keystore for signing).

## 6) Domain & SSL
- Vercel / Render provide automatic SSL for custom domains.
- If using VPS, set up Nginx reverse proxy and obtain SSL via Let's Encrypt (Certbot).

## 7) Database (Important)
- The scaffold uses **SQLite** for simplicity. For production, switch to **Postgres** (Render provides managed Postgres).
- Update `backend/src/config/db.js` to use Postgres connection (I can provide exact migration steps).

## 8) Steps I can do for you (I will prepare files / workflows)
If you want, I'll prepare these right away:
- A) `docker-compose.yml` (included) — done.
- B) `Dockerfile`s for frontend & backend — done.
- C) A `README` with Render & Vercel step-by-step — done.
- D) GitHub Actions workflow to build frontend & upload `dist` artifact. (I can add now)
- E) GitHub Actions workflow to build backend artifact. (I can add now)
- F) (Optional) GitHub Actions to build APK — I can draft it but building may need tweaks.

Tell me which of D/E/F you want me to add now; I will create them inside the repo so you can push to GitHub and enable Actions.

