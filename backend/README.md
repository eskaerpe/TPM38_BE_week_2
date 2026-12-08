# Plant Collection REST API (Mini Project 2 - Back End)

REST API server untuk aplikasi **Koleksi Tanaman Hias** yang dibangun menggunakan **Express.js (v5)**, **MySQL**, dan **Prisma ORM** dengan sintaks **ES Modules** (`import`/`export`). Backend ini menggantikan penyimpanan array sementara dari prototipe Week 1 menjadi penyimpanan data persisten di database MySQL.

---

## Detail Fitur

### 1. Skema Database & Relasi 1-to-Many (`Category` $\rightarrow$ `Plant`)
Didefinisikan di `prisma/schema.prisma` menggunakan relasi **1-to-Many (1:N)**:
- **Model `Category`**:
  - `id` (`Int`, Primary Key, Auto Increment)
  - `name` (`String`, Unique, max 100 karakter — contoh: `Indoor`, `Outdoor`, `Sukulen`, `Herbal`)
  - `plants` (relasi daftar `Plant`)
  - `createdAt`, `updatedAt` (`DateTime`)
- **Model `Plant`**:
  - `id` (`Int`, Primary Key, Auto Increment)
  - `name` (`String`, max 150 karakter)
  - `price` (`Int`, harga tanaman dalam Rupiah)
  - `careDate` (`DateTime @db.Date`, tanggal jadwal perawatan berikutnya)
  - `categoryId` (`Int`, Foreign Key ke `Category.id`)
  - `category` (relasi ke `Category` dengan `onDelete: Restrict`, `onUpdate: Cascade`)
  - `createdAt`, `updatedAt` (`DateTime`)

Dengan aturan **`onDelete: Restrict`**, kategori yang masih memiliki tanaman tidak dapat dihapus langsung sehingga integritas data tetap terjaga.

### 2. Database Seeder (`prisma/seed.js`)
Menyediakan script seeding untuk mengisi data awal database melalui Prisma Client:
- Mengisi **4 kategori awal** (`Indoor`, `Outdoor`, `Sukulen`, `Herbal`) menggunakan `upsert` agar aman dijalankan ulang.
- Mengisi **24 data dummy tanaman hias** (6 tanaman per kategori) beserta harga dan tanggal perawatannya.

### 3. REST API CRUD Lengkap & Query Relasi
Mendukung operasi CRUD penuh untuk resource `categories` dan `plants`:
- **Pemanggilan Relasi (`include` / `select`)**:
  - Endpoint `GET /api/categories` dan `GET /api/categories/:id` menyertakan daftar tanaman terkait (`id`, `name`, `price`, `careDate`) serta jumlah tanaman (`_count.plants`).
  - Endpoint `GET /api/plants`, `GET /api/plants/:id`, `POST`, `PUT`, dan `PATCH` menyertakan informasi kategori (`id`, `name`).
- **Filter & Pencarian (`GET /api/plants`)**:
  - `?categoryId=<id>` untuk menyaring tanaman berdasarkan kategori.
  - `?search=<keyword>` untuk mencari tanaman berdasarkan nama.
- **Dukungan `PUT` & `PATCH`**:
  - `PUT` mewajibkan seluruh field dikirim (full update).
  - `PATCH` mengizinkan pengiriman sebagian field saja (partial update), minimal 1 field valid harus dikirim.

### 4. Validasi Input & Parameter (`src/middlewares/validator.js`)
Memvalidasi request sebelum masuk ke controller:
- **Validasi `:id` (`validateIdParam`)**: Memastikan parameter `:id` adalah bilangan bulat positif (`> 0`). Jika tidak valid, langsung mengembalikan `400 Bad Request`.
- **Validasi `Category` (`validateCategoryBody`)**: `name` wajib berupa string 2–100 karakter (di-trim otomatis).
- **Validasi `Plant` (`validatePlantBody`)**:
  - `name`: string 2–150 karakter.
  - `price`: bilangan bulat positif (`> 0`).
  - `careDate`: string tanggal yang valid (misalnya `YYYY-MM-DD`).
  - `categoryId`: bilangan bulat positif (`> 0`).

### 5. Standardisasi Response & Global Error Handling
- **Format JSON Terstandarisasi (`src/utils/response.js`)**:
  - Sukses: `{ "success": true, "message": "...", "data": ... }`
  - Gagal: `{ "success": false, "message": "...", "errors": ... }`
- **HTTP Status Codes**:
  - `200 OK` (GET berhasil, PUT/PATCH berhasil)
  - `201 Created` (POST berhasil membuat data baru)
  - `204 No Content` (DELETE berhasil tanpa response body)
  - `400 Bad Request` (validasi gagal, ID/query invalid, JSON body rusak, `categoryId` tidak ditemukan)
  - `404 Not Found` (route tidak ditemukan atau ID data tidak ada)
  - `409 Conflict` (nama kategori duplikat atau menghapus kategori yang masih memiliki tanaman)
  - `500 Internal Server Error` (error tak terduga)
