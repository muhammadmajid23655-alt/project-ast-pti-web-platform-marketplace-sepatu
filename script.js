//  1. DATA PRODUK (array berisi object) 
const produk = [
  { id: 1, nama: "Sneaker Putih Classic",   harga: 300000, kategori: "Sneakers", warna: "#c5dce8",
    jenis: "Sneakers low-cut", corak: "Putih", bahan: "Kulit sintetis", ukuran: "38 - 45" },
  { id: 2, nama: "Kanvas Merah High-Top",   harga: 200000, kategori: "Sneakers", warna: "#f28f78",
    jenis: "Sneakers high-top", corak: "Merah", bahan: "Kanvas", ukuran: "38 - 45" },
  { id: 3, nama: "Kanvas Merah Low",        harga: 250000, kategori: "Santai",   warna: "#e5d7c6",
    jenis: "Sneakers low-cut", corak: "Merah-putih motif kotak", bahan: "Suede & kanvas", ukuran: "38 - 45" },
  { id: 4, nama: "Loafer Biru Santai",      harga: 400000, kategori: "Santai",   warna: "#e4cddd",
    jenis: "Loafer slip-on", corak: "Biru navy", bahan: "Suede", ukuran: "38 - 45" },
  { id: 5, nama: "Sneaker Hitam Urban",     harga: 350000, kategori: "Sneakers", warna: "#c5dce8",
    jenis: "Sneakers low-cut", corak: "Hitam", bahan: "Suede", ukuran: "38 - 45" },
  { id: 6, nama: "Pantofel Cokelat Klasik", harga: 450000, kategori: "Formal",   warna: "#e4cddd",
    jenis: "Pantofel formal", corak: "Cokelat", bahan: "Kulit", ukuran: "38 - 45" },
  { id: 7, nama: "Slip-On Krem Santai",     harga: 180000, kategori: "Santai",   warna: "#f28f78",
    jenis: "Slip-on", corak: "Krem", bahan: "Kulit sintetis", ukuran: "36 - 40" },
  { id: 8, nama: "Sneaker Kuning Sporty",   harga: 320000, kategori: "Sneakers", warna: "#e5d7c6",
    jenis: "Sneakers sporty", corak: "Kuning", bahan: "Knit (rajut)", ukuran: "38 - 45" }
];

//  2. VARIABEL 
// keranjang berbentuk { idProduk: jumlah }, disimpan di localStorage
let keranjang = JSON.parse(localStorage.getItem("starrCart")) || { 1: 1, 4: 1 };
let favorit = JSON.parse(localStorage.getItem("starrFavorites")) || [];
let kategoriAktif = "Semua";
let kataCari = "";
let hanyaFavorit = false;

//  3. FUNGSI BANTUAN 
// ambil elemen HTML berdasarkan id
function el(id) {
  return document.getElementById(id);
}

function rupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function cariProduk(id) {
  return produk.find(p => p.id == id);
}

function gambar(p) {
  return "gambar_sepatu/produk-" + p.id + ".jpg";
}

function kirimWA(pesan) {
  return "https://wa.me/6285383264772?text=" + encodeURIComponent(pesan);
}

//  4. TAMPILKAN PRODUK 
const ikonHati = '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>';
const ikonKeranjang = '<svg viewBox="0 0 24 24"><path d="M3 3h2l2.4 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="19" cy="20" r="1"/></svg>';
const ikonTruk = '<svg viewBox="0 0 24 24"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="17.5" cy="18" r="1.5"/></svg>';

// membuat HTML untuk 1 kartu produk
function kartu(p) {
  const aktif = favorit.includes(p.id) ? "active" : "";
  return `
    <article class="product-card" style="--card-bg:${p.warna}">
      <div class="product-image">
        <img src="${gambar(p)}" alt="${p.nama}">
        <button class="heart ${aktif}" onclick="ubahFavorit(${p.id})">${ikonHati}</button>
        <button class="card-cart" onclick="ubahJumlah(${p.id}, 1)">${ikonKeranjang}</button>
      </div>
      <h3>${p.nama}</h3>
      <div class="price">${rupiah(p.harga)}</div>
      <ul class="spec-list">
        <li><span>Jenis</span><b>${p.jenis}</b></li>
        <li><span>Warna</span><b>${p.corak}</b></li>
        <li><span>Bahan</span><b>${p.bahan}</b></li>
        <li><span>Ukuran</span><b>${p.ukuran}</b></li>
      </ul>
      <div class="product-meta">
        <span><b>★</b> 4.9</span>
        <span class="shipping">${ikonTruk} Gratis Ongkir</span>
      </div>
      <button class="order-btn" onclick="pesan(${p.id})">PESAN</button>
    </article>`;
}

