<div align="center">

# 📚 Bookshelf API

### RESTful API untuk Manajemen Koleksi Buku

[![Node.js](https://img.shields.io/badge/Node.js-v20.x-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18.2-blue.svg)](https://expressjs.com/)
[![ESLint](https://img.shields.io/badge/ESLint-Airbnb-purple.svg)](https://eslint.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

[Fitur](#-fitur) • [Instalasi](#-instalasi) • [API Endpoints](#-api-endpoints) • [Testing](#-testing)

</div>

---

## 🛠️ Tech Stack

| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| **Node.js** | v20.x | JavaScript Runtime |
| **Express.js** | 4.18.2 | Web Framework |
| **nanoid** | 3.3.7 | Unique ID Generator |
| **ESLint** | 8.57.1 | Code Linter (Airbnb Style) |

---

## ✨ Fitur

### 🎯 Fitur Utama
- 📝 **Create** - Menambah buku baru dengan validasi lengkap
- 📖 **Read** - Melihat daftar semua buku atau detail spesifik
- ✏️ **Update** - Mengubah data buku berdasarkan ID
- 🗑️ **Delete** - Menghapus buku dari koleksi

### 🚀 Fitur Tambahan
- 🔍 **Filter by Name** - Pencarian buku berdasarkan nama (case-insensitive)
- 📚 **Filter by Reading Status** - Filter buku yang sedang/tidak dibaca
- ✅ **Filter by Finished Status** - Filter buku yang sudah/belum selesai
- 🛡️ **Input Validation** - Validasi data untuk keamanan
- ⚠️ **Error Handling** - Penanganan error yang konsisten
- 📏 **Code Quality** - ESLint dengan Airbnb style guide

---

## 📦 Instalasi

### 1️⃣ Clone atau Download Project

```bash
cd bookshelf-api
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Jalankan Aplikasi

**Production Mode:**
```bash
npm run start
```

**Development Mode (dengan auto-reload):**
```bash
npm run start-dev
```

### 4️⃣ Akses API

Server akan berjalan di:
```
http://localhost:9000
```

---

## 📁 Struktur Project

```
bookshelf-api/
├── 📂 src/
│   ├── 🚀 server.js       # Entry point aplikasi
│   ├── ⚙️  handler.js      # Business logic & handlers
│   └── 💾 books.js        # In-memory data storage
├── 📋 .eslintrc.json      # ESLint configuration
├── 📦 package.json        # Dependencies & scripts
├── 🔒 package-lock.json   # Dependency lock file
└── 📖 README.md           # Dokumentasi
```

---

## 🌐 API Endpoints

### 📝 1. Menambah Buku
```http
POST /books
```

**Request Body:**
```json
{
  "name": "Buku A",
  "year": 2010,
  "author": "John Doe",
  "summary": "Lorem ipsum dolor sit amet",
  "publisher": "Dicoding Indonesia",
  "pageCount": 100,
  "readPage": 25,
  "reading": false
}
```

**Response Success (201):**
```json
{
  "status": "success",
  "message": "Buku berhasil ditambahkan",
  "data": {
    "bookId": "1L7ZtDUFeGs7VlEt"
  }
}
```

**Response Error (400):**
```json
{
  "status": "fail",
  "message": "Gagal menambahkan buku. Mohon isi nama buku"
}
```

### 📖 2. Mendapatkan Semua Buku
```http
GET /books
```

**Query Parameters (Opsional):**
- `?name=dicoding` - Filter berdasarkan nama (case-insensitive)
- `?reading=1` - Buku yang sedang dibaca (0 = tidak dibaca, 1 = sedang dibaca)
- `?finished=1` - Buku yang sudah selesai (0 = belum selesai, 1 = sudah selesai)

**Response (200):**
```json
{
  "status": "success",
  "data": {
    "books": [
      {
        "id": "Qbax5Oy7L8WKf74l",
        "name": "Buku A",
        "publisher": "Dicoding Indonesia"
      }
    ]
  }
}
```

### 🔍 3. Mendapatkan Detail Buku
```http
GET /books/{bookId}
```

**Response Success (200):**
```json
{
  "status": "success",
  "data": {
    "book": {
      "id": "aWZBUW3JN_VBE-9I",
      "name": "Buku A",
      "year": 2010,
      "author": "John Doe",
      "summary": "Lorem ipsum dolor sit amet",
      "publisher": "Dicoding Indonesia",
      "pageCount": 100,
      "readPage": 25,
      "finished": false,
      "reading": false,
      "insertedAt": "2021-03-04T09:11:44.598Z",
      "updatedAt": "2021-03-04T09:11:44.598Z"
    }
  }
}
```

**Response Error (404):**
```json
{
  "status": "fail",
  "message": "Buku tidak ditemukan"
}
```

### ✏️ 4. Mengubah Data Buku
```http
PUT /books/{bookId}
```

**Request Body:** (sama seperti POST)

**Response Success (200):**
```json
{
  "status": "success",
  "message": "Buku berhasil diperbarui"
}
```

**Response Error (404):**
```json
{
  "status": "fail",
  "message": "Gagal memperbarui buku. Id tidak ditemukan"
}
```

### 🗑️ 5. Menghapus Buku
```http
DELETE /books/{bookId}
```

**Response Success (200):**
```json
{
  "status": "success",
  "message": "Buku berhasil dihapus"
}
```

**Response Error (404):**
```json
{
  "status": "fail",
  "message": "Buku gagal dihapus. Id tidak ditemukan"
}
```

---

## 🧪 Testing

### ✅ Code Quality Check (ESLint)

```bash
npm run lint
```

atau

```bash
npx eslint .
```

### 📮 Testing dengan Postman
1. Buat request baru di Postman
2. Set method dan URL sesuai endpoint yang ingin ditest
3. Untuk POST/PUT, tambahkan body JSON dengan properti yang diperlukan
4. Klik Send untuk melihat response

### 💻 Testing dengan cURL
```bash
# Test GET semua buku
curl http://localhost:9000/books

# Test POST tambah buku
curl -X POST http://localhost:9000/books \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Buku Test",
    "year": 2024,
    "author": "Author Test",
    "summary": "Summary test",
    "publisher": "Publisher Test",
    "pageCount": 100,
    "readPage": 50,
    "reading": true
  }'

# Test GET detail buku (ganti {id} dengan ID buku)
curl http://localhost:9000/books/{id}

# Test PUT update buku (ganti {id} dengan ID buku)
curl -X PUT http://localhost:9000/books/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Buku Updated",
    "year": 2024,
    "author": "Author Updated",
    "summary": "Summary updated",
    "publisher": "Publisher Updated",
    "pageCount": 200,
    "readPage": 100,
    "reading": false
  }'

# Test DELETE hapus buku (ganti {id} dengan ID buku)
curl -X DELETE http://localhost:9000/books/{id}
```

---

## 🛡️ Validasi

API ini dilengkapi dengan validasi untuk memastikan integritas data:

### ✅ Validasi Input (POST/PUT)
| Validasi | Deskripsi |
|----------|-----------|
| **name** | Tidak boleh kosong |
| **readPage** | Tidak boleh lebih besar dari **pageCount** |
| **All Fields** | Semua field wajib diisi |

### ⚠️ HTTP Status Codes
| Code | Status | Deskripsi |
|------|--------|-----------|
| **200** | OK | Request berhasil (GET, PUT, DELETE) |
| **201** | Created | Buku berhasil ditambahkan (POST) |
| **400** | Bad Request | Validasi gagal |
| **404** | Not Found | ID buku tidak ditemukan |

---

## 📌 Catatan Penting

> ⚠️ **Data Storage**: Data disimpan dalam **memory (array)**, sehingga akan hilang saat server restart.

| Item | Keterangan |
|------|------------|
| 💾 **Storage** | In-memory array (non-persistent) |
| 🔌 **Port** | 9000 (sesuai requirement Dicoding) |
| 🆔 **ID Generator** | nanoid v3 (unique & secure) |
| 🚀 **Production** | Disarankan menggunakan database (MongoDB, PostgreSQL, dll) |

---

---

<div align="center">

### 🎓 Submission Project

**Membuat Aplikasi Back-End untuk Pemula**

Made with ❤️ by [Afrizal Ilza Munadhif](https://github.com/ustadzCoding-dev)

⭐ **Star this repo if you find it helpful!**

</div>
