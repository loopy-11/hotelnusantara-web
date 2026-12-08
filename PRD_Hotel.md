# PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Proyek:** Landing Page Hotel Grand Nusantara (Simulasi)
**Materi:** PKL RPL / Web Development
**Hasil Akhir:** Dokumen PRD sebagai acuan desain dan pengembangan

---

## A. Project Overview

| Elemen | Detail |
|---|---|
| **Nama proyek** | Landing Page Hotel Grand Nusantara (nama simulasi) |
| **Jenis produk** | Website promosi satu halaman (single-page landing page) |
| **Platform** | Website responsif: desktop, tablet, ponsel |
| **Ringkasan** | Website yang menampilkan informasi kamar, fasilitas, lokasi, dan promo, serta mengarahkan tamu untuk melakukan reservasi melalui WhatsApp, formulir booking, atau sistem reservasi online. |

---

## B. Background / Latar Belakang

Calon tamu membutuhkan informasi yang cepat dan terpercaya sebelum memesan kamar: tipe kamar, harga, fasilitas, lokasi, kebijakan check-in/check-out, dan promo yang sedang berlangsung. Informasi yang tersebar di media sosial dan OTA (Online Travel Agent) membuat tamu harus membandingkan banyak sumber. Landing page resmi menyatukan semua informasi tersebut dan menjadi kanal reservasi langsung (direct booking) yang menguntungkan hotel karena mengurangi komisi pihak ketiga.

---

## C. Problem Statement

1. Calon tamu kesulitan menemukan info kamar, tarif, dan fasilitas secara lengkap dan terpercaya dalam satu tempat.
2. Proses reservasi melalui OTA menambah biaya komisi dan tamu tidak mendapat harga terbaik.
3. Hotel belum memiliki kanal resmi yang menonjolkan keunggulan (view, lokasi, fasilitas) dengan cara yang meyakinkan.
4. Pertanyaan berulang (parkir, sarapan, early check-in) membanjiri admin karena tidak ada FAQ.

---

## D. Goals & Objectives

- Menyediakan informasi kamar, fasilitas, tarif, dan promo dalam satu halaman terstruktur.
- Meningkatkan direct booking melalui formulir reservasi dan WhatsApp.
- Mengurangi beban pertanyaan berulang melalui FAQ.
- Membangun kepercayaan melalui galeri, testimoni, dan informasi kebijakan yang transparan.
- **Metrik terukur (contoh):** 30% pengunjung menekan CTA reservasi; form submission ≥ 20/bulan; bounce rate < 50%.

---

## E. Target Audience

- **Wisatawan domestik** (keluarga, pasangan) yang merencanakan liburan.
- **Wisatawan bisnis** yang butuh kamar dekat pusat kota/bandara dengan fasilitas kerja.
- **Tamu transit** yang membutuhkan stay singkat.
- **Event organizer / rombongan** yang mencari venue dan block booking.

---

## F. User Persona

| Elemen | Persona 1: Rina (Wisatawan Keluarga) | Persona 2: Budi (Business Traveler) |
|---|---|---|
| **Profil** | 34 tahun, ibu rumah tangga, merencanakan liburan keluarga | 41 tahun, sales manager, perjalanan dinas 2–3x/bulan |
| **Kebutuhan** | Kamar family, kolam renang anak, sarapan, parkir luas | Kamar dekat pusat bisnis, Wi-Fi cepat, meja kerja, check-in cepat |
| **Kendala** | Tidak tahu harga akhir & kebijakan anak | Tidak tahu fasilitas kerja & kebijakan invoice |
| **Tindakan diharapkan** | Bandingkan kamar → cek promo → isi form reservasi/WA | Cek tipe kamar → tanya ketersediaan via WA → booking |

---

## G. User Journey / Alur Pengguna

1. Pengunjung membuka landing page (dari Google/IG Ads).
2. Melihat hero + promo unggulan.
3. Scroll ke **Tipe Kamar** → membandingkan harga & fasilitas.
4. Melihat **Fasilitas Hotel** (kolam, gym, restoran, meeting room).
5. Mengecek **Lokasi** di peta & jarak dari tempat penting.
6. Membaca **Testimoni** dan **FAQ**.
7. Memilih aksi: **isi Form Reservasi** atau **klik WhatsApp** dengan pesan otomatis (tipe kamar + tanggal).
8. Menerima konfirmasi dari admin.