function tampilProduk() {
  // beranda: 4 produk pertama
  el("homeProducts").innerHTML = produk.slice(0, 4).map(kartu).join("");

  // menu: disaring berdasarkan kategori, pencarian, dan favorit
  let daftar = produk.filter(p =>
    (kategoriAktif == "Semua" || p.kategori == kategoriAktif) &&
    p.nama.toLowerCase().includes(kataCari) &&
    (!hanyaFavorit || favorit.includes(p.id))
  );

  // urutkan harga
  const urutan = el("sortProducts").value;
  if (urutan == "low") daftar.sort((a, b) => a.harga - b.harga);
  if (urutan == "high") daftar.sort((a, b) => b.harga - a.harga);

  el("menuProducts").innerHTML = daftar.map(kartu).join("") || "<p>Tidak ada produk.</p>";
}

function ubahFavorit(id) {
  if (favorit.includes(id)) {
    favorit = favorit.filter(x => x != id);  // hapus
  } else {
    favorit.push(id);                        // tambah
  }
  localStorage.setItem("starrFavorites", JSON.stringify(favorit));
  tampilProduk();
}

function pesan(id) {
  const p = cariProduk(id);
  const teks = `Halo Starr Planet, saya ingin memesan:
Produk: ${p.nama}
Harga: ${rupiah(p.harga)}
Jumlah: 1

Nama penerima:
Ukuran sepatu:
Alamat pengiriman:`;
  window.open(kirimWA(teks), "_blank");
}

//  5. KERANJANG 
// perubahan bisa +1 (tambah) atau -1 (kurang)
function ubahJumlah(id, perubahan) {
  keranjang[id] = (keranjang[id] || 0) + perubahan;
  if (keranjang[id] <= 0) delete keranjang[id];
  localStorage.setItem("starrCart", JSON.stringify(keranjang));
  tampilKeranjang();
}

function hitungTotal() {
  let total = 0;
  for (let id in keranjang) {
    total += cariProduk(id).harga * keranjang[id];
  }
  return total;
}

function tampilKeranjang() {
  let isiKeranjang = "";
  let ringkasan = "";
  let jumlahItem = 0;

  for (let id in keranjang) {
    const p = cariProduk(id);
    const jumlah = keranjang[id];
    jumlahItem += jumlah;

    isiKeranjang += `
      <div class="cart-line">
        <img class="cart-thumb" src="${gambar(p)}" alt="">
        <div class="cart-line-details">
          <strong>${p.nama}</strong>
          <small>${rupiah(p.harga)}</small>
          <div class="qty-controls">
            <button onclick="ubahJumlah(${id}, -1)">−</button>
            <b>${jumlah}</b>
            <button data-plus onclick="ubahJumlah(${id}, 1)">+</button>
            <button class="remove-item" onclick="ubahJumlah(${id}, -${jumlah})">×</button>
          </div>
        </div>
        <b>${rupiah(p.harga * jumlah)}</b>
      </div>`;

    ringkasan += `
      <div class="summary-item">
        <img class="summary-thumb" src="${gambar(p)}" alt="">
        <span>${p.nama}<br><small>Jumlah: ${jumlah}</small></span>
        <b>${rupiah(p.harga * jumlah)}</b>
      </div>`;
  }

  const kosong = "<p>Keranjang masih kosong.</p>";
  const total = rupiah(hitungTotal());

  el("cartItems").innerHTML = isiKeranjang || kosong;
  el("paymentItems").innerHTML = ringkasan || kosong;
  el("cartCount").textContent = jumlahItem + " item";
  el("cartSubtotal").textContent = total;
  el("cartTotal").textContent = total;
  el("paymentSubtotal").textContent = total;
  el("paymentTotal").textContent = total;
}

//  6. PINDAH HALAMAN 
// semua halaman ada di index.html, yang tampil hanya yang punya class "active"
const halaman = ["beranda", "tentang", "menu", "pembayaran", "kontak", "admin"];

