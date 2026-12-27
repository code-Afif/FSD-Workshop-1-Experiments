# Experiment 12: Student Management System (MERN + Docker + Render)

## Folder Structure
- `backend/` — Express + Mongoose REST API (`GET /health`, `GET /api/students`, `POST /api/students`, `PUT /api/students/:id`, `DELETE /api/students/:id`) + `Dockerfile`
- `frontend/` — React (Vite) UI (`src/services/studentService.js`, `src/App.jsx`) + `Dockerfile`

## Run Locally

### 1. Start Backend
```powershell
cd backend
npm install
# Copy .env.example to .env if not present
npm run dev
```
Backend runs at `http://localhost:5000` (`GET /health` returns `{ "status": "ok" }`).

### 2. Start Frontend (in a separate terminal)
```powershell
cd frontend
npm install
# Copy .env.example to .env if not present
npm run dev
```
Open the Vite URL (`http://localhost:5173`), add a student, refresh the page, and verify persistence in MongoDB.

## Docker Build & Run (Optional Local Containers)
```powershell
# Backend
cd backend
docker build -t sms-backend .
docker run -d -p 5000:5000 -e PORT=5000 -e CLIENT_ORIGIN=http://localhost:5173 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" sms-backend

# Frontend
cd ../frontend
docker build --build-arg VITE_API_BASE_URL=http://localhost:5000 -t sms-frontend .
docker run -d -p 8080:80 sms-frontend
```

## Deploy on Render
1. **Backend Web Service** (Root Directory: `EXP12/backend`, Runtime: Node or Docker):
   - Set environment variables:
     - `MONGODB_URI` = your MongoDB Atlas connection string
     - `CLIENT_ORIGIN` = your deployed frontend Render URL (e.g. `https://sms-frontend.onrender.com`)
     - `PORT` = `5000` (or Render's default port)
2. **Frontend Static Site / Web Service** (Root Directory: `EXP12/frontend`):
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_BASE_URL` = your deployed backend Render URL (e.g. `https://sms-backend.onrender.com`)
   - *(Note: Vite embeds `VITE_*` variables at build time; never store secrets in `VITE_` variables.)*
