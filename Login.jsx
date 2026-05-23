// Import useState untuk menyimpan nilai input email dan password
import { useState } from "react";

// Import useNavigate untuk berpindah halaman setelah login berhasil
import { useNavigate } from "react-router-dom";

// Import file CSS untuk styling halaman login
import "./Login.css";

function Login() {
  // useNavigate: fungsi untuk berpindah ke halaman lain secara programatik
  const navigate = useNavigate();

  // useState: menyimpan nilai input email yang diketik user
  const [email, setEmail] = useState("");

  // useState: menyimpan nilai input password yang diketik user
  const [password, setPassword] = useState("");

  // handleLogin: fungsi yang dijalankan saat tombol Login diklik
  const handleLogin = () => {
    // VALIDASI: cek apakah email dan password sudah diisi
    if (!email || !password) {
      alert("Isi email dan password!");
      return; // Hentikan proses jika ada field yang kosong
    }

    // ADMIN: cek apakah email dan password cocok dengan akun admin
    if (
      email.trim().toLowerCase() === "admin@gmail.com" &&
      password === "123"
    ) {
      // Simpan role "admin" dan email ke localStorage agar bisa diakses di halaman lain
      localStorage.setItem("role", "admin");
      localStorage.setItem("user", email);
      alert("Login admin berhasil!");
      // Arahkan ke halaman dashboard admin
      navigate("/admin");
      return;
    }

    // USER BIASA: jika bukan admin, simpan sebagai user biasa
    localStorage.setItem("role", "user");
    localStorage.setItem("user", email);
    alert("Login user berhasil!");
    // Arahkan ke halaman utama
    navigate("/");
  };

  return (
    <div className="login-page">
      {/* Panel kiri: gradient ungu + gambar kue */}
      <div className="login-bg">

        {/* Gambar kue — mix-blend-mode multiply supaya nyambung dengan background */}
        <img
          src="/bakery-panel.png"
          className="login-bakery-img"
          alt=""
          aria-hidden="true"
        />

        {/* Brand name di atas */}
        <div className="login-brand">
          <span className="login-brand-icon">✦</span>
          <span className="login-brand-name">SweetBites</span>
          <span className="login-brand-icon">✦</span>
        </div>

        {/* Hero image utama — satu gambar besar dengan frame */}
        <div className="login-hero-wrap">
          <div className="login-hero-ring login-hero-ring-outer"></div>
          <div className="login-hero-ring login-hero-ring-mid"></div>
          <img src="/strawberrycake.jpg" className="login-hero-img" alt="Sweet cake" />
          <div className="login-hero-glow"></div>
        </div>

        {/* Gambar kecil mengambang di sudut */}
        <img src="/cheesecake.jpg"   className="login-float-img login-float-1" alt="" />
        <img src="/chocomousse.jpg"  className="login-float-img login-float-2" alt="" />
        <img src="/blackforest.jpg"  className="login-float-img login-float-3" alt="" />

        {/* Tagline di bawah */}
        <div className="login-tagline">
          <p>Handcrafted with love, served with joy</p>
        </div>

        {/* Sparkle dekorasi */}
        <span className="lspark lspark-1">✦</span>
        <span className="lspark lspark-2">✧</span>
        <span className="lspark lspark-3">✦</span>
        <span className="lspark lspark-4">✧</span>
      </div>

      {/* Kotak form login utama */}
      <div className="login-box">
        {/* Glass card background */}
        <div className="login-form-card">
          <div className="login-icon">🍰</div>
          <h2>Welcome Back</h2>
          <p className="login-sub">Masuk untuk lanjut ke SweetBites</p>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
