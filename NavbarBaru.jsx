// Import Link untuk navigasi tanpa reload, useLocation untuk cek URL aktif, useNavigate untuk navigasi programatik
import { Link, useLocation, useNavigate } from "react-router-dom";

// Import hooks React: useEffect untuk efek samping, useRef untuk referensi DOM, useState untuk state lokal
import { useEffect, useRef, useState } from "react";

// Import file CSS untuk styling navbar
import "./Navbar.css";

// Import koneksi Firestore untuk mengambil data kategori
import { db } from "../pages/firebase";

// collection: referensi koleksi, getDocs: mengambil semua dokumen
import { collection, getDocs } from "firebase/firestore";

function Navbar() {
  // useLocation: objek berisi info URL saat ini, dipakai untuk menandai menu yang aktif
  const location = useLocation();

  // useNavigate: fungsi untuk berpindah halaman (dipakai saat logout)
  const navigate = useNavigate();

  // Ambil role user dari localStorage: "admin", "user", atau null
  const role = localStorage.getItem("role");

  // isAdmin: true jika user login sebagai admin
  const isAdmin = role === "admin";

  // Ambil email user yang sedang login dari localStorage
  const userEmail = localStorage.getItem("email");

  // useState: mengontrol apakah navbar sudah di-scroll (untuk efek visual saat scroll)
  const [scrolled, setScrolled] = useState(false);

  // useState: mengontrol apakah dropdown kategori sedang terbuka atau tertutup
  const [showDropdown, setShowDropdown] = useState(false);

  // useState: menyimpan daftar kategori yang diambil dari Firestore
  const [categories, setCategories] = useState([]);

  // useRef: referensi ke elemen dropdown agar bisa deteksi klik di luar dropdown
  const dropdownRef = useRef(null);

  // ================= SCROLL EFFECT =================
  // useEffect: memantau event scroll untuk mengubah tampilan navbar
  useEffect(() => {
    // handleScroll: dijalankan setiap kali user scroll
    const handleScroll = () => {
      // Jika scroll lebih dari 50px, set scrolled = true (navbar berubah tampilan)
      setScrolled(window.scrollY > 50);
    };

    // Daftarkan event listener scroll
    window.addEventListener("scroll", handleScroll);

    // Cleanup: hapus event listener saat komponen dihapus dari DOM
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // [] = hanya dijalankan sekali saat komponen pertama kali muncul

  // ================= FETCH KATEGORI DARI FIRESTORE =================
  // useEffect: mengambil daftar kategori dari Firestore saat navbar pertama kali dimuat
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Ambil semua dokumen dari koleksi "categories"
        const snapshot = await getDocs(collection(db, "categories"));
        if (!snapshot.empty) {
          // Mapping: ambil hanya field 'name' dari setiap dokumen
          const data = snapshot.docs.map((d) => d.data().name);
          setCategories(data);
        } else {
          // Fallback: gunakan kategori default jika Firestore kosong
          setCategories(["Cake", "Drink", "Cookies", "Ice", "Pudding"]);
        }
      } catch (err) {
        console.error("Gagal fetch kategori di Navbar:", err);
        // Fallback: gunakan kategori default jika terjadi error
        setCategories(["Cake", "Drink", "Cookies", "Ice", "Pudding"]);
      }
    };

    fetchCategories();
  }, []); // [] = hanya dijalankan sekali

  // ================= CLOSE DROPDOWN =================
  // useEffect: menutup dropdown jika user klik di luar area dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      // Cek apakah klik terjadi di luar elemen dropdown (menggunakan ref)
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    // Daftarkan event listener mousedown (sebelum click)
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup: hapus event listener saat komponen dihapus
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    // Class "scrolled" ditambahkan jika user sudah scroll lebih dari 50px
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

      {/* LOGO: nama brand di pojok kiri */}
      <h2 className="logo">
        <span className="logo-emoji">🍰</span>
        <span className="logo-text">SweetBites</span>
      </h2>

      {/* MENU: daftar link navigasi di tengah */}
      <ul>
        {/* Home: class "active" ditambahkan jika URL saat ini adalah "/" */}
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">Home</Link>
        </li>

{/* ================= DROPDOWN KATEGORI ================= */}
{/* ref={dropdownRef} dipakai untuk deteksi klik di luar dropdown */}
<li className="dropdown" ref={dropdownRef}>
  {/* Klik span ini untuk toggle buka/tutup dropdown */}
  <span onClick={() => setShowDropdown(!showDropdown)}>
    Kategori
  </span>

  {/* Conditional rendering: dropdown hanya tampil jika showDropdown = true */}
  {showDropdown && (
    <div
      className="dropdown-menu"
      // stopPropagation: mencegah klik di dalam dropdown menutup dropdown
      onClick={(e) => e.stopPropagation()}
    >
      {/* Link "Semua": kembali ke halaman utama tanpa filter kategori */}
      <Link
        to="/"
        onClick={() => setShowDropdown(false)}
      >
        Semua
      </Link>

      {/* Mapping: render satu link untuk setiap kategori dari Firestore */}
      {categories.map((cat, index) => (
        <Link
          key={index}
          to={`/?category=${cat}`}  // URL dengan query parameter kategori
          onClick={() => setShowDropdown(false)}  // Tutup dropdown setelah klik
        >
          {cat}
        </Link>
      ))}
    </div>
  )}
</li>

        {/* ARTIKEL: class "active" jika URL saat ini adalah "/artikel" */}
        <li className={location.pathname === "/artikel" ? "active" : ""}>
          <Link to="/artikel">Artikel</Link>
        </li>

        {/* ADMIN: hanya tampil jika user login sebagai admin */}
        {isAdmin && (
          <li className={location.pathname === "/admin" ? "active" : ""}>
            <Link to="/admin">Admin</Link>
          </li>
        )}
      </ul>

      {/* RIGHT SIDE: area kanan navbar berisi email dan tombol login/logout */}
      <div className="nav-right">

        {/* Tampilkan email user jika ada (sudah login) */}
        {userEmail && <span>{userEmail}</span>}

        {/* Conditional rendering: tampilkan Logout jika sudah login, Login jika belum */}
        {isAdmin || role === "user" ? (
          // Tombol Logout: hapus semua data login dari localStorage lalu kembali ke home
          <button
            className="login-btn"
            onClick={() => {
              localStorage.removeItem("role");
              localStorage.removeItem("email");
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            Logout
          </button>
        ) : (
          // Tombol Login: navigasi ke halaman login
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>

    </nav>
  );
}

export default Navbar;
