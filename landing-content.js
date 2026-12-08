/* ============================================================
   KONTEN DINAMIS LANDING PAGE
   ============================================================
   Mengambil data dari Firestore:
   - koleksi "kamar"  -> kartu tipe kamar, pilihan form booking,
                         dan pilihan kalkulator biaya
   - koleksi "promo"  -> kartu promo & paket
   Data hanya yang "aktif" (aktif != false), diurutkan berdasarkan
   field "urutan" lalu nama/judul.
   ============================================================ */

(function () {
  "use strict";

  const GAMBAR_DEFAULT =
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80";

  const wadahKamar = document.getElementById("daftarKamar");
  const wadahPromo = document.getElementById("daftarPromo");
  const selectTipeKamar = document.getElementById("tipeKamar");
  const selectKalkulator = document.getElementById("kalkulatorKamar");
  const btnKalkulatorPesan = document.getElementById("kalkulatorPesan");

  function rupiah(angka) {
    return "Rp" + (Number(angka) || 0).toLocaleString("id-ID");
  }

  function buatElemen(tag, kelas, teks) {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks !== undefined) el.textContent = teks;
    return el;
  }

  function tampilkanWadahKosong(wadah, ikon, judul, keterangan) {
    wadah.innerHTML = "";
    const kolom = buatElemen("div", "col-12");
    const kotak = buatElemen("div", "text-center py-5");
    const i = buatElemen("i", "bi " + ikon, "");
    i.style.fontSize = "2.25rem";
    i.style.color = "var(--gn-gold)";
    i.style.display = "block";
    i.style.marginBottom = ".5rem";
    const h = buatElemen("p", "fw-semibold mb-1", judul);
    const p = buatElemen("p", "small text-muted mb-0", keterangan);
    kotak.appendChild(i);
    kotak.appendChild(h);
    kotak.appendChild(p);
    kolom.appendChild(kotak);
    wadah.appendChild(kolom);
  }

  function urutkan(daftar, kunciNama) {
    return daftar.sort(function (a, b) {
      const ua = Number(a.urutan) || 0;
      const ub = Number(b.urutan) || 0;
      if (ua !== ub) return ua - ub;
      return String(a[kunciNama] || "").localeCompare(String(b[kunciNama] || ""));
    });
  }

  // ======== KAMAR ========
  function renderKamar(daftar) {
    wadahKamar.innerHTML = "";

    if (!daftar.length) {
      tampilkanWadahKosong(
        wadahKamar,
        "bi-door-closed",
        "Belum ada tipe kamar",
        "Data kamar belum tersedia. Silakan hubungi resepsionis untuk informasi tarif."
      );
      return;
    }

    daftar.forEach(function (k) {
      const nama = k.nama || "Kamar";
      const harga = Number(k.harga) || 0;

      const kolom = buatElemen("div", "col-md-6 col-lg-3");
      const kartu = buatElemen("div", "card card-room h-100 shadow-sm");

      const gambar = document.createElement("img");
      gambar.className = "card-img-top";
      gambar.src = k.gambar || GAMBAR_DEFAULT;
      gambar.alt = "Kamar " + nama;
      gambar.loading = "lazy";
      gambar.addEventListener("error", function () {
        gambar.src = GAMBAR_DEFAULT;
      });
      kartu.appendChild(gambar);

      const isi = buatElemen("div", "card-body d-flex flex-column p-3");
      isi.appendChild(buatElemen("h5", "card-title mb-1", nama));

      const info = [];
      if (Number(k.ukuran) > 0) info.push(k.ukuran + " m²");
      if (Number(k.kapasitas) > 0) info.push(k.kapasitas + " tamu");
      isi.appendChild(buatElemen("small", "text-muted", info.length ? info.join(" · ") : "Kamar nyaman"));

      const fasilitas = Array.isArray(k.fasilitas) ? k.fasilitas : [];
      if (fasilitas.length) {
        const ul = buatElemen("ul", "feature-list my-3");
        fasilitas.forEach(function (f) {
          const li = document.createElement("li");
          const ikon = buatElemen("i", "bi bi-check2");
          li.appendChild(ikon);
          li.appendChild(document.createTextNode(String(f)));
          ul.appendChild(li);
        });
        isi.appendChild(ul);
      } else {
        isi.appendChild(buatElemen("div", "my-3"));
      }

      const bawah = buatElemen("div", "mt-auto");
      const hargaEl = buatElemen("div", "price mb-2");
      hargaEl.appendChild(document.createTextNode(rupiah(harga) + " "));
      hargaEl.appendChild(buatElemen("small", "", "/malam"));
      bawah.appendChild(hargaEl);

      const tombol = buatElemen("button", "btn btn-gold w-100 btn-sm");
      tombol.type = "button";
      tombol.innerHTML = '<i class="bi bi-calendar-check me-1"></i>Booking';
      tombol.addEventListener("click", function () {
        if (typeof window.bookKamar === "function") window.bookKamar(nama);
      });
      bawah.appendChild(tombol);

      isi.appendChild(bawah);
      kartu.appendChild(isi);
      kolom.appendChild(kartu);
      wadahKamar.appendChild(kolom);
    });
  }

  function isiPilihanKamar(select, daftar, pilihPertama) {
    if (!select) return;
    select.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.textContent = daftar.length ? "Pilih tipe kamar" : "Kamar belum tersedia";
    select.appendChild(placeholder);

    daftar.forEach(function (k) {
      const opsi = document.createElement("option");
      opsi.value = k.nama;
      opsi.dataset.harga = String(Number(k.harga) || 0);
      opsi.textContent = k.nama + " — " + rupiah(k.harga) + "/malam";
      select.appendChild(opsi);
    });

    select.disabled = daftar.length === 0;

    const nilaiSebelumnya = select.value;
    const masihAda = daftar.some(function (k) { return k.nama === nilaiSebelumnya; });
    if (nilaiSebelumnya && masihAda) {
      select.value = nilaiSebelumnya;
    } else if (pilihPertama && daftar.length) {
      select.selectedIndex = 1;
    } else {
      select.selectedIndex = 0;
    }
  }

  function muatKamar() {
    if (!window.gnDb) {
      tampilkanWadahKosong(
        wadahKamar,
        "bi-wifi-off",
        "Data kamar belum dapat dimuat",
        "Layanan data belum siap. Silakan muat ulang halaman ini."
      );
      isiPilihanKamar(selectTipeKamar, [], false);
      isiPilihanKamar(selectKalkulator, [], false);
      return;
    }

    window.gnDb.collection("kamar").onSnapshot(function (snapshot) {
      const daftar = [];
      snapshot.forEach(function (doc) {
        const data = doc.data();
        if (data.aktif === false) return;
        daftar.push(Object.assign({ id: doc.id }, data));
      });
      urutkan(daftar, "nama");

      renderKamar(daftar);
      isiPilihanKamar(selectTipeKamar, daftar, false);
      isiPilihanKamar(selectKalkulator, daftar, true);

      if (window.GNBooking && typeof window.GNBooking.setDaftarKamar === "function") {
        window.GNBooking.setDaftarKamar(daftar);
      }
      if (btnKalkulatorPesan) btnKalkulatorPesan.disabled = daftar.length === 0;
      document.dispatchEvent(new CustomEvent("gn:kamar-dimuat"));
    }, function (err) {
      console.error("[Konten] Gagal memuat kamar:", err);
      tampilkanWadahKosong(
        wadahKamar,
        "bi-exclamation-circle",
        "Data kamar belum tersedia",
        "Silakan muat ulang halaman atau hubungi kami untuk informasi tarif kamar."
      );
      isiPilihanKamar(selectTipeKamar, [], false);
      isiPilihanKamar(selectKalkulator, [], false);
      if (btnKalkulatorPesan) btnKalkulatorPesan.disabled = true;
      if (window.GNBooking && typeof window.GNBooking.setDaftarKamar === "function") {
        window.GNBooking.setDaftarKamar([]);
      }
      document.dispatchEvent(new CustomEvent("gn:kamar-dimuat"));
    });
  }

  // ======== PROMO ========
  function renderPromo(daftar) {
    wadahPromo.innerHTML = "";

    if (!daftar.length) {
      tampilkanWadahKosong(
        wadahPromo,
        "bi-tag",
        "Belum ada promo aktif",
        "Nantikan penawaran menarik dari kami pada waktu berikutnya."
      );
      return;
    }

    daftar.forEach(function (p) {
      const judul = p.judul || "Promo";
      const kolom = buatElemen("div", "col-md-4");
      const kartu = buatElemen("div", "card card-promo h-100 shadow-sm border-top border-4 border-warning");

      if (p.gambar) {
        const gambar = document.createElement("img");
        gambar.className = "card-img-top";
        gambar.src = p.gambar;
        gambar.alt = "Promo " + judul;
        gambar.loading = "lazy";
        gambar.style.height = "170px";
        gambar.style.objectFit = "cover";
        gambar.addEventListener("error", function () { gambar.remove(); });
        kartu.appendChild(gambar);
      }

      const isi = buatElemen("div", "card-body p-4");

      if (p.badge) {
        isi.appendChild(buatElemen("span", "badge bg-warning text-dark mb-3", p.badge));
      }
      isi.appendChild(buatElemen("h5", "fw-bold", judul));
      if (p.deskripsi) {
        isi.appendChild(buatElemen("p", "text-muted small", p.deskripsi));
      }

      if (Number(p.harga) > 0) {
        const hargaEl = buatElemen("div", "price h4");
        hargaEl.appendChild(document.createTextNode(rupiah(p.harga)));
        hargaEl.appendChild(buatElemen("small", "", " /malam"));
        isi.appendChild(hargaEl);
      }
      if (p.periode) {
        isi.appendChild(buatElemen("small", "text-muted d-block mb-3", p.periode));
      }

      const tombol = buatElemen("button", "btn btn-outline-gold btn-sm w-100");
      tombol.type = "button";
      const kamarTujuan = p.kamar ? String(p.kamar) : "";
      tombol.textContent = p.tombol || (kamarTujuan ? "Pesan Paket" : "Hubungi Kami");
      tombol.addEventListener("click", function () {
        if (kamarTujuan && typeof window.bookKamar === "function") {
          window.bookKamar(kamarTujuan);
        } else if (typeof window.scrollToReservasi === "function") {
          window.scrollToReservasi();
        }
      });
      isi.appendChild(tombol);

      kartu.appendChild(isi);
      kolom.appendChild(kartu);
      wadahPromo.appendChild(kolom);
    });
  }

  function muatPromo() {
    if (!window.gnDb) {
      tampilkanWadahKosong(
        wadahPromo,
        "bi-wifi-off",
        "Promo belum dapat dimuat",
        "Layanan data belum siap. Silakan muat ulang halaman ini."
      );
      return;
    }

    window.gnDb.collection("promo").onSnapshot(function (snapshot) {
      const daftar = [];
      snapshot.forEach(function (doc) {
        const data = doc.data();
        if (data.aktif === false) return;
        daftar.push(Object.assign({ id: doc.id }, data));
      });
      urutkan(daftar, "judul");
      renderPromo(daftar);
    }, function (err) {
      console.error("[Konten] Gagal memuat promo:", err);
      tampilkanWadahKosong(
        wadahPromo,
        "bi-exclamation-circle",
        "Promo belum tersedia",
        "Silakan muat ulang halaman ini beberapa saat lagi."
      );
    });
  }

  muatKamar();
  muatPromo();
})();