function pindahHalaman() {
  let nama = location.hash.replace("#", "") || "beranda";
  if (!halaman.includes(nama)) return;  // link di dalam halaman admin

  document.querySelectorAll(".page-view").forEach(h =>
    h.classList.toggle("active", h.dataset.page == nama));
  document.querySelectorAll(".main-nav a").forEach(a =>
    a.classList.toggle("active", a.getAttribute("href") == "#" + nama));

  document.body.classList.toggle("admin-mode", nama == "admin");
  document.body.classList.toggle("about-mode", nama == "tentang");
  el("mainNav").classList.remove("open");

  // kembalikan tampilan awal halaman pembayaran
  document.querySelector(".payment-layout").hidden = false;
  el("checkoutResult").hidden = true;

  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", pindahHalaman);

//  7. EVENT (aksi saat diklik / diketik) 
// tombol menu (HP) dan tombol cari
document.querySelector("[data-menu-toggle]").onclick = () => el("mainNav").classList.toggle("open");
document.querySelector("[data-search-toggle]").onclick = () => el("searchStrip").classList.toggle("show");

// tombol kategori
const tombolKategori = document.querySelectorAll("[data-category]");

function pilihKategori(nama) {
  kategoriAktif = nama;
  kataCari = "";
  tombolKategori.forEach(t => t.classList.toggle("active", t.dataset.category == nama));
  tampilProduk();
}

tombolKategori.forEach(tombol => {
  tombol.onclick = () => {
    hanyaFavorit = false;
    pilihKategori(tombol.dataset.category);
  };
});

el("sortProducts").onchange = tampilProduk;

// ikon hati di header: tampilkan produk favorit saja
document.querySelector("[data-fav-view]").onclick = () => {
  hanyaFavorit = !hanyaFavorit;
  pilihKategori("Semua");
};

// pencarian: tekan Enter
el("globalSearch").onkeydown = event => {
  if (event.key != "Enter") return;
  hanyaFavorit = false;
  pilihKategori("Semua");
  kataCari = el("globalSearch").value.trim().toLowerCase();
  tampilProduk();
  el("searchStrip").classList.remove("show");
  location.hash = "menu";
};

// detail rekening hanya muncul kalau pilih Transfer Bank
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.onchange = () => {
    el("transferDetails").style.display = radio.value == "Transfer Bank" ? "block" : "none";
  };
});

// tombol salin rekening
document.querySelectorAll("[data-copy]").forEach(tombol => {
  tombol.onclick = () => {
    navigator.clipboard.writeText(tombol.dataset.copy);
    tombol.textContent = "Tersalin";
    setTimeout(() => tombol.textContent = "Salin", 1000);
  };
});

// tombol Bayar Sekarang
el("payButton").onclick = () => {
  if (hitungTotal() == 0) {
    alert("Keranjang masih kosong.");
    return;
  }
  const metode = document.querySelector('input[name="payment"]:checked').value;
  const total = rupiah(hitungTotal());

  let teks = "Halo Starr Planet, saya ingin konfirmasi pesanan.\n";
  for (let id in keranjang) {
    teks += `- ${cariProduk(id).nama} x${keranjang[id]}\n`;
  }
  teks += `Metode: ${metode}\nTotal: ${total}\n\nNama penerima:\nAlamat lengkap:`;

  el("checkoutItems").innerHTML = el("paymentItems").innerHTML;
  el("checkoutMethod").textContent = metode;
  el("checkoutTotal").textContent = total;
  el("checkoutWhatsapp").href = kirimWA(teks);

  document.querySelector(".payment-layout").hidden = true;
  el("checkoutResult").hidden = false;
};

// form kontak: kirim lewat WhatsApp
el("contactForm").onsubmit = event => {
  event.preventDefault();  // supaya halaman tidak reload
  const isian = el("contactForm").querySelectorAll("input, textarea");
  const teks = `Nama: ${isian[0].value}\nKontak: ${isian[1].value}\nPesan: ${isian[2].value}`;
  window.open(kirimWA(teks), "_blank");
};

// pencarian di halaman admin
document.querySelector(".admin-search input").oninput = event => {
  const kata = event.target.value.toLowerCase();
  document.querySelectorAll(".orders tbody tr, .best-products p").forEach(baris => {
    baris.hidden = !baris.textContent.toLowerCase().includes(kata);
  });
};

//  8. JALANKAN SAAT WEBSITE DIBUKA 
tampilProduk();
tampilKeranjang();
pindahHalaman();
