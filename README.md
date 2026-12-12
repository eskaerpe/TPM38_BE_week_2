# Koleksi Tanaman Hias — Mini Project 2 (Back End)

Aplikasi **Koleksi Tanaman Hias** dengan arsitektur Client-Server: backend **Express.js + MySQL + Prisma ORM**, serta prototipe antarmuka dari Week 1.

## Struktur Proyek

```text
TPM38_BE_week_2/
├── backend/
│   ├── prisma/               # Schema, migration, dan seeder
│   ├── src/
│   │   ├── controllers/      # Logika CRUD & validasi
│   │   ├── routes/           # express.Router() per resource
│   │   └── prisma.js         # Prisma Client
│   ├── app.js                # Express app, CORS, global error handler
│   ├── server.js             # Entry point
│   ├── postman_collection.json
│   └── README.md
├── frontend/                 # Prototipe UI Week 1 (HTML, CSS, JS)
└── README.md
```

## Fitur

- **Database MySQL + Prisma**: relasi 1-to-Many `Category` → `Plant` dengan `onDelete: Restrict`.
- **Seeder**: 4 kategori dan 24 data tanaman.
- **CRUD lengkap** untuk `/api/categories` dan `/api/plants`, termasuk `include` relasi, filter `?categoryId=`, dan pencarian `?search=`.
- **Validasi & error handling**: status `200`, `201`, `204`, `400`, `404`, `409`, `500` dengan format response konsisten.
- **CORS** aktif agar frontend dapat memanggil API.
- **Postman collection** untuk skenario positif dan negatif.

## Cara Menjalankan

```bash
# 1. Buat database
mysql -u root -e "CREATE DATABASE plant_collection;"

# 2. Setup backend
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

Server berjalan di `http://localhost:3000` (API: `http://localhost:3000/api`).

## Pengujian API

Import `backend/postman_collection.json` ke Postman, pastikan `baseUrl` = `http://localhost:3000/api`, lalu jalankan folder **Health Check**, **Categories**, dan **Plants**.

Detail endpoint, validasi, dan contoh request/response ada di [backend/README.md](backend/README.md).
