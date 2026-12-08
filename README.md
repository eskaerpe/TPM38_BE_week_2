# Koleksi Tanaman Hias — Mini Project 2 (Back End)

Proyek aplikasi **Koleksi Tanaman Hias** dengan arsitektur Client-Server menggunakan **Express.js**, **MySQL**, dan **Prisma ORM** untuk backend, serta prototipe antarmuka web dari Week 1 pada frontend.

---

## Struktur Proyek

```text
TPM38_BE_week_2/
├── backend/                  # REST API Server (Express.js + MySQL + Prisma ORM)
│   ├── prisma/               # Schema Prisma, migrasi database, dan seeder
│   ├── src/                  # Config, controllers, middlewares, routes, dan utils
│   ├── .env.example          # Template environment variable
│   ├── app.js                # Konfigurasi Express app, CORS, routes, error handler
│   ├── server.js             # Entry point server & graceful shutdown
│   ├── postman_collection.json
│   └── README.md             # Dokumentasi teknis & endpoint API lengkap
├── frontend/                 # Prototipe UI Week 1 (HTML, CSS, JS)
│   ├── css/style.css
│   ├── src/app.js
│   ├── src/store.js
│   └── index.html
└── README.md
```

---

## Fitur Utama

### Backend (`backend/`)
- **Database MySQL & Prisma ORM (Relasi 1-to-Many)**: Model `Category` (1) $\rightarrow$ `Plant` (N) dengan `onDelete: Restrict` agar kategori yang masih digunakan tanaman tidak terhapus secara tidak sengaja.
- **Database Seeder**: `backend/prisma/seed.js` mengisi **4 kategori** (`Indoor`, `Outdoor`, `Sukulen`, `Herbal`) dan **24 data dummy tanaman**.
- **REST API CRUD Lengkap**: Endpoint `/api/categories` dan `/api/plants` (`GET`, `GET /:id`, `POST`, `PUT`, `PATCH`, `DELETE`) dengan dukungan relasi (`include`/`select`) serta filter `?categoryId=` dan `?search=`.
- **Validasi & Global Error Handling**: Validasi parameter `:id` dan request body, format response JSON yang konsisten (`success`, `message`, `data`/`errors`), HTTP status code standar (`200`, `201`, `204`, `400`, `404`, `409`, `500`), serta penanganan error Prisma (`P2002`, `P2003`, `P2025`).
- **CORS & Pengujian API**: Middleware CORS siap untuk integrasi frontend, disertai `backend/postman_collection.json` untuk uji skenario positif dan negatif.

### Frontend (`frontend/`)
- Antarmuka pencatatan koleksi tanaman hias (nama tanaman, harga, kategori, dan tanggal perawatan berikutnya) dari proyek Week 1.

---

## Cara Menjalankan

### 1. Persiapan Database
Pastikan **MySQL** (misalnya lewat XAMPP) berjalan, lalu buat database kosong bernama:
```sql
CREATE DATABASE plant_collection;
```

### 2. Menjalankan Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```
Server API berjalan di `http://localhost:3000` (Base URL API: `http://localhost:3000/api`).

### 3. Menguji API
Impor file `backend/postman_collection.json` ke **Postman** atau **Thunder Client**, lalu jalankan request di folder **Health Check**, **Categories**, dan **Plants**.

---

## Ringkasan Endpoint API

| Resource | Method | Endpoint | Keterangan |
| :--- | :--- | :--- | :--- |
| Health | `GET` | `/api/health` | Cek status server API |
| Categories | `GET` | `/api/categories` | Ambil semua kategori beserta tanaman & jumlahnya |
| Categories | `GET` | `/api/categories/:id` | Ambil detail kategori berdasarkan ID |
| Categories | `POST` | `/api/categories` | Tambah kategori baru |
| Categories | `PUT` / `PATCH` | `/api/categories/:id` | Update kategori (penuh / parsial) |
| Categories | `DELETE` | `/api/categories/:id` | Hapus kategori kosong |
| Plants | `GET` | `/api/plants` | Ambil semua tanaman (dukung `?categoryId=` & `?search=`) |
| Plants | `GET` | `/api/plants/:id` | Ambil detail tanaman berdasarkan ID |
| Plants | `POST` | `/api/plants` | Tambah tanaman baru |
| Plants | `PUT` / `PATCH` | `/api/plants/:id` | Update tanaman (penuh / parsial) |
| Plants | `DELETE` | `/api/plants/:id` | Hapus tanaman |

Untuk detail skema database, aturan validasi, serta contoh request & response lengkap, lihat [backend/README.md](backend/README.md).