---

## H. Sitemap / Struktur Landing Page

| Urutan | Bagian | Tujuan |
|---|---|---|
| 1 | Navbar (sticky) | Navigasi ke semua bagian + tombol "Pesan Sekarang" |
| 2 | Hero + Promo Banner | Daya tarik utama, foto hotel, CTA reservasi |
| 3 | Tentang Hotel | Profil singkat, bintang, penghargaan |
| 4 | Tipe Kamar & Tarif | Kartu kamar: foto, fasilitas, harga, tombol booking |
| 5 | Fasilitas Hotel | Ikon & deskripsi: kolam, gym, spa, restoran, meeting room, parkir, Wi-Fi |
| 6 | Promo & Paket | Penawaran spesial (staycation, long weekend, corporate rate) |
| 7 | Galeri | Foto kamar, area publik, restoran |
| 8 | Lokasi & Peta | Alamat, embedded map, jarak ke bandara/pusat kota |
| 9 | Testimoni Tamu | Ulasan + rating bintang |
| 10 | FAQ | Pertanyaan umum (check-in, sarapan, parkir, refund) |
| 11 | Form Reservasi | Nama, kontak, tipe kamar, tanggal check-in/out, jumlah tamu |
| 12 | Kontak & Footer | Telepon, WhatsApp, email, media sosial, kebijakan |

---

## I. Functional Requirements

| ID | Fitur | Kebutuhan / perilaku | Prioritas |
|---|---|---|---|
| FR-01 | Navigasi sticky | Menu mengarah ke section; navbar tetap terlihat saat scroll | High |
| FR-02 | Hero & CTA | Judul, foto utama, tombol "Pesan Sekarang" & "Lihat Kamar" | High |
| FR-03 | Daftar tipe kamar | Kartu berisi foto, nama kamar, fasilitas, tarif mulai, tombol booking | High |
| FR-04 | Filter/sorting kamar | Filter berdasarkan kapasitas & rentang harga (opsional) | Medium |
| FR-05 | Form reservasi | Input nama, no. HP, email, tipe kamar, tanggal check-in/out, jumlah tamu; validasi wajib isi & format tanggal | High |
| FR-06 | WhatsApp CTA dinamis | Tombol WA membuka chat dengan pesan otomatis berisi tipe kamar & tanggal yang dipilih | High |
| FR-07 | Galeri foto | Grid foto dengan lightbox; hanya foto yang disetujui | Medium |
| FR-08 | Promo & paket | Menampilkan promo aktif beserta syarat & periode | High |
| FR-09 | Embedded map | Menampilkan lokasi hotel dan tombol "Buka di Google Maps" | Medium |
| FR-10 | Testimoni | Menampilkan ulasan tamu dengan rating bintang | Medium |
| FR-11 | FAQ accordion | Pengunjung bisa membuka/menutup jawaban | Medium |
| FR-12 | Tombol floating WA | Tombol WA melayang di semua posisi scroll (mobile) | Medium |
| FR-13 | Cek ketersediaan (integrasi) | Menghubungkan ke sistem booking/PMS hotel (opsional, fase 2) | Low |
| FR-14 | Multi-bahasa (ID/EN) | Toggle bahasa untuk tamu internasional (opsional) | Low |

---

## J. Non-Functional Requirements

- **Responsif:** nyaman di ponsel, tablet, desktop; navigasi mobile berupa hamburger menu.
- **Performa:** gambar dikompresi & lazy-load; target load < 3 detik di 4G.
- **Kompatibilitas:** Chrome, Edge, Safari, Firefox versi terbaru.
- **Aksesibilitas:** kontras teks memadai, alt text pada gambar kamar, tombol mudah dikenali.
- **Keamanan:** form dilindungi validasi & anti-spam (captcha/honeypot); data tamu tidak diekspos; tautan eksternal pakai `rel="noopener"`.
- **SEO dasar:** meta title/description, structured data Hotel (schema.org), sitemap.

---

## K. UI/UX Requirements

