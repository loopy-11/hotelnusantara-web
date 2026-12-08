/* ============================================================
   KONFIGURASI FIREBASE — Hotel Grand Nusantara
   ============================================================
   File ini dipakai oleh halaman publik (index.html) dan
   admin panel (admin.html).

   YANG MASIH PERLU DISIAPKAN DI FIREBASE CONSOLE:
   1. Authentication > Sign-in method > aktifkan provider
      "Email/Password".
   2. Authentication > Users > Add user, lalu buat akun admin
      (email + password). Akun inilah yang dipakai untuk login
      di admin.html.
   3. Firestore Database > Create database (mode production).
   4. Firestore Database > Rules > tempel isi firestore.rules,
      lalu klik Publish.
   5. Authentication > Settings > Authorized domains > tambahkan
      domain hosting Anda (localhost sudah otomatis diizinkan).
   ============================================================ */

const firebaseConfig = {
  apiKey: "AIzaSyArMpy9739fz2RdwitLZJzZb3o3n6GuMlM",
  authDomain: "hotel-grand-nusantara.firebaseapp.com",
  projectId: "hotel-grand-nusantara",
  storageBucket: "hotel-grand-nusantara.firebasestorage.app",
  messagingSenderId: "716884871892",
  appId: "1:716884871892:web:99f7a9f74016d4af6dc941",
  measurementId: "G-FG7BV3VGYE"
};

(function () {
  const nilai = Object.values(firebaseConfig);
  const belumDiisi = nilai.some(function (v) {
    return !v || String(v).indexOf("GANTI") === 0;
  });

  window.GN_FIREBASE_TERKONFIGURASI = false;

  if (typeof firebase === "undefined") {
    console.warn("[Firebase] SDK belum termuat. Periksa koneksi internet dan tag <script> Firebase.");
    return;
  }

  if (belumDiisi) {
    console.warn("[Firebase] firebase-config.js belum diisi. Salin konfigurasi dari Firebase Console.");
    return;
  }

  try {
    firebase.initializeApp(firebaseConfig);
    if (typeof firebase.auth === "function") window.gnAuth = firebase.auth();
    if (typeof firebase.firestore === "function") window.gnDb = firebase.firestore();
    window.GN_FIREBASE_TERKONFIGURASI = !!(window.gnAuth || window.gnDb);
    console.info("[Firebase] Terhubung ke project:", firebaseConfig.projectId);
  } catch (err) {
    console.error("[Firebase] Gagal inisialisasi:", err);
  }
})();
