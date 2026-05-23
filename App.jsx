// Import file CSS global untuk styling seluruh aplikasi
import "./App.css";

// Import komponen routing dari React Router DOM
// Routes: wadah semua Route, Route: mendefinisikan path URL, Link: navigasi tanpa reload halaman
import { Routes, Route, Link } from "react-router-dom";

// Import semua komponen halaman yang digunakan di aplikasi
import Navbar from "./components/NavbarBaru";   // Komponen navigasi atas
import Home from "./pages/HomeBaru";            // Halaman utama (daftar dessert)
import Artikel from "./pages/Artikel";          // Halaman artikel
import Login from "./pages/Login";              // Halaman login
import Admin from "./pages/Admin";              // Halaman dashboard admin
import Detail from "./pages/Detail";            // Halaman detail resep
import AddData from "./pages/AddData";          // Halaman tambah data dessert
import EditData from "./pages/EditData";        // Halaman edit data dessert
import ScrollToTop from "./ScrollToTop";        // Komponen agar halaman scroll ke atas saat pindah route

function App() {
  return (
    <>
      {/* ScrollToTop: otomatis scroll ke atas setiap kali berpindah halaman */}
      <ScrollToTop />

      {/* Navbar: ditampilkan di semua halaman, posisi fixed di atas */}
      <Navbar />

      {/* CONTENT: area utama konten, diberi margin atas agar tidak tertutup Navbar */}
      <main style={{ marginTop: "80px", minHeight: "100vh" }}>
        {/* Routes: mendefinisikan semua rute/halaman yang tersedia di aplikasi */}
        <Routes>
          {/* HOME: halaman utama, tampil saat URL = "/" */}
          <Route path="/" element={<Home />} />

          {/* KATEGORI: halaman home dengan filter kategori, pakai parameter :kategori di URL */}
          <Route path="/kategori/:kategori" element={<Home />} />

          {/* ARTIKEL: halaman daftar artikel */}
          <Route path="/artikel" element={<Artikel />} />

          {/* LOGIN: halaman form login */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN: halaman dashboard khusus admin */}
          <Route path="/admin" element={<Admin />} />

          {/* DETAIL RESEP: halaman detail resep, :id adalah slug resep (contoh: lava-cake) */}
          <Route path="/detail/:id" element={<Detail />} />

          {/* TAMBAH DATA: halaman form tambah dessert baru */}
          <Route path="/add" element={<AddData />} />

          {/* EDIT DATA: halaman form edit dessert, :id adalah id dessert yang diedit */}
          <Route path="/edit/:id" element={<EditData />} />

          {/* FALLBACK: ditampilkan jika URL tidak cocok dengan route manapun (halaman 404) */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <h1>404</h1>
                <p>Halaman tidak ditemukan</p>

                {/* Link kembali ke halaman utama */}
                <Link to="/" className="back-home">
                  ← Kembali ke Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* ================= FOOTER GLOBAL ================= */}
      {/* Footer ditampilkan di semua halaman, di bawah konten utama */}
      <footer className="footer">
        {/* WAVE: dekorasi gelombang SVG di bagian atas footer */}
        <svg
          className="footer-wave"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,40 C240,80 480,0 720,30 C960,60 1200,20 1440,50 L1440,80 L0,80 Z" fill="#c4a8ff"/>
        </svg>

        {/* Kontainer utama footer: berisi gambar, teks kiri, dan menu kanan */}
        <div className="footer-container">
          {/* IMAGE: gambar dekoratif di footer */}
          <div className="footer-image">
            <img src="/footer.jpg" alt="SweetBites desserts" />
          </div>

          {/* LEFT: nama brand dan deskripsi singkat */}
          <div className="footer-left">
            <h2>SweetBites</h2>

            <p>
              Temukan berbagai dessert sederhana dan lezat
              untuk hari-harimu 🍰
            </p>
          </div>

          {/* RIGHT: menu navigasi di footer */}
          <div className="footer-menu">
            <h3>Menu</h3>

            {/* Link navigasi menggunakan React Router (tidak reload halaman) */}
            <Link to="/">Home</Link>

            <Link to="/kategori/cake">Kategori</Link>

            <Link to="/artikel">Artikel</Link>
          </div>
        </div>

        {/* LINE: garis pemisah horizontal */}
        <div className="footer-divider"></div>

        {/* COPYRIGHT: teks hak cipta di bagian paling bawah */}
        <div className="footer-bottom">
          © 2026 SweetBites. Aulia Dwi Arleta.
        </div>
      </footer>
    </>
  );
}

export default App;