- Desain elegan, bersih, dan premium sesuai identitas hotel (warna netral + aksen emas/biru).
- Foto berkualitas tinggi sebagai elemen utama (hero & kartu kamar).
- Hierarki judul jelas; tipografi mudah dibaca; jarak antar elemen cukup.
- CTA reservasi selalu terlihat (sticky navbar + floating WA di mobile).
- **Mobile-first:** mayoritas tamu mengakses lewat ponsel.
- Harga ditampilkan transparan ("mulai dari Rp…") beserta keterangan pajak.

---

## L. Technology Stack

- **Struktur:** HTML5
- **Tampilan:** CSS3 + Bootstrap 5 (responsif)
- **Interaksi:** JavaScript (accordion FAQ, lightbox galeri, validasi form, generate link WA)
- **Peta:** Google Maps Embed API
- **Hosting:** Netlify / Vercel
- **Form:** Netlify Forms atau Formspree (tanpa backend)
- **Fase 2 (opsional):** integrasi PMS/booking engine, CMS untuk update kamar & promo

---

## M. Acceptance Criteria

| ID | Kriteria proyek dinyatakan memenuhi |
|---|---|
| AC-01 | Semua bagian utama tampil dan dapat diakses dari navigasi (desktop & mobile). |
| AC-02 | Tombol WhatsApp membuka nomor tujuan yang benar dengan pesan otomatis berisi tipe kamar & tanggal. |
| AC-03 | Form reservasi menolak input kosong/format salah dan menampilkan pesan error yang jelas. |
| AC-04 | Data kamar, tarif, dan promo sesuai data resmi yang disetujui manajemen hotel. |
| AC-05 | Halaman nyaman di ponsel & desktop tanpa elemen penting terpotong. |
| AC-06 | Semua foto galeri tampil dan lightbox berfungsi; tidak ada gambar rusak. |
| AC-07 | Peta menampilkan lokasi hotel yang benar dan tautan ke Google Maps berfungsi. |
| AC-08 | FAQ dapat dibuka/ditutup dan jawaban sesuai kebijakan resmi hotel. |
| AC-09 | Tidak ada tautan utama rusak; halaman diuji di browser target. |
| AC-10 | Skor performa (Lighthouse) minimal 80 untuk mobile. |

---

## N. Timeline & Deliverables

| Hari | Aktivitas |
|---|---|
| 1 | Analisis kebutuhan & wawancara brief manajemen hotel |
| 2 | Target audience, persona, user journey |
| 3 | Sitemap, daftar fitur & prioritas |
| 4 | Penyusunan PRD |
| 5 | Review & revisi dengan pembimbing/klien |

**Deliverables tahap PRD:** dokumen PRD, sitemap, user flow, wireframe kasar, daftar asumsi & pertanyaan yang perlu dikonfirmasi manajemen hotel.

---

## O. Asumsi, Batasan & Pertanyaan Terbuka

**Asumsi:**
- Foto kamar & hotel tersedia dan berhak dipublikasikan.
- Harga & promo dapat berubah; konten akan diupdate manual atau via CMS fase 2.
- Reservasi awal via WhatsApp/form, belum terhubung ke PMS.

**Pertanyaan untuk klien:**
1. Apakah harga sudah termasuk pajak & sarapan?
2. Kebijakan pembatalan & refund seperti apa?
3. Apakah perlu integrasi pembayaran online (midtrans/Xendit)?
4. Nomor WhatsApp & email resmi reservasi?
5. Apakah perlu versi bahasa Inggris?

---

## P. Checklist Sebelum PRD Diserahkan

- [x] Tujuan proyek & masalah dijelaskan
- [x] Target pengguna & persona ditentukan
- [x] Struktur halaman & user flow dibuat
- [x] Setiap fitur punya deskripsi & prioritas
- [x] Kebutuhan non-fungsional & teknologi dicatat
- [x] Kriteria penerimaan dapat diuji
- [x] Asumsi, batasan & pertanyaan terbuka dicatat
- [ ] Dokumen diperiksa & disetujui pembimbing PKL

---

*Catatan: Ini contoh pembelajaran. Detail proyek nyata (nama hotel, tarif, kebijakan, nomor kontak) harus dikonfirmasi kepada pemilik proyek atau pembimbing PKL sebelum coding dimulai.*