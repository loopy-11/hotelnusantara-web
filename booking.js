/* ============================================================
   PENYIMPANAN BOOKING KE FIRESTORE
   ============================================================
   Dipakai oleh form reservasi di index.html.
   Memerlukan:
   - SDK Firebase compat (app + firestore) sudah dimuat
   - firebase-config.js sudah diisi
   ============================================================ */

(function () {
  "use strict";

  // Harga kamar per malam diambil dari koleksi Firestore "kamar"
  // (diisi otomatis oleh landing-content.js saat halaman dimuat).
  const HARGA_KAMAR = {};

  const PAJAK_LAYANAN = 0.10; // 10% sesuai kebijakan hotel

  /**
   * Perbarui daftar harga kamar dari data Firestore.
   * @param {Array<Object>} daftar - array dokumen kamar ({ nama, harga, ... })
   */
  function setDaftarKamar(daftar) {
    Object.keys(HARGA_KAMAR).forEach(function (k) {
      delete HARGA_KAMAR[k];
    });
    (daftar || []).forEach(function (k) {
      if (k && k.nama) HARGA_KAMAR[k.nama] = Number(k.harga) || 0;
    });
  }

  function hitungMalam(checkin, checkout) {
    const masuk = new Date(checkin + "T00:00:00");
    const keluar = new Date(checkout + "T00:00:00");
    const selisih = Math.round((keluar - masuk) / 86400000);
    return Number.isFinite(selisih) && selisih > 0 ? selisih : 0;
  }

  function hitungBiaya(kamar, checkin, checkout) {
    const malam = hitungMalam(checkin, checkout);
    const hargaPerMalam = HARGA_KAMAR[kamar] || 0;
    const subtotal = hargaPerMalam * malam;
    const pajak = Math.round(subtotal * PAJAK_LAYANAN);

    return {
      malam: malam,
      hargaPerMalam: hargaPerMalam,
      subtotal: subtotal,
      pajak: pajak,
      total: subtotal + pajak
    };
  }

  /**
   * Simpan satu reservasi ke koleksi "bookings".
   * @param {Object} data - { nama, kontak, email, kamar, checkin, checkout, tamu, permintaan }
   * @returns {Promise<Object>} id dokumen + rincian biaya
   */
  async function simpan(data) {
    if (!window.GN_FIREBASE_TERKONFIGURASI || !window.gnDb) {
      const err = new Error("Firebase belum dikonfigurasi. Isi firebase-config.js dengan kredensial project Anda.");
      err.code = "firebase/not-configured";
      throw err;
    }

    if (!data || !data.nama || !data.kamar || !data.checkin || !data.checkout) {
      const err = new Error("Data reservasi belum lengkap.");
      err.code = "booking/incomplete";
      throw err;
    }

    const biaya = hitungBiaya(data.kamar, data.checkin, data.checkout);
    if (biaya.malam < 1) {
      const err = new Error("Tanggal check-out harus setelah check-in.");
      err.code = "booking/invalid-date";
      throw err;
    }

    if (biaya.hargaPerMalam < 1) {
      const err = new Error("Harga kamar belum tersedia. Muat ulang halaman lalu pilih kamar kembali.");
      err.code = "booking/unknown-room";
      throw err;
    }

    const dokumen = {
      nama: data.nama,
      kontak: data.kontak,
      email: data.email,
      kamar: data.kamar,
      checkin: data.checkin,
      checkout: data.checkout,
      tamu: data.tamu,
      permintaan: data.permintaan || "",
      durasi: biaya.malam,
      hargaPerMalam: biaya.hargaPerMalam,
      subtotal: biaya.subtotal,
      pajak: biaya.pajak,
      totalBiaya: biaya.total,
      status: "Pending",
      sumber: "landing-page",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    const hasil = await window.gnDb.collection("bookings").add(dokumen);

    return {
      id: hasil.id,
      malam: biaya.malam,
      total: biaya.total
    };
  }

  window.GNBooking = {
    simpan: simpan,
    hitungBiaya: hitungBiaya,
    hitungMalam: hitungMalam,
    setDaftarKamar: setDaftarKamar,
    HARGA_KAMAR: HARGA_KAMAR
  };
})();
