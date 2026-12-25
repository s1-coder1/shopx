# ShopX — React + FastAPI

ShopX is an Uzbek-language product inventory/catalog application with separate admin and user experiences.

## Features
- Admin and user roles with JWT authentication.
- Seeded admin account: `admin@test.uz` / `test123`.
- User self-registration; new accounts always receive the `user` role.
- Admin can add, edit and delete products, upload a product image, set price and quantity, and view inventory statistics.
- Signed-in users can only browse/search products and view product details on the cards; they cannot access admin endpoints.
- SQLite database and local image uploads.

## Requirements
- Python 3.10+
- Node.js 18+

## Run backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
Backend API docs: http://localhost:8000/docs

## Run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

Vite proxies `/api` and `/uploads` to `http://localhost:8000`.

## Configuration
Copy `backend/.env.example` to `backend/.env` and set a long random `SECRET_KEY` before deployment. The sample app uses SQLite at `backend/shopx.db`; uploaded images are stored in `backend/uploads/`.

## Deploy

The repository includes a Render Blueprint (`render.yaml`) for the FastAPI backend and Vercel configuration for the React frontend.

1. Create the backend from the Render Blueprint. Set `ALLOWED_ORIGINS` to the Vercel frontend URL.
2. In Vercel, set `VITE_API_URL` to the Render backend URL (for example, `https://shopx-backend.onrender.com`).
3. Redeploy the frontend after setting `VITE_API_URL`.

## Notes
This is a runnable starter application. Before public production deployment, configure a restrictive CORS allowlist, HTTPS, a strong secret key, upload scanning/storage limits, database backups, and rate limiting. Admin credentials are seeded only when the database is first initialized without that admin user; change the password before exposing the app publicly.
