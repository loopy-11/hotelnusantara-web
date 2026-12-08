# PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Modul:** Admin Dashboard / CMS (Content Management System)
**Proyek:** Website Hotel Grand Nusantara
**Platform:** Web-based (Desktop-oriented, responsif untuk tablet)

---

## A. Project Overview
Modul ini adalah halaman khusus (back-office) yang digunakan oleh pengelola hotel (Admin) untuk mengelola konten yang tampil di Landing Page, serta memantau dan mengelola data pemesanan (booking) yang masuk dari tamu.

## B. Problem Statement
Saat ini, untuk mengubah informasi harga kamar, promo, atau melihat pesanan masuk, pengelola harus menghubungi developer atau mengecek pesan WhatsApp secara manual. Hal ini tidak efisien dan rawan terjadi kesalahan data (human error).

## C. Goals & Objectives
1. Menyediakan satu pusat kendali (dashboard) untuk mengelola data kamar dan promo.
2. Mempermudah admin dalam melihat dan merekap data pemesanan tamu.
3. Mengurangi ketergantungan pada developer untuk update konten harian.

## D. Target User (User Persona)
* **Nama:** Pak Andi (Persona fiktif)
* **Peran:** Manajer Operasional Hotel
* **Kebutuhan:** Ingin bisa mengubah harga kamar saat *high season* secara instan dan melihat daftar tamu yang akan datang minggu ini.
* **Kendala:** Tidak memiliki latar belakang IT, sehingga antarmuka CMS harus sangat mudah digunakan (user-friendly).

---

## E. Sitemap / Struktur Halaman Admin

| Urutan | Halaman | Tujuan |
|---|---|---|
| 1 | Halaman Login | Autentikasi keamanan sebelum masuk ke dashboard. |
| 2 | Dashboard Utama | Ringkasan statistik (total booking bulan ini, kamar terisi). |
| 3 | Manajemen Kamar | Tabel untuk Tambah/Edit/Hapus data kamar & harga. |
| 4 | Manajemen Promo | Tabel untuk mengatur banner promo yang aktif di landing page. |
| 5 | Data Pemesanan (Booking) | Tabel daftar tamu yang melakukan reservasi (dari form landing page). |

---

## F. Functional Requirements

| ID | Fitur | Kebutuhan / Perilaku | Prioritas |
|---|---|---|---|
| FR-A01 | Autentikasi Admin | Admin harus login menggunakan Email & Password. Jika salah, muncul pesan error. | High |
| FR-A02 | Proteksi Halaman | Jika belum login, user tidak bisa mengakses URL `/admin` (dilempar kembali ke halaman login). | High |
| FR-A03 | Kelola Kamar (CRUD) | Admin dapat menambah kamar baru, mengedit harga/fasilitas, dan menghapus kamar. | High |
| FR-A04 | Kelola Promo (CRUD) | Admin dapat mengunggah gambar promo dan mengatur masa berlakunya. | High |
| FR-A05 | Daftar Booking | Menampilkan data tamu (Nama, No HP, Tipe Kamar, Durasi, Total Biaya) yang masuk dari landing page. | High |
| FR-A06 | Ubah Status Booking | Admin dapat mengubah status pesanan (Contoh: *Pending* -> *Dikonfirmasi* -> *Selesai*). | Medium |
| FR-A07 | Logout | Admin dapat keluar dari sistem dengan aman. | High |
| FR-A08 | Kelola Konten Website | Admin dapat mengubah teks sambutan, mengunggah foto kamar, dan mengubah harga kamar via CMS. | High |

---

## G. Non-Functional Requirements
* **Keamanan:** Password harus ter-hash (tidak tersimpan sebagai teks biasa). Hanya email tertentu (admin) yang bisa login.
* **Integrasi:** Data kamar dan promo yang diubah di CMS harus langsung ter-update di Landing Page secara *real-time*.
* **UI/UX:** Menggunakan desain *clean* dan tabel yang rapi. Tidak perlu banyak animasi, prioritaskan kecepatan dan kemudahan membaca data.

---

## H. Technology Stack (Sesuai Arsitektur)
* **Frontend CMS:** HTML5, CSS (Bootstrap 5), JavaScript.
* **Backend & Database:** Firebase (Firestore untuk database kamar & booking, Firebase Auth untuk login).
* **Hosting:** Vercel (disatukan dengan landing page atau sub-domain terpisah).
* **Storage Gambar:** Firebase Storage atau Cloudinary (untuk upload foto kamar/promo).

---

## I. Acceptance Criteria (Kriteria Penerimaan)

| ID | Kriteria (Dinyatakan Selesai Jika...) |
|---|---|
| AC-A01 | Halaman dashboard tidak bisa diakses (redirect ke login) jika belum memasukkan email & password yang benar. |
| AC-A02 | Saat admin mengubah harga kamar di CMS dan menekan "Simpan", harga di Landing Page langsung berubah saat di-refresh. |
| AC-A03 | Data tamu yang mengisi form booking di Landing Page otomatis muncul di tabel "Data Pemesanan" di CMS. |
| AC-A04 | Admin bisa mengunggah foto kamar baru tanpa error. |

---

## J. Timeline & Deliverables
* **Hari 1:** Setup project Firebase (Auth & Database) dan inisialisasi konfigurasi.
* **Hari 2:** Pembuatan halaman Login dan proteksi rute.
* **Hari 3:** Pembuatan halaman Kelola Kamar (tampilan tabel & fungsi simpan ke database).
* **Hari 4:** Pembuatan halaman Data Pemesanan.
* **Hari 5:** Testing integrasi antara Landing Page dan CMS (Pastikan alur booking berjalan lancar).