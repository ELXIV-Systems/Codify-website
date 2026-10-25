# Netify Website

Official website for Netify Academy – offering online and in-person courses.

![Netify Academy](frontend/public/images/hero-netify-v2.png)

🔗 **[Live Demo](https://netify-website.vercel.app)**

---

## 🚀 About The Project

This is an interactive web application for Netify Academy, built with Next.js, React, TypeScript, and Tailwind CSS. The frontend is animation-driven and fully responsive, and a Laravel REST API with a MySQL database powers the backend.

### ✨ Highlights

- Animated hero section with the **NETiFY** wordmark (a bouncing dot hops across the letters).
- Rotating glass **statistics cards** with smooth 3D swaps.
- Responsive layouts for phones, laptops and large displays.
- Animations are configurable from a single settings object and respect `prefers-reduced-motion`.

### 🛠️ Built With

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Animation:** GSAP
- **Fonts & Images:** `next/font` (local fonts: Poppins, Aribau Rounded) and `next/image`
- **Backend:** PHP, Laravel (REST API)
- **Database:** MySQL
- **Deployment:** Vercel

---

## 🏁 Getting Started

### Prerequisites

- Node.js 20.9 or later
- PHP 8.2 or later, Composer and MySQL (backend only)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands: `npm run build` (production build), `npm run start` (run the build), `npm run lint`.

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Create an empty MySQL database and set these values in `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=netify
DB_USERNAME=root
DB_PASSWORD=
```

Then run:

```bash
php artisan migrate
php artisan serve
```

The API runs at [http://localhost:8000](http://localhost:8000).

---

## 📁 Project Structure

```text
frontend/    # Next.js app (pages, components, animations, public assets)
backend/     # Laravel API
```

## ☁️ Deployment

The frontend is deployed on [Vercel](https://vercel.com). Every push to the main branch updates the live site, and pull requests get preview deployments.

