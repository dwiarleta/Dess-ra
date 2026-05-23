import "./Admin.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dessertsData from "./dessertsData";

// Firebase imports
import { db } from "./firebase"; // <-- sesuaikan path firebase.js 
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  writeBatch,
} from "firebase/firestore";

const DESSERTS_COL = "desserts";
const CATEGORIES_COL = "categories";

function Admin() {
  const navigate = useNavigate();

  const [desserts, setDesserts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingDesserts, setLoadingDesserts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [articles] = useState(Array(10).fill({}));

  // Modal hanya untuk EDIT (tambah sekarang inline)
  const [showEditDessertModal, setShowEditDessertModal] = useState(false);
  const [showEditCategoryModal, setShowEditCategoryModal] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("Mudah");
  const [image, setImage] = useState("");
  const [time, setTime] = useState("10 min");
  const [bahan, setBahan] = useState("");
  const [video, setVideo] = useState("");

  const [newCategory, setNewCategory] = useState("");
  const [editDessert, setEditDessert] = useState(null);
  const [editCategory, setEditCategory] = useState({ old: "", new: "", docId: "" });

  const [activePage, setActivePage] = useState("dashboard");
  const [openMenus, setOpenMenus] = useState({ dessert: true, kategori: true });

  // ─── Auth check ───────────────────────────────────────────────────────────
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") navigate("/");
  }, [navigate]);

  // ─── Fetch desserts dari Firestore (TANPA auto-seed) ──────────────────────
  useEffect(() => {
    const fetchDesserts = async () => {
      try {
        const snapshot = await getDocs(collection(db, DESSERTS_COL));
        setDesserts(snapshot.docs.map((d) => ({ ...d.data(), firestoreId: d.id })));
      } catch (err) {
        console.error("Gagal fetch desserts:", err);
      } finally {
        setLoadingDesserts(false);
      }
    };
    fetchDesserts();
  }, []);

  // ─── Fetch categories dari Firestore (TANPA auto-seed) ────────────────────
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, CATEGORIES_COL));
        setCategories(snapshot.docs.map((d) => ({ name: d.data().name, docId: d.id })));
      } catch (err) {
        console.error("Gagal fetch categories:", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // ─── CRUD Kategori ────────────────────────────────────────────────────────
  const addCategory = async () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    if (categories.some((c) => c.name === trimmed)) {
      alert("Kategori sudah ada!");
      return;
    }
    try {
      const docRef = await addDoc(collection(db, CATEGORIES_COL), { name: trimmed });
      setCategories([...categories, { name: trimmed, docId: docRef.id }]);
      setNewCategory("");
      setActivePage("daftar-kategori");
    } catch (err) {
      console.error("Gagal tambah kategori:", err);
    }
  };

  const updateCategory = async () => {
    const trimmed = editCategory.new.trim();
    if (!trimmed) return;
    try {
      await updateDoc(doc(db, CATEGORIES_COL, editCategory.docId), { name: trimmed });
      setCategories(categories.map((c) =>
        c.docId === editCategory.docId ? { ...c, name: trimmed } : c
      ));
      const affected = desserts.filter((d) => d.category === editCategory.old);
      await Promise.all(
        affected.map((d) =>
          updateDoc(doc(db, DESSERTS_COL, d.firestoreId), { category: trimmed })
        )
      );
      setDesserts(desserts.map((d) =>
        d.category === editCategory.old ? { ...d, category: trimmed } : d
      ));
      setShowEditCategoryModal(false);
    } catch (err) {
      console.error("Gagal update kategori:", err);
    }
  };

  const deleteCategory = async (cat) => {
    if (!window.confirm(`Yakin hapus kategori "${cat.name}"?`)) return;
    try {
      await deleteDoc(doc(db, CATEGORIES_COL, cat.docId));
      const affected = desserts.filter((d) => d.category === cat.name);
      await Promise.all(
        affected.map((d) => deleteDoc(doc(db, DESSERTS_COL, d.firestoreId)))
      );
      setCategories(categories.filter((c) => c.docId !== cat.docId));
      setDesserts(desserts.filter((d) => d.category !== cat.name));
    } catch (err) {
      console.error("Gagal hapus kategori:", err);
    }
  };

  // ─── CRUD Dessert ─────────────────────────────────────────────────────────
  const addDessert = async () => {
    if (!title || !category) return;
    const newDessert = {
      title,
      name: title,
      category,
      level,
      time,
      image: image || "",
      img: image || "",
      bahan: bahan
        ? bahan.split("\n").map((b) => b.trim()).filter(Boolean)
        : [],
      video,
    };
    try {
      const docRef = await addDoc(collection(db, DESSERTS_COL), newDessert);
      setDesserts([...desserts, { ...newDessert, firestoreId: docRef.id }]);
      setTitle(""); setCategory(""); setLevel("Mudah"); setImage("");
      setTime("10 min"); setBahan(""); setVideo("");
      setActivePage("daftar-dessert");
    } catch (err) {
      console.error("Gagal tambah dessert:", err);
    }
  };

  const updateDessert = async () => {
    if (!editDessert) return;
    const updated = {
      ...editDessert,
      name: editDessert.title,
      img: editDessert.image,
      bahan: typeof editDessert.bahan === "string"
        ? editDessert.bahan.split("\n").map((b) => b.trim()).filter(Boolean)
        : editDessert.bahan,
    };
    try {
      const { firestoreId, ...dataToSave } = updated;
      await updateDoc(doc(db, DESSERTS_COL, firestoreId), dataToSave);
      setDesserts(desserts.map((d) => (d.firestoreId === firestoreId ? updated : d)));
      setShowEditDessertModal(false);
      setEditDessert(null);
    } catch (err) {
      console.error("Gagal update dessert:", err);
    }
  };

  const deleteDessert = async (firestoreId) => {
    if (!window.confirm("Yakin hapus dessert ini?")) return;
    try {
      await deleteDoc(doc(db, DESSERTS_COL, firestoreId));
      setDesserts(desserts.filter((d) => d.firestoreId !== firestoreId));
    } catch (err) {
      console.error("Gagal hapus dessert:", err);
    }
  };

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const toggleMenu = (menu) =>
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));

  const getLevelBadge = (lvl) => {
    const colors = {
      Mudah: { bg: "#e6f9e6", color: "#2e7d32" },
      Sedang: { bg: "#fff8e1", color: "#f57f17" },
      Sulit: { bg: "#fce4ec", color: "#c62828" },
    };
    const style = colors[lvl] || colors["Mudah"];
    return (
      <span className="level-badge" style={{ background: style.bg, color: style.color }}>
        {lvl}
      </span>
    );
  };

  const dessertCount = desserts.length;
  const categoryCount = categories.length;
  const articleCount = articles.length;
  const getDessertCountByCategory = (catName) =>
    desserts.filter((d) => d.category === catName).length;

  // ─── Loading state ────────────────────────────────────────────────────────
  if (loadingDesserts || loadingCategories) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontSize: "1.2rem", color: "#e91e8c" }}>
        ⏳ Memuat data...
      </div>
    );
  }

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="admin-page">
      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-header">
            <span className="sidebar-icon">🍰</span>
            <h2>Admin</h2>
          </div>

          <ul>
            <li className={activePage === "dashboard" ? "active" : ""} onClick={() => setActivePage("dashboard")}>
              <span className="menu-icon">📊</span> Dashboard
            </li>
            <li className={activePage === "artikel" ? "active" : ""} onClick={() => navigate("/artikel")}>
              <span className="menu-icon">📝</span> Artikel
            </li>

            <li className="menu-parent" onClick={() => toggleMenu("dessert")}>
              <span className="menu-icon">🍰</span> Dessert
              <span className={`arrow ${openMenus.dessert ? "open" : ""}`}>▸</span>
            </li>
            {openMenus.dessert && (
              <div className="submenu">
                <li className={activePage === "daftar-dessert" ? "active" : ""} onClick={() => setActivePage("daftar-dessert")}>
                  📋 Daftar Dessert
                </li>
                <li className={activePage === "tambah-dessert" ? "active" : ""}
                  onClick={() => setActivePage("tambah-dessert")}>
                  ➕ Tambah Dessert
                </li>
              </div>
            )}

            <li className="menu-parent" onClick={() => toggleMenu("kategori")}>
              <span className="menu-icon">🏷️</span> Kategori Dessert
              <span className={`arrow ${openMenus.kategori ? "open" : ""}`}>▸</span>
            </li>
            {openMenus.kategori && (
              <div className="submenu">
                <li className={activePage === "daftar-kategori" ? "active" : ""} onClick={() => setActivePage("daftar-kategori")}>
                  📋 Daftar Kategori
                </li>
                <li className={activePage === "tambah-kategori" ? "active" : ""}
                  onClick={() => setActivePage("tambah-kategori")}>
                  ➕ Tambah Kategori
                </li>
              </div>
            )}

            <li className="logout-sidebar" onClick={() => {
              localStorage.removeItem("role");
              localStorage.removeItem("email");
              localStorage.removeItem("user");
              navigate("/");
            }}>
              <span className="menu-icon">🚪</span> Logout
            </li>
          </ul>
        </aside>

        <main className="main-content">
          {/* ── DASHBOARD ── */}
          {activePage === "dashboard" && (
            <>
              <div className="page-header">
                <h1>Dashboard</h1>
                <p className="subtitle">Selamat datang di dashboard admin SweetBites.</p>
              </div>

              <div className="stats">
                <div className="stat-card">
                  <div className="stat-icon stat-icon-artikel">📄</div>
                  <div className="stat-info"><h2>{articleCount}</h2><p>Total Artikel</p></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon stat-icon-dessert">🍰</div>
                  <div className="stat-info"><h2>{dessertCount}</h2><p>Total Dessert</p></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon stat-icon-kategori">🏷️</div>
                  <div className="stat-info"><h2>{categoryCount}</h2><p>Kategori Dessert</p></div>
                </div>
              </div>

              <div className="tables">
                <div className="table-box">
                  <div className="table-header">
                    <h3>Kategori Dessert</h3>
                    <button onClick={() => setActivePage("tambah-kategori")}>+ Tambah Kategori</button>
                  </div>
                  <table>
                    <thead><tr><th>Nama Kategori</th><th>Jumlah</th><th>Aksi</th></tr></thead>
                    <tbody>
                      {categories.map((cat) => (
                        <tr key={cat.docId}>
                          <td>{cat.name}</td>
                          <td>{getDessertCountByCategory(cat.name)}</td>
                          <td>
                            <button className="edit-btn" onClick={() => {
                              setEditCategory({ old: cat.name, new: cat.name, docId: cat.docId });
                              setShowEditCategoryModal(true);
                            }}>Edit</button>
                            <button className="delete-btn" onClick={() => deleteCategory(cat)}>Hapus</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="table-footer">Total {categoryCount} kategori</p>
                </div>

                <div className="table-box">
                  <div className="table-header">
                    <h3>Data Dessert Terbaru</h3>
                    <button onClick={() => setActivePage("tambah-dessert")}>+ Tambah Dessert</button>
                  </div>
                  <table>
                    <thead><tr><th>Nama Dessert</th><th>Kategori</th><th>Level</th><th>Aksi</th></tr></thead>
                    <tbody>
                      {desserts.slice(-5).reverse().map((d) => (
                        <tr key={d.firestoreId}>
                          <td className="dessert-name-cell">
                            {(d.image || d.img) && <img src={d.image || d.img} alt={d.title || d.name} className="dessert-thumb" />}
                            {d.title || d.name}
                          </td>
                          <td>{d.category}</td>
                          <td>{getLevelBadge(d.level)}</td>
                          <td>
                            <button className="edit-btn" onClick={() => {
                              setEditDessert({ ...d, title: d.title || d.name, image: d.image || d.img, bahan: Array.isArray(d.bahan) ? d.bahan.join("\n") : (d.bahan || "") });
                              setShowEditDessertModal(true);
                            }}>Edit</button>
                            <button className="delete-btn" onClick={() => deleteDessert(d.firestoreId)}>Hapus</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="table-footer">Total {dessertCount} dessert</p>
                </div>
              </div>
            </>
          )}

          {/* ── DAFTAR DESSERT ── */}
          {activePage === "daftar-dessert" && (
            <>
              <div className="page-header">
                <h1>Daftar Dessert</h1>
                <div className="breadcrumb">
                  <span onClick={() => setActivePage("dashboard")}>Dashboard</span> › <span>Dessert</span> › <span className="active-crumb">Daftar Dessert</span>
                </div>
              </div>
              <div className="table-box full-width">
                <div className="table-header">
                  <h3></h3>
                  <button onClick={() => setActivePage("tambah-dessert")}>+ Tambah Dessert</button>
                </div>
                <table>
                  <thead><tr><th>No</th><th>Nama Dessert</th><th>Kategori</th><th>Tingkat Kesulitan</th><th>Aksi</th></tr></thead>
                  <tbody>
                    {desserts.map((d, i) => (
                      <tr key={d.firestoreId}>
                        <td>{i + 1}</td>
                        <td className="dessert-name-cell">
                          {(d.image || d.img) && <img src={d.image || d.img} alt={d.title || d.name} className="dessert-thumb" />}
                          {d.title || d.name}
                        </td>
                        <td>{d.category}</td>
                        <td>{getLevelBadge(d.level)}</td>
                        <td>
                          <button className="edit-btn" onClick={() => {
                            setEditDessert({ ...d, title: d.title || d.name, image: d.image || d.img, bahan: Array.isArray(d.bahan) ? d.bahan.join("\n") : (d.bahan || "") });
                            setShowEditDessertModal(true);
                          }}>Edit</button>
                          <button className="delete-btn" onClick={() => deleteDessert(d.firestoreId)}>Hapus</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="table-footer">Total {dessertCount} dessert</p>
              </div>
            </>
          )}

          {/* ── DAFTAR KATEGORI ── */}
          {activePage === "daftar-kategori" && (
            <>
              <div className="page-header">
                <h1>Daftar Kategori</h1>
                <div className="breadcrumb">
                  <span onClick={() => setActivePage("dashboard")}>Dashboard</span> › <span>Kategori Dessert</span> › <span className="active-crumb">Daftar Kategori</span>
                </div>
              </div>
              <div className="table-box full-width">
                <div className="table-header">
                  <h3></h3>
                  <button onClick={() => setActivePage("tambah-kategori")}>+ Tambah Kategori</button>
                </div>
                <table>
                  <thead><tr><th>No</th><th>Nama Kategori</th><th>Jumlah Dessert</th><th>Aksi</th></tr></thead>
                  <tbody>
                    {categories.map((cat, i) => (
                      <tr key={cat.docId}>
                        <td>{i + 1}</td>
                        <td>{cat.name}</td>
                        <td>{getDessertCountByCategory(cat.name)}</td>
                        <td>
                          <button className="edit-btn" onClick={() => {
                            setEditCategory({ old: cat.name, new: cat.name, docId: cat.docId });
                            setShowEditCategoryModal(true);
                          }}>Edit</button>
                          <button className="delete-btn" onClick={() => deleteCategory(cat)}>Hapus</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="table-footer">Total {categoryCount} kategori</p>
              </div>
            </>
          )}

          {/* ── TAMBAH DESSERT (INLINE) ── */}
          {activePage === "tambah-dessert" && (
            <>
              <div className="page-header">
                <h1>Tambah Dessert</h1>
                <div className="breadcrumb">
                  <span onClick={() => setActivePage("dashboard")}>Dashboard</span> › <span>Dessert</span> › <span className="active-crumb">Tambah Dessert</span>
                </div>
              </div>
              <div className="form-card">
                <div className="form-card-header">
                  <h3>🍰 Tambah Dessert Baru</h3>
                </div>
                <div className="form-card-body">
                  <label>Nama Dessert</label>
                  <input placeholder="Contoh: Chocolate Lava Cake" value={title} onChange={(e) => setTitle(e.target.value)} />
                  <label>Kategori</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">-- Pilih Kategori --</option>
                    {categories.map((c) => <option key={c.docId} value={c.name}>{c.name}</option>)}
                  </select>
                  <label>Tingkat Kesulitan</label>
                  <select value={level} onChange={(e) => setLevel(e.target.value)}>
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                  <label>Waktu (mis. 10 min)</label>
                  <input value={time} onChange={(e) => setTime(e.target.value)} />
                  <label>URL Gambar</label>
                  <input placeholder="/image.jpg" value={image} onChange={(e) => setImage(e.target.value)} />
                  <label>Bahan (1 baris = 1 bahan)</label>
                  <textarea rows={6} placeholder={"3 sdm terigu\n3 sdm gula pasir\n1 butir telur"} value={bahan} onChange={(e) => setBahan(e.target.value)} />
                  <label>URL Video YouTube (embed)</label>
                  <input placeholder="https://www.youtube.com/embed/xxxx" value={video} onChange={(e) => setVideo(e.target.value)} />
                </div>
                <button className="form-submit" onClick={addDessert}>✅ Simpan Dessert</button>
              </div>
            </>
          )}

          {/* ── TAMBAH KATEGORI (INLINE) ── */}
          {activePage === "tambah-kategori" && (
            <>
              <div className="page-header">
                <h1>Tambah Kategori</h1>
                <div className="breadcrumb">
                  <span onClick={() => setActivePage("dashboard")}>Dashboard</span> › <span>Kategori Dessert</span> › <span className="active-crumb">Tambah Kategori</span>
                </div>
              </div>
              <div className="form-card">
                <div className="form-card-header">
                  <h3>🏷️ Tambah Kategori Baru</h3>
                </div>
                <div className="form-card-body">
                  <label>Nama Kategori</label>
                  <input placeholder="Contoh: Brownies" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
                </div>
                <button className="form-submit" onClick={addCategory}>✅ Simpan Kategori</button>
              </div>
            </>
          )}
        </main>
      </div>

      {/* MODAL EDIT DESSERT */}
      {showEditDessertModal && editDessert && (
        <div className="modal-overlay" onClick={() => setShowEditDessertModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>✏️ Edit Dessert</h3>
              <button className="modal-close" onClick={() => setShowEditDessertModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <label>Nama Dessert</label>
              <input value={editDessert.title} onChange={(e) => setEditDessert({ ...editDessert, title: e.target.value })} />
              <label>Kategori</label>
              <select value={editDessert.category} onChange={(e) => setEditDessert({ ...editDessert, category: e.target.value })}>
                {categories.map((c) => <option key={c.docId} value={c.name}>{c.name}</option>)}
              </select>
              <label>Tingkat Kesulitan</label>
              <select value={editDessert.level} onChange={(e) => setEditDessert({ ...editDessert, level: e.target.value })}>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
              <label>Waktu</label>
              <input value={editDessert.time || ""} onChange={(e) => setEditDessert({ ...editDessert, time: e.target.value })} />
              <label>URL Gambar</label>
              <input value={editDessert.image || ""} onChange={(e) => setEditDessert({ ...editDessert, image: e.target.value })} />
              <label>Bahan (1 baris = 1 bahan)</label>
              <textarea rows={6} value={editDessert.bahan || ""} onChange={(e) => setEditDessert({ ...editDessert, bahan: e.target.value })} />
              <label>URL Video</label>
              <input value={editDessert.video || ""} onChange={(e) => setEditDessert({ ...editDessert, video: e.target.value })} />
            </div>
            <button className="modal-submit" onClick={updateDessert}>✅ Update Dessert</button>
          </div>
        </div>
      )}

      {/* MODAL EDIT KATEGORI */}
      {showEditCategoryModal && (
        <div className="modal-overlay" onClick={() => setShowEditCategoryModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>✏️ Edit Kategori</h3>
              <button className="modal-close" onClick={() => setShowEditCategoryModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <label>Nama Kategori</label>
              <input value={editCategory.new} onChange={(e) => setEditCategory({ ...editCategory, new: e.target.value })} />
            </div>
            <button className="modal-submit" onClick={updateCategory}>✅ Update Kategori</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;