- **Global Error Handler (`src/middlewares/errorHandler.js`)**: Menangani `AppError`, `SyntaxError` dari JSON parser, `PrismaClientKnownRequestError` (`P2002` unique constraint, `P2003` foreign key constraint, `P2025` record not found), dan `PrismaClientValidationError`.

### 6. Konfigurasi CORS & Graceful Shutdown
- **CORS (`app.js`)**: Dikonfigurasi lewat variabel `CORS_ORIGIN` di `.env` agar frontend dapat melakukan request lintas origin.
- **Graceful Shutdown (`server.js`)**: Menangani sinyal `SIGINT` dan `SIGTERM` untuk menutup HTTP server dan memutus koneksi Prisma (`prisma.$disconnect()`) dengan aman.

### 7. Koleksi Pengujian API (`postman_collection.json`)
Tersedia file export Postman Collection v2.1 yang mencakup skenario uji **positif** dan **negatif** untuk seluruh endpoint (`/api/health`, `/api/categories`, `/api/plants`).

---

## Struktur Folder

```text
backend/
├── prisma/
│   ├── migrations/
│   │   └── 20261208151306_init/
│   │       └── migration.sql
│   ├── schema.prisma
│   └── seed.js
├── src/
│   ├── config/
│   │   └── app.config.js
│   ├── controllers/
│   │   ├── categoryController.js
│   │   └── plantController.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── validator.js
│   ├── routes/
│   │   ├── categoryRoutes.js
│   │   ├── index.js
│   │   └── plantRoutes.js
│   └── utils/
│       ├── prismaClient.js
│       └── response.js
├── .env
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
├── postman_collection.json
├── README.md
└── server.js
```

---

## Cara Menjalankan Project

1. **Siapkan MySQL & Environment**
   - Jalankan layanan **MySQL** (misalnya lewat XAMPP Control Panel) dan buat database kosong bernama `plant_collection`.
   - Salin `.env.example` menjadi `.env`, lalu sesuaikan bila kredensial MySQL Anda berbeda:
     ```env
     PORT=3000
     NODE_ENV=development
     DATABASE_URL="mysql://root:@localhost:3306/plant_collection"
     CORS_ORIGIN="*"
     ```

2. **Install Dependensi**
   ```bash
   npm install
   ```

3. **Migrasi & Seed Database**
   ```bash
   npx prisma migrate dev
   npm run prisma:seed
   ```

4. **Jalankan Server**
   - Mode development (auto-reload dengan `nodemon`):
     ```bash
     npm run dev
     ```
   - Mode produksi:
     ```bash
     npm start
     ```
   Server berjalan di `http://localhost:3000`.

---

## Dokumentasi Endpoint

Base URL: `http://localhost:3000/api`

### Health Check

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Mengecek status server API | `200` |

### Categories (`/api/categories`)

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories` | Mengambil semua kategori beserta daftar `plants` dan `_count` | `200` |
| `GET` | `/api/categories/:id` | Mengambil detail kategori berdasarkan ID | `200`, `400`, `404` |
| `POST` | `/api/categories` | Menambah kategori baru | `201`, `400`, `409` |
| `PUT` | `/api/categories/:id` | Memperbarui kategori (full update) | `200`, `400`, `404`, `409` |
| `PATCH` | `/api/categories/:id` | Memperbarui kategori (partial update) | `200`, `400`, `404`, `409` |
| `DELETE` | `/api/categories/:id` | Menghapus kategori yang belum memiliki tanaman | `204`, `400`, `404`, `409` |

**Contoh Request `POST /api/categories`:**
```json
{
  "name": "Bonsai"
}
```

### Plants (`/api/plants`)

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/plants` | Mengambil semua tanaman beserta `category`; mendukung `?categoryId=` dan `?search=` | `200`, `400` |
| `GET` | `/api/plants/:id` | Mengambil detail tanaman berdasarkan ID | `200`, `400`, `404` |
| `POST` | `/api/plants` | Menambah tanaman baru | `201`, `400` |
| `PUT` | `/api/plants/:id` | Memperbarui seluruh field tanaman | `200`, `400`, `404` |
| `PATCH` | `/api/plants/:id` | Memperbarui sebagian field tanaman | `200`, `400`, `404` |
| `DELETE` | `/api/plants/:id` | Menghapus tanaman berdasarkan ID | `204`, `400`, `404` |

**Contoh Request `POST /api/plants`:**
```json
{
  "name": "Fiddle Leaf Fig",
  "price": 225000,
  "careDate": "2026-12-20",
  "categoryId": 1
}
```

**Contoh Response Sukses (`201 Created`):**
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
    "category": {
      "id": 1,
      "name": "Indoor"
    }
  }
}
```

**Contoh Response Validasi Gagal (`400 Bad Request`):**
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

---

## Pengujian dengan Postman / Thunder Client

1. Jalankan server (`npm run dev`).
2. Impor file `postman_collection.json` ke **Postman** atau **Thunder Client**.
3. Pastikan variabel `baseUrl` bernilai `http://localhost:3000/api`.
4. Jalankan request di folder **Health Check**, **Categories**, dan **Plants** untuk menguji skenario positif maupun negatif.
