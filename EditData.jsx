// Import useParams untuk membaca parameter id dari URL, useNavigate untuk berpindah halaman
import { useParams, useNavigate } from "react-router-dom";

// Import useState untuk menyimpan nilai input form, useEffect untuk memuat data awal
import { useState, useEffect } from "react";

// Import file CSS untuk styling halaman form
import "./FormPage.css";

function EditData() {
  // Ambil parameter 'id' dari URL, contoh: /edit/3 → id = "3"
  const { id } = useParams();

  // useNavigate: fungsi untuk berpindah halaman setelah update berhasil
  const navigate = useNavigate();

  // useState: menyimpan nilai input judul yang sedang diedit
  const [title, setTitle] = useState("");

  // useState: menyimpan nilai pilihan kategori yang sedang diedit
  const [category, setCategory] = useState("Cookies");

  // useEffect: dijalankan saat komponen pertama kali dimuat atau saat 'id' berubah
  // Fungsi ini mengambil data yang akan diedit dari localStorage
  useEffect(() => {
    // Ambil data artikel dari localStorage, default array kosong jika tidak ada
    const data = JSON.parse(localStorage.getItem("dataArtikel")) || [];

    // Cari item yang id-nya cocok dengan id dari URL (konversi ke Number karena id dari URL adalah string)
    const item = data.find(d => d.id === Number(id));

    if (item) {
      // Jika data ditemukan, isi form dengan data yang ada
      setTitle(item.title);
      setCategory(item.category);
    } else {
      // Jika data tidak ditemukan, tampilkan pesan dan kembali ke admin
      alert("Data tidak ditemukan!");
      navigate("/admin");
    }
  }, [id, navigate]); // Dijalankan ulang jika id atau navigate berubah

  // handleUpdate: fungsi yang dijalankan saat tombol Update diklik
  const handleUpdate = () => {
    // Validasi: pastikan judul dan kategori sudah diisi
    if (!title || !category) {
      alert("Semua field harus diisi!");
      return;
    }

    // Ambil semua data dari localStorage
    const data = JSON.parse(localStorage.getItem("dataArtikel")) || [];

    // Mapping: perbarui item yang id-nya cocok, biarkan item lain tetap sama
    const updated = data.map(d =>
      d.id === Number(id)
        ? { ...d, title, category }  // Spread operator: salin semua field lama, timpa title dan category
        : d
    );

    // Simpan kembali data yang sudah diperbarui ke localStorage
    localStorage.setItem("dataArtikel", JSON.stringify(updated));

    // Kembali ke halaman admin setelah berhasil update
    navigate("/admin");
  };

  return (
    <div className="form-page">
      <h1>Edit Data</h1>

      {/* INPUT JUDUL: onChange memperbarui state 'title' */}
      <input
        type="text"
        placeholder="Judul Artikel"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* DROPDOWN KATEGORI: onChange memperbarui state 'category' */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Cookies">Cookies</option>
        <option value="Ice">Ice</option>
        <option value="Pudding">Pudding</option>
        <option value="Cake">Cake</option>
        <option value="Drink">Drink</option>
      </select>

      {/* Tombol update: memanggil handleUpdate saat diklik */}
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditData;
