# VELA — Fashion E-Commerce (Demo)

A dark, premium-luxury fashion shopping site. Next.js 14 + Tailwind frontend,
FastAPI + SQLite backend, with working signup/login (JWT) and a real cart.

## Folder structure
```
vela-shop/
├── backend/     FastAPI + SQLite
└── frontend/    Next.js 14 + Tailwind
```

## 1. Run the backend

```
cd backend
python -m venv venv
venv\Scripts\activate          (Windows)
pip install -r requirements.txt
python -m app.seed             (one-time: loads 9 sample products)
uvicorn app.main:app --reload --port 8000
```

Backend will run at http://localhost:8000
Check it's alive: open http://localhost:8000/docs (interactive API docs)

## 2. Run the frontend

Open a **new** terminal:

```
cd frontend
npm install
npm run dev
```

Frontend will run at http://localhost:3000

## Notes
- `.env.local` in frontend already points to `http://localhost:8000` — change it if your backend runs elsewhere.
- Cart, signup, and login all hit the real backend — data is stored in `backend/vela.db` (SQLite, auto-created).
- Product images are placeholder Unsplash photography — swap `image_url` in `app/seed.py` for your own product shots later.
- This is a learning/demo project — for production you'd want to move the JWT secret key to an environment variable, add HTTPS, and connect a real payment gateway at checkout.

## Design
- Theme: dark, editorial, "quiet luxury" — near-black background, antique gold accent, warm ivory text.
- Fonts: Cormorant Garamond (display/serif) + Inter (body).
- Signature interaction: the "gold thread" underline that draws itself on hover across nav links and category tabs.
