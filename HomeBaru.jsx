// Import file CSS untuk styling halaman Home
import "./Home.css";

// useNavigate: untuk berpindah halaman secara programatik (misal saat klik tombol)
// useLocation: untuk membaca URL saat ini (dipakai mengambil query parameter)
import { useNavigate, useLocation } from "react-router-dom";

// useState: menyimpan data yang bisa berubah dan memicu render ulang
// useEffect: menjalankan kode tertentu saat komponen dimuat atau saat dependensi berubah
import { useState, useEffect } from "react";

// Data statis dessert sebagai fallback jika Firestore kosong
import dessertsData from "./dessertsData";

// Koneksi ke database Firestore
import { db } from "./firebase";

// collection: referensi ke koleksi Firestore, getDocs: mengambil semua dokumen
import { collection, getDocs } from "firebase/firestore";

function Home() {
  // useNavigate: fungsi untuk berpindah ke halaman lain
  const navigate = useNavigate();

  // useLocation: objek berisi info URL saat ini (pathname, search, dll)
  const location = useLocation();

  // Ambil nilai query parameter "category" dari URL
  // Contoh: /?category=Cake → categoryFromURL = "Cake"
  // Jika tidak ada, default ke "Semua"
  // 🔥 Ambil kategori dari URL (?category=Cake)
  const categoryFromURL =
    new URLSearchParams(location.search).get("category") || "Semua";

  // useState: menyimpan teks yang diketik user di kolom pencarian
  // 🔥 State untuk search input
  const [search, setSearch] = useState("");

  // useState: mengontrol apakah popup login ditampilkan atau tidak
  // 🔥 State popup login
  const [showPopup, setShowPopup] = useState(false);

  // useState: menyimpan data dessert yang diambil dari Firestore
  // Awalnya array kosong, diisi setelah fetch berhasil
  // 🔥 State data dari Firestore
  const [firestoreDesserts, setFirestoreDesserts] = useState([]);

  // Cek apakah user sudah login dengan membaca localStorage
  // Jika ada data "user" di localStorage → sudah login, jika tidak → belum login
  // 🔥 Cek apakah user login (dari localStorage)
  const isLogin = localStorage.getItem("user");

  // =========================================================
  // 🔥 FETCH DATA DARI FIRESTORE
  // useEffect ini dijalankan sekali saat komponen pertama kali dimuat (array [] kosong)
  // =========================================================
  useEffect(() => {
    // Fungsi async untuk mengambil data dari Firestore
    const fetchDesserts = async () => {
      try {
        // Mengambil semua dokumen dari koleksi "desserts" di Firestore
        const snapshot = await getDocs(collection(db, "desserts"));

        // Hanya proses jika ada data di Firestore
        if (!snapshot.empty) {
          // Mapping setiap dokumen Firestore menjadi objek yang seragam
          const data = snapshot.docs.map((d) => {
            const item = d.data();

            // Cari padanan di dessertsData berdasarkan nama
            // agar item lama pakai slug yang benar (lava-cake, red-velvet, dll)
            const firestoreTitle = (item.title || item.name || "").toLowerCase().trim();
            const matched = dessertsData.find(
              (local) => local.name.toLowerCase().trim() === firestoreTitle
            );

            // Kalau ada padanan → pakai slug dari dessertsData
            // Kalau tidak ada (data baru dari admin) → pakai Firestore doc ID
            const itemId = matched ? matched.id : d.id;

            return {
              id: itemId,
              name: item.title || item.name,
              // Prioritas gambar: dari Firestore → dari dessertsData → placeholder
              img: item.image || item.img || (matched ? matched.img : "/placeholder.svg"),
              category: item.category || (matched ? matched.category : ""),
              // Kalau ada padanan di dessertsData, selalu pakai time & level dari sana
              // karena dessertsData adalah sumber yang sudah diupdate
              time: matched ? matched.time : (item.time || "10 min"),
              level: matched ? matched.level : (item.level || "Mudah"),
            };
          });

          // Simpan hasil fetch ke state
          setFirestoreDesserts(data);
        }
      } catch (err) {
        console.error("Gagal fetch desserts di Home:", err);
      }
    };

    fetchDesserts();
  }, []); // [] = hanya dijalankan sekali saat komponen pertama kali muncul

  // =========================================================
  // 🔥 PILIH DATA: FIRESTORE ATAU DATA LOCAL
  // Jika Firestore punya data → pakai Firestore, jika tidak → pakai dessertsData
  // =========================================================
  const desserts =
    firestoreDesserts.length > 0 ? firestoreDesserts : dessertsData;

  // ========================
// BATASI DATA 
// Jika user belum login, hanya tampilkan sebagian dessert
// ========================
let limitedDesserts = desserts;

if (!isLogin) {
  // Ambil maksimal 5 Cake, 5 Cookies, 2 Pudding untuk user yang belum login
  const cake = desserts.filter((i) => i.category === "Cake").slice(0, 5);
  const cookies = desserts.filter((i) => i.category === "Cookies").slice(0, 5);
  const pudding = desserts.filter((i) => i.category === "Pudding").slice(0, 2);

  // Gabungkan ketiga array menjadi satu
  limitedDesserts = [...cake, ...cookies, ...pudding];
}

// ========================
// FILTER (SEARCH + CATEGORY)
// Filter dessert berdasarkan kategori dari URL dan teks pencarian
// ========================
let filteredDesserts = limitedDesserts.filter((item) => {
  // Cocokkan kategori: jika "Semua" tampilkan semua, jika tidak cocokkan kategori
  const matchCategory =
    categoryFromURL === "Semua" || item.category === categoryFromURL;

  // Cocokkan nama dessert dengan teks pencarian (case-insensitive)
  const matchSearch = item.name
    .toLowerCase()
    .includes(search.toLowerCase());

  // Item ditampilkan hanya jika cocok kategori DAN cocok pencarian
  return matchCategory && matchSearch;
});

  // =========================================================
  // 🔥 BATASAN USER BELUM LOGIN
  // Terapkan batasan jumlah lagi setelah filter, agar tetap terbatas
  // =========================================================
  if (!isLogin) {
    const cake = filteredDesserts
      .filter((i) => i.category === "Cake")
      .slice(0, 5);

    const cookies = filteredDesserts
      .filter((i) => i.category === "Cookies")
      .slice(0, 5);

    const pudding = filteredDesserts
      .filter((i) => i.category === "Pudding")
      .slice(0, 2);

    filteredDesserts = [...cake, ...cookies, ...pudding];
  }

  // =========================================================
  // 🔥 POPUP LOGIN SAAT AKSES KATEGORI TANPA LOGIN
  // Tampilkan popup jika user belum login tapi mencoba akses kategori tertentu
  // =========================================================
  useEffect(() => {
    if (!isLogin && categoryFromURL !== "Semua") {
      setShowPopup(true);
    }
  }, [categoryFromURL, isLogin]); // Dijalankan ulang jika kategori atau status login berubah

  // =========================================================
  // 🔥 SMOOTH SCROLL REVEAL ANIMATION
  // Animasi card muncul saat masuk ke area tampilan (viewport)
  // =========================================================
  useEffect(() => {
    // Ambil semua elemen card di dalam .home
    const cards = document.querySelectorAll(".home .card");

    // Reset state awal setiap kali daftar berubah (misal ganti kategori)
    cards.forEach((card) => {
      card.classList.remove("visible");
    });

    // IntersectionObserver: memantau apakah elemen masuk ke area tampilan
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target;

            // Hitung posisi card dalam grid untuk stagger delay
            // Card ke-0 muncul duluan, card berikutnya sedikit terlambat
            const allCards = [...document.querySelectorAll(".home .card")];
            const index = allCards.indexOf(card);

            // Stagger: setiap card delay 60ms dari card sebelumnya, max 480ms
            const delay = Math.min(index * 60, 480);
            card.style.transitionDelay = `${delay}ms`;

            // Tambahkan class "visible" → memicu animasi CSS
            card.classList.add("visible");

            // Berhenti memantau card ini setelah animasi dijalankan
            observer.unobserve(card);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
        // threshold: 0.08 = animasi mulai saat 8% card terlihat
        // rootMargin: -40px bawah = trigger sedikit sebelum card penuh masuk
      }
    );

    // Mulai memantau setiap card
    cards.forEach((card) => observer.observe(card));

    // Cleanup: hentikan observer saat komponen dihapus dari DOM
    return () => observer.disconnect();
  }, [filteredDesserts]); // Dijalankan ulang setiap kali daftar dessert berubah

  // =========================================================
  // 🔥 HANDLE ERROR GAMBAR
  // Jika gambar gagal dimuat, ganti dengan gambar placeholder
  // =========================================================
  const handleImgError = (e) => {
    e.currentTarget.src = "/placeholder.svg";           // Ganti src dengan placeholder
    e.currentTarget.classList.add("img-fallback");      // Tambahkan class untuk styling fallback
  };

  // =========================================================
  // 🔥 RENDER UI
  // =========================================================
  return (
    // Class dinamis: menambahkan nama kategori sebagai class (misal: "home cake")
    <div className={`home ${categoryFromURL.toLowerCase()}`}>

      {/* ================= HERO ================= */}
      {/* Bagian atas halaman dengan gambar latar logohome.png */}
      <section 
        className="hero"
        style={{ backgroundImage: `url("/logohome.png")` }}
      >
        <div className="hero-content">
          <span className="hero-badge">✨ Resep Dessert Pilihan</span>
          <h1>Langkah Mudah Buat Dessert Favoritemu</h1>

          {/* 🔍 SEARCH INPUT: kolom pencarian, onChange memperbarui state 'search' */}
          <input
            type="text"
            placeholder="🔍 Cari dessert..."
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* 🔒 INFO JIKA BELUM LOGIN: hanya tampil jika user belum login */}
          {!isLogin && (
            <p className="login-text">
              Login untuk melihat semua menu 🍰
            </p>
          )}
        </div>
      </section>

      {/* ================= LIST DESSERT ================= */}
      {/* Grid berisi semua card dessert yang sudah difilter */}
      <section className="dessert-section">
        <div className="grid">
          {/* Conditional rendering: tampilkan card jika ada data, tampilkan pesan jika kosong */}
          {filteredDesserts.length > 0 ? (
            // Mapping: render satu card untuk setiap item dessert
            filteredDesserts.map((item) => (
              // key={item.id} wajib ada agar React bisa melacak setiap elemen
              <div className="card" key={item.id}>

                {/* 🔥 GAMBAR: wrapper gambar dengan badge kategori */}
                <div className="card-img-wrapper">
                  {/* Badge kategori di pojok gambar */}
                  <span className="card-tag">{item.category}</span>
                  <img
                    src={item.img}
                    alt={item.name}
                    onError={handleImgError}  // Panggil handler jika gambar gagal dimuat
                  />
                </div>

                {/* 🔥 ISI CARD: nama, info waktu & level, dan tombol */}
                <div className="card-body">
                  <h3>{item.name}</h3>

                  {/* 🔥 INFO: waktu dan tingkat kesulitan */}
                  <div className="info">
                    <span className="time">⏱ {item.time}</span>
                    {/* Class level dinamis: "mudah", "sedang", atau "sulit" untuk warna badge */}
                    <span
                      className={`level ${(item.level || "").toLowerCase()}`}
                    >
                      {item.level}
                    </span>
                  </div>

                  {/* 🔥 TOMBOL KE DETAIL: navigasi ke halaman detail menggunakan slug id */}
                  <button
                    onClick={() => {
                      console.log("Klik ID:", item.id);
                      // Navigasi ke /detail/:id, contoh: /detail/lava-cake
                      navigate(`/detail/${item.id}`);
                    }}
                  >
                    Lihat Tutorial
                  </button>
                </div>
              </div>
            ))
          ) : (
            // Pesan jika tidak ada dessert yang cocok dengan filter/pencarian
            <h2 style={{ textAlign: "center", width: "100%" }}>
              Dessert tidak ditemukan 😢
            </h2>
          )}
        </div>
      </section>

      {/* ================= POPUP LOGIN ================= */}
      {/* Conditional rendering: popup hanya muncul jika showPopup = true */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>🔒 Akses Dibatasi</h2>
            <p>
              Anda harus login terlebih dahulu untuk melihat menu lengkap
            </p>

            <div className="popup-actions">
              {/* Tombol "Nanti": menutup popup tanpa melakukan apa-apa */}
              <button onClick={() => setShowPopup(false)}>
                Nanti
              </button>

              {/* Tombol "Login": menutup popup dan navigasi ke halaman login */}
              <button
                className="login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
