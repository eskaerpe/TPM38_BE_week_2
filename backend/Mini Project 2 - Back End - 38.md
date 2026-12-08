## **Mini Project 2 \- Back End**

**PT Kreativa Inovasi** baru saja menerima tanggapan positif dari klien setelah melihat prototipe antarmuka awal. Klien meminta aplikasi tersebut dikembangkan menjadi sistem berarsitektur Client-Server yang sesungguhnya dengan backend **Express.js**, basis data **MySQL**, dan **Prisma ORM**.

### **Deskripsi Proyek**

Tugas Anda adalah membangun **REST API** server menggunakan **Express.js**, **MySQL**, dan **Prisma ORM**, lalu menghubungkan aplikasi frontend dari Mini Project 1 agar membaca dan menyimpan data secara persistent ke database.

### **Syarat Proyek:**

1. **Menggunakan tema proyek Week 1**. Buat repository baru untuk Week 2 dengan mengcopy proyek Week 1 dan mengubah/menambah fitur sesuai ketentuan Week 2  
2. **Database & Schema Prisma (Relasi 1-to-N):**  
   * **Setup Database**: Menggunakan database MySQL yang terhubung melalui Prisma ORM (schema.prisma dan file .env)  
   * **Model & Relasi**: Membuat minimal 2 model dengan relasi 1-to-Many (1:N), misalnya model Category dan Item.  
   * **Database Seeder**: Mengimplementasikan prisma/seed.js untuk mengisi database dengan minimal 20 data dummy menggunakan Prisma Client.  
3. **Arsitektur Express.js & REST API CRUD Lengkap:**  
   * **Struktur MVC / Router:** Menggunakan express.Router() untuk mengelompokkan rute API dan memisahkan logika ke dalam controllers.  
   * **Endpoint CRUD Persistent:**   
     1. GET /api/\[resource\]: Mengambil seluruh daftar data (mendukung pemanggilan relasi dengan include/select)  
     2. GET /api/\[resource\]/:id: Mengambil detail data berdasarkan ID  
     3. POST /api/\[resource\]: Menambahkan data baru ke database via prisma.\[model\].create()  
     4. PUT / PATCH /api/\[resource\]/:id: Memperbarui data yang ada via prisma.\[model\].update()  
     5. DELETE /api/\[resource\]/:id: Menghapus data dari database via prisma.\[model\].delete()  
   * **Standardisasi HTTP Response & Error Handling:**   
     1. Menggunakan HTTP status codes yang sesuai (200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Server Error)  
     2. Mengimplementasikan middleware error handling global (try...catch & error middleware) untuk menangani input invalid, data tidak ditemukan, atau error Prisma  
4. **Pengujian API (API Testing Collection):**  
   * Menguji seluruh endpoint REST API (positif dan negatif) menggunakan Postman atau Thunder Client sebelum dihubungkan ke frontend  
   * Menyertakan file Export Collection Postman/Thunder Client di dalam repository  
5. **Integrasi Frontend (UI Week 1 ke REST API):**  
   * Konfigurasi CORS pada Express server (cors middleware) agar frontend dapat melakukan HTTP request tanpa terhalang isu cross-origin  
   * Mengganti sistem penyimpanan array sementara pada halaman HTML Week 1 dengan pemanggilan REST API menggunakan fetch() dan async/await  
   * Menampilkan status loading atau pesan error saat proses sinkronisasi data dengan backend  
6. **Struktur Folder yang Direkomendasikan:**  
   TPM\_BE\_MiniProject2\_\[NAMA\]\_\[KELAS\]/  
   ├── prisma/  
   │   ├── schema.prisma  
   │   ├── migrations/  
   │   │   └── (file migration otomatis)  
   │   └── seed.js  
   ├── src/  
   │   ├── config/  
   │   │   └── app.config.js  
   │   ├── controllers/  
   │   │   ├── categoryController.js  
   │   │   └── itemController.js  
   │   ├── routes/  
   │   │   ├── index.js  
   │   │   ├── categoryRoutes.js  
   │   │   └── itemRoutes.js  
   │   ├── middlewares/  
   │   │   ├── errorHandler.js  
   │   │   └── validator.js  
   │   └── utils/  
   │       ├── prismaClient.js  
   │       └── response.js  
   ├── node\_modules/  
   ├── .env  
   ├── .env.example  
   ├── .gitignore  
   ├── package.json  
   ├── package-lock.json  
   ├── app.js  
   ├── server.js  
   ├── postman\_collection.json  
   └── README.md

### **Pengumpulan Proyek**

1. Buat *repository* GitHub:  
   **TPM\_BE\_MiniProject2\_\[NAMA\]\_\[KELAS\]**  
2. Upload seluruh file proyek termasuk .env.example, prisma/seed.js, serta file export Postman/Thunder Client collection.  
3. Membagikan tautan *repository* GitHub Anda pada google form:  
   [https\://bncc.in/PengumpulanMiniProjectTPM38](https://bncc.in/PengumpulanMiniProjectTPM38)   
4. **Deadline:** Sebelum week ke-3 dimulai.