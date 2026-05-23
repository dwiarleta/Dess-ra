// Import useEffect untuk menjalankan kode saat komponen dimuat atau dependensi berubah
import { useEffect } from "react";

// Import useLocation untuk membaca URL saat ini (pathname = path tanpa query string)
import { useLocation } from "react-router-dom";

// Komponen ScrollToTop: otomatis scroll ke atas setiap kali user berpindah halaman
// Tidak merender apapun ke layar (return null), hanya menjalankan efek samping
function ScrollToTop() {
  // Ambil pathname dari URL saat ini, contoh: "/detail/lava-cake"
  const { pathname } = useLocation();

  // useEffect: dijalankan setiap kali pathname berubah (user berpindah halaman)
  useEffect(() => {
    // Scroll halaman ke posisi paling atas dengan animasi smooth
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]); // Dependensi: dijalankan ulang setiap pathname berubah

  // Komponen ini tidak merender elemen apapun ke DOM
  return null;
}

export default ScrollToTop;
