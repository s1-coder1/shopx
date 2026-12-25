# ShopX — React + FastAPI

ShopX is an Uzbek-language product inventory/catalog application with separate admin and user experiences.

## Features
- Admin and user roles with JWT authentication.
- Optional seeded admin account configured through `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- User self-registration; new accounts always receive the `user` role.
- Users can request an expiring email verification code to reset a forgotten password.
- Users can update their profile and password, select a display theme and language, and configure in-app stock alerts.
- Admin can add, edit and delete products, upload a product image, set price and quantity, and view inventory statistics.
- Products can be assigned to categories, which users can use to filter the catalog.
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
Copy `backend/.env.example` to `backend/.env` for local development. Set a unique `SECRET_KEY` and admin credentials before deployment. The sample app uses SQLite at `backend/shopx.db`; uploaded images are stored in `backend/uploads/`.

The configured `ADMIN_EMAIL` and `ADMIN_PASSWORD` are synchronized to the admin account at backend startup. This means changing the deployed environment variables and redeploying the backend updates an existing admin account, rather than creating or leaving a second password.

## Deploy

The frontend and backend are deployed as separate Vercel projects. Configure the backend project with `SECRET_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, a pooled Neon PostgreSQL `DATABASE_URL`, `UPLOAD_DIR=/tmp/uploads`, `ALLOWED_ORIGINS=https://shopx-gold.vercel.app`, and the SMTP variables shown in `backend/.env.example`. For Gmail, use a Google App Password (not the normal account password). Configure the frontend project with `VITE_API_URL=https://shopx-api-blush.vercel.app`.

Vercel's `/tmp` storage is temporary and local to a function instance. Database records must use Neon PostgreSQL so they persist and are shared between instances; uploaded images in `/tmp` are still temporary.

## Notes
This is a runnable starter application. Before public production deployment, configure a restrictive CORS allowlist, HTTPS, a strong secret key, upload scanning/storage limits, database backups, and rate limiting. When both admin environment variables are set, the configured admin account is created only if it does not exist; its password can then be changed in Settings.
