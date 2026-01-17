# Setup Instructions

## Frontend (Next.js)

1. Install dependencies:
```bash
cd fe-netjs-25
npm install
```

2. Setup environment variables:
   - Copy `.env.example` to `.env.local`
   - Update `NEXT_PUBLIC_API_URL` dengan URL Laravel API Anda (default: http://localhost:8000/api)

3. Run development server:
```bash
npm run dev
```

Aplikasi akan berjalan di http://localhost:3000

## Backend (Laravel)

1. Pastikan Laravel API sudah berjalan di http://localhost:8000

2. Pastikan database sudah dikonfigurasi dan migrations sudah dijalankan:
```bash
cd laravel_api_25
php artisan migrate
```

3. Pastikan Sanctum sudah terinstall dan dikonfigurasi dengan benar

4. Pastikan CORS sudah dikonfigurasi untuk mengizinkan request dari frontend

## Fitur yang Tersedia

1. **Authentication**
   - Login
   - Register
   - Logout

2. **Product Category CRUD**
   - Create, Read, Update, Delete kategori produk

3. **Product CRUD**
   - Create, Read, Update, Delete produk
   - Relasi dengan Product Category

4. **Product Variant CRUD**
   - Create, Read, Update, Delete varian produk
   - Relasi dengan Product
   - Menampilkan harga dan stok

5. **DOM Manipulation**
   - Animasi pada form dan tabel
   - Notifikasi sukses/error
   - Highlight untuk stok rendah

## Catatan

- Pastikan Laravel API berjalan sebelum mengakses frontend
- Jika terjadi error CORS, pastikan konfigurasi CORS di Laravel sudah benar
- Token authentication menggunakan Laravel Sanctum
