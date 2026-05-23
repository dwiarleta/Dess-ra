// Import useState untuk menyimpan nilai input form
import { useState } from "react";

// Import useNavigate untuk berpindah halaman setelah data berhasil disimpan
import { useNavigate } from "react-router-dom";

// Import file CSS untuk styling halaman form
import "./FormPage.css";

// Import koneksi database Firestore
import { db } from "./firebase";

// collection: referensi ke koleksi Firestore, addDoc: menambahkan dokumen baru
import { collection, addDoc } from "firebase/firestore";

function AddData() {
  // useNavigate: fungsi untuk berpindah halaman
  const navigate = useNavigate();

  // useState: menyimpan nilai input judul dessert
  const [title, setTitle] = useState("");

  // useState: menyimpan nilai pilihan kategori, default "Cookies"
  const [category, setCategory] = useState("Cookies");

  // handleSubmit: fungsi async yang dijalankan saat tombol Simpan diklik
  const handleSubmit = async () => {
    // Validasi: pastikan judul dan kategori sudah diisi
    if (!title || !category) {
      alert("Semua field harus diisi!");
      return;
    }

    try {
      // Buat objek data dessert baru dengan nilai default untuk field yang tidak diisi di form ini
      const newData = {
        title,
        category,
        bahan: [],              // Array bahan kosong, bisa diisi nanti lewat Edit
        video: "",              // URL video kosong
        time: "5 min",          // Waktu default
        level: "Mudah",         // Level default
        image: "/placeholder.svg", // Gambar placeholder
      };

      // Simpan dokumen baru ke koleksi "desserts" di Firestore
      await addDoc(collection(db, "desserts"), newData);

      alert("Dessert berhasil ditambahkan!");

      // Reset form ke nilai awal setelah berhasil disimpan
      setTitle("");
      setCategory("Cookies");

      // Kembali ke halaman admin setelah berhasil
      navigate("/admin");

    } catch (err) {
      console.error(err);
      alert("Gagal menambahkan dessert");
    }
  };

  return (
    <div className="form-page">
      <h1>Tambah Data</h1>

      {/* INPUT JUDUL: onChange memperbarui state 'title' */}
      <input
        type="text"
        placeholder="Judul Dessert"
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

      {/* Tombol simpan: memanggil handleSubmit saat diklik */}
      <button onClick={handleSubmit}>
        Simpan
      </button>
    </div>
  );
}

export default AddData;
