// Import file CSS untuk styling halaman Artikel
import "./Artikel.css";

// useState: menyimpan data yang bisa berubah, useEffect: menjalankan kode saat komponen dimuat
import { useState, useEffect, useRef } from "react";

// Link: komponen navigasi React Router tanpa reload halaman
import { Link } from "react-router-dom";

// ================================================================
// LazyVideo: komponen video YouTube yang hanya dimuat saat terlihat
// di layar (lazy load). Sebelum di-scroll, tampilkan thumbnail dulu.
// ================================================================
function LazyVideo({ src, title }) {
  // activated: true = iframe sudah dimuat, false = masih tampil thumbnail
  const [activated, setActivated] = useState(false);

  // ref untuk elemen wrapper video, dipakai IntersectionObserver
  const wrapperRef = useRef(null);

  // Ambil video ID dari URL embed YouTube
  // Contoh: "https://www.youtube.com/embed/C0RUXZswdD0" → "C0RUXZswdD0"
  const videoId = src.split("/embed/")[1]?.split("?")[0];

  // URL thumbnail kualitas tinggi dari YouTube (tidak perlu request ke server video)
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    // IntersectionObserver: pantau apakah elemen masuk ke viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Saat video masuk viewport, aktifkan (muat iframe)
          setActivated(true);
          observer.unobserve(el); // Berhenti memantau setelah aktif
        }
      },
      { rootMargin: "200px" } // Mulai load 200px sebelum video terlihat
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="dessert-video" ref={wrapperRef}>
      {activated ? (
        // Setelah aktif: tampilkan iframe YouTube yang sesungguhnya
        <iframe
          src={`${src}?autoplay=0`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        // Sebelum aktif: tampilkan thumbnail ringan dengan tombol play
        <div
          className="video-thumbnail"
          onClick={() => setActivated(true)}
          role="button"
          aria-label={`Putar video ${title}`}
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setActivated(true)}
        >
          <img src={thumbnailUrl} alt={`Thumbnail ${title}`} />
          <div className="video-play-btn" aria-hidden="true">
            <svg viewBox="0 0 68 48" width="68" height="48">
              <path
                d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                fill="#ff0000"
              />
              <path d="M45 24 27 14v20" fill="#fff" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

function Artikel() {
  // useState: menyimpan persentase progress membaca (0-100), dipakai untuk progress bar di atas
  const [progress, setProgress] = useState(0);

  // useState: menyimpan index section dessert yang sedang aktif/terlihat di layar
  const [activeSection, setActiveSection] = useState(0);

  // CEK LOGIN: cek apakah user sudah login dari localStorage
  const isLogin = localStorage.getItem("user") || localStorage.getItem("role");

  // useState: mengontrol apakah popup login ditampilkan
  const [showPopup, setShowPopup] = useState(false);

  // TAMPILKAN POPUP JIKA BELUM LOGIN
  // useEffect: dijalankan saat komponen pertama kali dimuat
  useEffect(() => {
    // Jika belum login, tampilkan popup
    if (!isLogin) {
      setShowPopup(true);
    }
  }, [isLogin]);

  // useEffect: memantau scroll untuk memperbarui progress bar dan section aktif
  useEffect(() => {
    const handleScroll = () => {
      // Hitung total tinggi halaman yang bisa di-scroll
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      // Hitung persentase progress (0-100), hindari pembagian dengan 0
      setProgress(total > 0 ? (current / total) * 100 : 0);

      // Cari section dessert mana yang sedang terlihat di layar
      const sections = document.querySelectorAll(".dessert-section");
      let current_section = 0;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        // Jika bagian atas section sudah melewati 200px dari atas layar, tandai sebagai aktif
        if (rect.top <= 200) current_section = i;
      });
      setActiveSection(current_section);
    };

    // Daftarkan event listener scroll
    window.addEventListener("scroll", handleScroll);
    // Cleanup: hapus event listener saat komponen dihapus
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scrollToSection: fungsi untuk scroll ke section tertentu saat item TOC diklik
  const scrollToSection = (i) => {
    // Cari elemen dengan id "dessert-{i}"
    const el = document.getElementById(`dessert-${i}`);
    if (el) {
      const offset = 120; // Offset agar section tidak tertutup navbar
      // Hitung posisi scroll yang tepat
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Data statis 10 artikel dessert yang ditampilkan di halaman ini
  // Setiap item berisi: title, subtitle, emoji, time, level, desc, tips (array), video (URL embed)
  const desserts = [
    {
      title: "Puding Cokelat Susu",
      subtitle: "Lembut, manis, dan bikin nagih",
      emoji: "🍫",
      time: "10 menit",
      level: "Mudah",
      desc: "Puding cokelat selalu jadi pilihan aman untuk semua orang. Teksturnya lembut, rasa cokelatnya kaya, dan disajikan dingin makin nikmat. Cocok untuk dessert keluarga maupun bekal anak-anak.",
      tips: [
        "Gunakan cokelat batang berkualitas untuk rasa lebih pekat",
        "Tambahkan vla vanilla sebagai pelengkap",
        "Simpan di kulkas minimal 2 jam sebelum disajikan",
      ],
      video: "https://www.youtube.com/embed/C0RUXZswdD0",
    },
    {
      title: "Pisang Goreng Crispy",
      subtitle: "Renyah di luar, lembut di dalam",
      emoji: "🍌",
      time: "8 menit",
      level: "Mudah",
      desc: "Camilan klasik Indonesia yang tidak pernah gagal. Dengan balutan tepung crispy dan taburan gula halus atau cokelat, pisang goreng jadi dessert sederhana yang selalu dirindukan.",
      tips: [
        "Pakai pisang kepok atau raja yang sudah matang",
        "Goreng dengan minyak panas agar tidak menyerap minyak",
        "Tambah topping keju, cokelat, atau susu kental manis",
      ],
      video: "https://www.youtube.com/embed/uZVEU6Hn2A4",
    },
    {
      title: "Es Buah Segar",
      subtitle: "Penyejuk dahaga di siang hari",
      emoji: "🍉",
      time: "3 menit",
      level: "Sangat Mudah",
      desc: "Kombinasi buah-buahan segar dengan sirup manis dan susu kental manis. Dessert ini ringan, menyegarkan, dan kaya vitamin. Sempurna untuk cuaca panas atau acara keluarga.",
      tips: [
        "Pilih buah dengan warna cerah agar terlihat menarik",
        "Tambahkan selasih atau nata de coco untuk variasi tekstur",
        "Sajikan dengan es serut agar lebih dingin",
      ],
      video: "https://www.youtube.com/embed/RnQLC5o6vAY",
    },
    {
      title: "Pancake Mini Fluffy",
      subtitle: "Empuk seperti awan",
      emoji: "🥞",
      time: "6 menit",
      level: "Mudah",
      desc: "Pancake mini dengan tekstur tebal dan empuk ala Jepang. Dilumuri madu atau maple syrup, dessert ini cocok untuk sarapan akhir pekan atau camilan sore yang istimewa.",
      tips: [
        "Diamkan adonan 5 menit sebelum dimasak",
        "Masak dengan api kecil agar matang merata",
        "Sajikan dengan whipped cream dan buah segar",
      ],
      video: "https://www.youtube.com/embed/yWWnoR286-o",
    },
    {
      title: "Klepon Gula Merah",
      subtitle: "Sensasi meletus di mulut",
      emoji: "🍡",
      time: "7 menit",
      level: "Sedang",
      desc: "Jajanan tradisional dengan isi gula merah cair yang meleleh saat digigit. Dibalut kelapa parut, klepon menghadirkan perpaduan rasa manis dan gurih yang khas Nusantara.",
      tips: [
        "Pastikan gula merah tertutup rapat agar tidak bocor",
        "Rebus hingga klepon mengapung tanda matang",
        "Gunakan kelapa parut muda yang dikukus dulu",
      ],
      video: "https://www.youtube.com/embed/IBmpksUOywg",
    },
    {
      title: "Mango Sticky Rice",
      subtitle: "Dessert legendaris dari Thailand",
      emoji: "🥭",
      time: "8 menit",
      level: "Sedang",
      desc: "Ketan pulen disiram saus santan gurih, dipadukan dengan potongan mangga manis. Kombinasi rasa manis, gurih, dan creamy ini bikin siapa saja jatuh cinta sejak suapan pertama.",
      tips: [
        "Rendam ketan minimal 4 jam sebelum dikukus",
        "Pilih mangga harum manis yang sudah matang sempurna",
        "Tambahkan wijen sangrai sebagai topping",
      ],
      video: "https://www.youtube.com/embed/zFRtxyy9Y8A",
    },
    {
      title: "Brownies Kukus Cokelat",
      subtitle: "Lembab dan kaya rasa cokelat",
      emoji: "🍰",
      time: "8 menit",
      level: "Sedang",
      desc: "Brownies kukus dengan tekstur lembab dan rasa cokelat yang intens. Tanpa oven, dessert ini bisa dibuat siapa saja dengan hasil seperti buatan toko kue terkenal.",
      tips: [
        "Tutup tutup kukusan dengan kain agar uap air tidak menetes",
        "Gunakan dark cooking chocolate untuk rasa lebih dalam",
        "Beri topping keju parut atau meses",
      ],
      video: "https://www.youtube.com/embed/b3E2H2AHIJA",
    },
    {
      title: "Cendol Dawet",
      subtitle: "Manis legit dengan santan creamy",
      emoji: "🥤",
      time: "12 menit",
      level: "Mudah",
      desc: "Minuman tradisional dari tepung beras dengan kuah santan dan gula merah. Cendol dawet menjadi penyejuk favorit yang selalu hadir di berbagai acara di Indonesia.",
      tips: [
        "Saring cendol di air es agar kenyal",
        "Gunakan gula aren asli untuk aroma khas",
        "Tambahkan sedikit garam pada santan agar gurih",
      ],
      video: "https://www.youtube.com/embed/sYeRYfiD6y8",
    },
    {
      title: "Yogurt Parfait Buah",
      subtitle: "Sehat, ringan, dan instagramable",
      emoji: "🍓",
      time: "4 menit",
      level: "Sangat Mudah",
      desc: "Lapisan yogurt, granola, dan buah segar yang menyegarkan. Selain enak, parfait ini juga rendah kalori dan kaya probiotik—pilihan dessert sehat untuk kamu yang menjaga pola makan.",
      tips: [
        "Gunakan greek yogurt untuk tekstur lebih creamy",
        "Tambahkan madu sebagai pemanis alami",
        "Variasi buah: stroberi, blueberry, kiwi, atau pisang",
      ],
      video: "https://www.youtube.com/embed/Rr4kE71EKoI",
    },
    {
      title: "Kue Cubit Cokelat",
      subtitle: "Camilan kekinian setengah matang",
      emoji: "🧁",
      time: "6 menit",
      level: "Mudah",
      desc: "Kue mungil khas jajanan jalanan yang disajikan setengah matang dengan topping melimpah. Rasa cokelatnya yang lumer di tengah jadi daya tarik utama dessert ini.",
      tips: [
        "Panaskan cetakan dulu sebelum tuang adonan",
        "Angkat saat permukaan masih sedikit basah",
        "Topping favorit: keju, meses, oreo, atau matcha",
      ],
      video: "https://www.youtube.com/embed/URc-pa9BLmk",
    },
  ];

  // BLOK AKSES JIKA BELUM LOGIN
  // Conditional rendering: jika belum login, tampilkan popup dan sembunyikan konten
  if (!isLogin) {
    return (
      <div className="artikel-page">
        {/* Tampilkan popup login jika showPopup = true */}
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-box">
              <h2>🔒 Akses Dibatasi</h2>
              <p>Anda harus login terlebih dahulu untuk melihat konten ini</p>

              <div className="popup-actions">
                {/* Tombol Nanti: tutup popup */}
                <button onClick={() => setShowPopup(false)}>Nanti</button>
                {/* Tombol Login: arahkan ke halaman login */}
                <button
                  className="login-btn"
                  onClick={() => (window.location.href = "/login")}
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

  return (
    <div className="artikel-page">
      {/* PROGRESS BAR: bar tipis di atas halaman yang menunjukkan progress membaca */}
      <div className="reading-progress">
        {/* Lebar bar diatur dinamis berdasarkan state 'progress' (0-100%) */}
        <div
          className="reading-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="artikel-container">
        {/* HERO: bagian header artikel dengan judul dan deskripsi */}
        <header className="artikel-hero">
          <span className="hero-pill">✨ Resep Pilihan</span>
          <h1 className="hero-title">
            10 Aneka Dessert Sederhana
            <br />
            <span className="hero-title-sub">untuk Camilan Sehari-hari</span>
          </h1>

          {/* Meta info: penulis, tanggal, estimasi waktu baca */}
          <div className="hero-meta">
            <span>Tim Sweet Bites</span>
            <span className="dot">•</span>
            <span>Maret 2026</span>
            <span className="dot">•</span>
            <span>⏱ 10 menit baca</span>
          </div>

          <p className="hero-desc">
            Jadikan aneka dessert sederhana ini sebagai camilan favorit di rumah.
            Bukan cuma enak dan manis, dessert ini juga mudah dibuat tanpa alat
            atau bahan yang ribet. Cocok banget buat kamu yang lagi pengen ngemil
            tapi tetap praktis.
          </p>
        </header>

        {/* Layout dua kolom: TOC di kiri, konten utama di kanan */}
        <div className="artikel-layout">
          {/* TABLE OF CONTENTS (TOC): daftar isi di sidebar kiri */}
          <aside className="artikel-toc">
            <h3>📑 Daftar Isi</h3>
            <ul>
              {/* Mapping: render satu item TOC untuk setiap dessert */}
              {desserts.map((d, i) => (
                <li
                  key={i}
                  // Class "active" ditambahkan jika section ini sedang terlihat di layar
                  className={activeSection === i ? "active" : ""}
                  // Klik item TOC untuk scroll ke section yang sesuai
                  onClick={() => scrollToSection(i)}
                >
                  {/* Nomor urut dengan padding nol di depan (01, 02, dst) */}
                  <span className="toc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="toc-title">{d.title}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* MAIN CONTENT: konten artikel utama */}
          <main className="artikel-main">
            {/* Mapping: render satu section untuk setiap dessert */}
            {desserts.map((d, i) => (
              <section
                key={i}
                id={`dessert-${i}`}  // id dipakai oleh scrollToSection untuk scroll ke sini
                className="dessert-section"
              >
                {/* Header section: nomor urut dan judul */}
                <div className="dessert-header">
                  <span className="dessert-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="dessert-title">
                      <span className="dessert-emoji">{d.emoji}</span>
                      {d.title}
                    </h2>
                    <p className="dessert-subtitle">{d.subtitle}</p>
                  </div>
                </div>

                {/* Meta info: waktu dan tingkat kesulitan */}
                <div className="dessert-meta">
                  <span>⏱ {d.time}</span>
                  <span>📊 {d.level}</span>
                </div>

                {/* Video tutorial: lazy load, hanya dimuat saat user scroll ke sini */}
                <LazyVideo src={d.video} title={d.title} />

                {/* Deskripsi singkat dessert */}
                <p className="dessert-desc">{d.desc}</p>

                {/* Tips membuat: daftar tips dalam format list */}
                <div className="dessert-tips">
                  <h4>💡 Tips Membuat</h4>
                  <ul>
                    {/* Mapping: render satu <li> untuk setiap tip */}
                    {d.tips.map((tip, j) => (
                      <li key={j}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}

            {/* CLOSING: bagian penutup artikel */}
            <section className="artikel-closing">
              <h3>🎉 Selamat Mencoba!</h3>
              <p>
                Itulah 10 aneka dessert sederhana yang bisa kamu coba di rumah.
                Mulai dari yang tradisional hingga modern, semuanya mudah dibuat
                dengan bahan yang gampang ditemukan. Jangan lupa share pengalaman
                memasakmu dan tag <strong>@SweetBites</strong> ya!
              </p>

              {/* Hashtag terkait artikel */}
              <div className="artikel-tags">
                <span>#DessertSederhana</span>
                <span>#CamilanRumahan</span>
                <span>#ResepMudah</span>
                <span>#SweetBites</span>
              </div>

              {/* Link kembali ke halaman utama */}
              <Link to="/" className="back-home-btn">
                ← Kembali ke Beranda
              </Link>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Artikel;
