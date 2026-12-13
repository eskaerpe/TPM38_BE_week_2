# Plant Collection REST API (Mini Project 2 - Back End)

REST API untuk aplikasi **Koleksi Tanaman Hias** menggunakan **Express.js**, **MySQL**, dan **Prisma ORM**.

## Arsitektur

```text
Client (Postman / Frontend)
        │  HTTP request
        ▼
app.js ──► src/routes ──► src/controllers ──► src/prisma.js ──► MySQL
        ◄── JSON response
```

- `app.js` — konfigurasi Express, CORS, JSON parser, dan global error handler.
- `src/routes/` — pengelompokan endpoint dengan `express.Router()`.
- `src/controllers/` — validasi request dan pemanggilan Prisma Client.
- `src/prisma.js` — satu instance `PrismaClient` yang dipakai seluruh controller.
- `prisma/` — schema, migration, dan seeder.

## Database & Prisma

Relasi **1-to-Many**: satu `Category` memiliki banyak `Plant`.

| Model | Field |
| :--- | :--- |
| `Category` | `id`, `name` (unique), `createdAt`, `updatedAt` |
| `Plant` | `id`, `name`, `price`, `careDate`, `categoryId` (FK), `createdAt`, `updatedAt` |

`Plant.categoryId` memakai `onDelete: Restrict`, sehingga kategori yang masih memiliki tanaman tidak bisa dihapus.

Seeder (`prisma/seed.js`) mengisi 4 kategori (`Indoor`, `Outdoor`, `Sukulen`, `Herbal`) dan 24 tanaman.

## Endpoint

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Keterangan | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Cek status server | `200` |
| `GET` | `/categories` | Semua kategori + `plants` + `_count` | `200` |
| `GET` | `/categories/:id` | Detail kategori | `200`, `400`, `404` |
| `POST` | `/categories` | Tambah kategori | `201`, `400`, `409` |
| `PUT` | `/categories/:id` | Update kategori | `200`, `400`, `404`, `409` |
| `PATCH` | `/categories/:id` | Update kategori | `200`, `400`, `404`, `409` |
| `DELETE` | `/categories/:id` | Hapus kategori kosong | `204`, `400`, `404`, `409` |
| `GET` | `/plants` | Semua tanaman + `category`; filter `?categoryId=` & `?search=` | `200`, `400` |
| `GET` | `/plants/:id` | Detail tanaman | `200`, `400`, `404` |
| `POST` | `/plants` | Tambah tanaman | `201`, `400` |
| `PUT` | `/plants/:id` | Update seluruh field tanaman | `200`, `400`, `404` |
| `PATCH` | `/plants/:id` | Update sebagian field tanaman | `200`, `400`, `404` |
| `DELETE` | `/plants/:id` | Hapus tanaman | `204`, `400`, `404` |

### Contoh Request

`POST /api/plants`

```json
{
  "name": "Fiddle Leaf Fig",
  "price": 225000,
  "careDate": "2026-12-20",
  "categoryId": 1
}
```

### Contoh Response

Sukses (`201 Created`):

```json
{
  "success": true,
  "message": "Plant created successfully",
  "data": {
    "id": 25,
    "name": "Fiddle Leaf Fig",
    "price": 225000,
    "careDate": "2026-12-20T00:00:00.000Z",
    "categoryId": 1,
    "createdAt": "2026-12-08T15:14:00.000Z",
    "updatedAt": "2026-12-08T15:14:00.000Z",
    "category": { "id": 1, "name": "Indoor" }
  }
}
```

Gagal validasi (`400 Bad Request`):

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "name": "Plant name must be a string between 2 and 150 characters",
    "price": "Price must be a positive integer"
  }
}
```

### Validasi

- `:id` harus bilangan bulat positif.
- `Category.name`: string 2–100 karakter.
- `Plant.name`: string 2–150 karakter.
- `Plant.price`: bilangan bulat positif.
- `Plant.careDate`: string tanggal valid (mis. `YYYY-MM-DD`).
- `Plant.categoryId`: bilangan bulat positif.
- `PUT` mewajibkan semua field; `PATCH` minimal satu field.

### Error Handling

Controller tidak memakai `next` maupun `try...catch`. Express 5 otomatis meneruskan rejection dari `async` handler ke error middleware, sehingga controller cukup `return res.status(...).json(...)` untuk sukses maupun gagal validasi, dan error Prisma dilempar begitu saja.

Global error handler di `app.js` menangani:

| Kondisi | Status |
| :--- | :--- |
| Nama kategori duplikat (`P2002`) | `409 Conflict` |
| Data tidak ditemukan (`P2025`) | `404 Not Found` |
| `categoryId` tidak ada saat create/update (`P2003`) | `400 Bad Request` |
| Hapus kategori yang masih punya tanaman (`P2003`) | `409 Conflict` |
| JSON body rusak | `400 Bad Request` |
| Error tak terduga | `500 Internal Server Error` |

## Struktur Folder

```text
backend/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
├── src/
│   ├── controllers/
│   │   ├── categoryController.js
│   │   └── plantController.js
│   ├── routes/
│   │   ├── categoryRoutes.js
│   │   ├── index.js
│   │   └── plantRoutes.js
│   └── prisma.js
├── .env.example
├── app.js
├── package.json
├── postman_collection.json
├── README.md
└── server.js
```

## Cara Menjalankan

1. Jalankan MySQL dan buat database kosong:
   ```sql
   CREATE DATABASE plant_collection;
   ```
2. Salin environment dan install dependensi:
   ```bash
   cp .env.example .env
   npm install
   ```
3. Jalankan migration dan seeder:
   ```bash
   npx prisma migrate dev
   npm run prisma:seed
   ```
4. Jalankan server:
   ```bash
   npm run dev
   ```
   Server berjalan di `http://localhost:3000`.

## Pengujian dengan Postman

1. Import `postman_collection.json` ke Postman.
2. Pastikan variable `baseUrl` = `http://localhost:3000/api`.
3. Jalankan folder **Health Check**, **Categories**, dan **Plants** secara berurutan (skenario positif dan negatif).
