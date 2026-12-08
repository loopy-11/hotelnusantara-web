# Deploy Hotel Grand Nusantara ke Vercel

Project ini adalah situs statis (HTML, CSS, JavaScript) tanpa proses build.
Semua aset lokal memakai path relatif, jadi bisa langsung di-hosting di Vercel.

## 1. Persiapan Firebase (wajib sebelum testing)

1. **Authentication → Sign-in method**: aktifkan **Email/Password**.
2. **Authentication → Users**: pastikan akun admin sudah dibuat.
3. **Firestore Database → Rules**: tempel isi `firestore.rules`, lalu **Publish**.
4. **Authentication → Settings → Authorized domains**: tambahkan domain Vercel
   (mis. `hotelnusantara-com.vercel.app`) dan domain custom jika ada.
5. Jika API key Firebase dibatasi per HTTP referrer, tambahkan juga domain Vercel.

> `firebase-config.js` berisi konfigurasi web Firebase (API key, project ID, dll).
> Konfigurasi ini memang bersifat publik dan aman untuk di-commit. Jangan
> meng-commit service account key / file `.env` berisi secret server.

## 2. Deploy lewat dashboard Vercel (disarankan)

1. Buat repository GitHub, lalu push project ini:
   ```bash
   git init
   git add .
   git commit -m "Siap deploy ke Vercel"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Buka <https://vercel.com/new>, pilih **Import Git Repository**.
3. Pilih repository project ini.
4. Isi konfigurasi:
   - **Framework Preset**: `Other`
   - **Root Directory**: `./`
   - **Build Command**: kosongkan
   - **Output Directory**: kosongkan (atau `.`)
   - **Install Command**: kosongkan
5. Klik **Deploy**.
6. Setelah selesai, buka domain Vercel:
   - Landing page: `https://DOMAIN-ANDA.vercel.app/`
   - Admin: `https://DOMAIN-ANDA.vercel.app/admin`
7. Tambahkan domain tersebut ke **Firebase Authentication → Authorized domains**.

## 3. Deploy lewat Vercel CLI

Vercel CLI sudah terpasang di mesin ini. Dari folder project:

```bash
vercel login
vercel link        # hanya jika project belum terhubung
vercel             # deploy preview
vercel --prod      # deploy production
```

`.vercel/` berisi ID project lokal dan sudah masuk `.gitignore`, jadi tidak
ikut ter-commit.

## 4. Setelah deploy — checklist

- [ ] Buka landing page, pastikan data kamar & promo tampil dari Firestore.
- [ ] Login admin di `/admin` dengan akun Firebase Auth.
- [ ] Tambah/edit kamar, lalu refresh landing page.
- [ ] Tambah/edit promo, lalu refresh landing page.
- [ ] Isi form booking, cek data masuk di dashboard admin.
- [ ] Pastikan `firestore.rules` versi terbaru sudah dipublish.

## 5. Catatan

- `vercel.json` mengaktifkan `cleanUrls`, sehingga `admin.html` dapat diakses
  lewat `/admin` (tanpa `.html`).
- Jangan gunakan `file://` untuk testing Firebase Auth; gunakan `localhost`
  atau domain HTTPS Vercel.
- Semua URL CDN (Bootstrap, Bootstrap Icons, Firebase SDK) memakai HTTPS dan
  tidak terpengaruh proses deploy.
