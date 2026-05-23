// Import file CSS untuk styling halaman Detail
import "./Detail.css";
// Import hooks React: useState untuk state lokal, useEffect untuk efek samping, useMemo untuk kalkulasi ter-cache
import { useState, useEffect, useMemo } from "react";
// Import useParams untuk membaca parameter URL (id resep), Link untuk navigasi antar halaman
import { useParams, Link } from "react-router-dom";
// Import koneksi database Firestore dari file konfigurasi firebase
import { db } from "./firebase";
// Import fungsi Firestore: collection untuk referensi koleksi, getDocs untuk mengambil semua dokumen
import { collection, getDocs } from "firebase/firestore";

function Detail() {
  // Mengambil parameter 'id' dari URL, contoh: /detail/choco-lava-cake → id = "choco-lava-cake"
  const { id } = useParams();

  // 🔍 cek id dari URL
  console.log("ID DARI URL:", id);

  // useState: menyimpan status centang tiap bahan (key = index bahan, value = true/false)
  const [checked, setChecked] = useState({});

  // useState: menyimpan data resep yang diambil dari Firestore (data yang ditambahkan admin)
  // Nilai awal null, akan diisi setelah fetch berhasil
  // 🔥 State untuk data dari Firestore (data baru dari admin)
  const [firestoreItem, setFirestoreItem] = useState(null);

  // useEffect: dijalankan sekali saat komponen pertama kali dimuat, atau saat 'id' berubah
  // Fungsi ini mengambil data resep dari koleksi "desserts" di Firestore
  // 🔥 Fetch dari Firestore: cari dokumen yang id-nya cocok dengan URL
  useEffect(() => {
    const fetchFromFirestore = async () => {
      try {
        // Mengambil semua dokumen dari koleksi "desserts"
        const snapshot = await getDocs(collection(db, "desserts"));
        // Mencari dokumen yang id-nya sama dengan id dari URL
        const found = snapshot.docs.find((d) => d.id === id);
        if (found) {
          const item = found.data();
          // Menyimpan data ke state, dengan normalisasi field yang mungkin berbeda nama
          setFirestoreItem({
            id: found.id,
            title: item.title || item.name,
            time: item.time || "10 min",
            level: item.level || "Mudah",
            category: item.category || "",
            // Normalisasi field 'bahan': bisa berupa array atau string dipisah newline
            bahan: Array.isArray(item.bahan)
              ? item.bahan
              : item.bahan
              ? String(item.bahan).split("\n").map((b) => b.trim()).filter(Boolean)
              : [],
            video: item.video || "",
          });
        }
      } catch (err) {
        console.error("Gagal fetch detail dari Firestore:", err);
      }
    };
    fetchFromFirestore();
  }, [id]);

  // Mapping alias id: mengatasi ketidakcocokan antara id di dessertsData.js dan key di objek data{}
  // Contoh: dessertsData pakai "lava-cake", tapi objek data{} pakai "choco-lava-cake"
  // 🔥 FIX MISMATCH ID:
  // dessertsData.js pakai id berbeda dari key di object data{} di bawah.
  // Mapping: id dari dessertsData → key yang benar di data{}
  const idAlias = {
    "lava-cake":  "choco-lava-cake",  // dessertsData: "lava-cake", data{}: "choco-lava-cake"
    "cheesecake": "cheese-cake",      // dessertsData: "cheesecake", data{}: "cheese-cake"
  };

  // Jika id dari URL ada di idAlias, gunakan nilai alias-nya; jika tidak, pakai id asli
  // Gunakan alias jika ada, jika tidak pakai id asli dari URL
  const resolvedId = idAlias[id] !== undefined ? idAlias[id] : id;

  // Objek data statis berisi semua resep yang sudah di-hardcode
  // Setiap key adalah id resep, value berisi: title, time, level, category, bahan (array), video (URL embed YouTube)
  const data = {
    "choco-lava-cake": {
      title: "Chocolate Lava Cake",
      time: "7 min",
      level: "Sedang",
      category: "Cake",
      bahan: [
        "3 sdm terigu",
        "3 sdm gula pasir",
        "1 butir telur",
        "vanili secukupnya",
        "3 sdm margarin",
        "50 gram coklat batang",
        "50ml susu uht plain"
      ],
      video: "https://www.youtube.com/embed/BjDfY0Yf330"
    },
    "red-velvet": {
      title: "Red Velvet Cake",
      time: "16 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "Mentega tawar",
        "Tepung terigu",
        "Telur",
        "Yogurt",
        "Gula pasir",
        "Brown sugar (gula coklat)",
        "Baking powder",
        "Baking soda",
        "Pewarna merah (red velvet)"
      ],
      video: "https://www.youtube.com/embed/o_qSB8vAF5g"
    },
    "blackforest": {
      title: "Blackforest Cake",
      time: "6 min",
      level: "Sedang",
      category: "Cake",
      bahan: [
        "225 gr tepung terigu protein sedang",
        "20 gr cocoa powder (coklat bubuk)",
        "5 gr black cocoa powder",
        "1/2 sdt baking powder",
        "1/4 sdt garam",
        "3 butir telur",
        "175 gr gula",
        "3/4 sdt cake emulsifier (SP)",
        "165 gr susu cair",
        "85 gr minyak sayur",
        "50 gr margarin cair"
      ],
      video: "https://www.youtube.com/embed/XnX6fAQ7qos"
    },
    "cheese-cake": {
      title: "Cheese Cake",
      time: "6 min",
      level: "Sulit",
      category: "Cake",
      bahan: [
        "140 Gr Gula Pasir (untuk karamel)",
        "1 Box Prochiz Spready",
        "1 Kaleng Susu Evaporasi",
        "4 Butir Telur",
        "300 Ml Kental Manis",
        "1 Sdt Vanili"
      ],
      video: "https://www.youtube.com/embed/S_cpIIRVw8c"
    },
    "sponge-cake": {
      title: "Sponge Cake",
      time: "5 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "6 kuning telur",
        "75 gr minyak goreng",
        "60 ml susu",
        "100 gr tepung terigu protein rendah",
        "6 putih telur",
        "100 gr gula",
        "1/2 sdt garam"
      ],
      video: "https://www.youtube.com/embed/PMpKi9s2xP8"
    },
    "chiffon-cake": {
      title: "Cheese Chiffon Cake",
      time: "8 min",
      level: "Sedang",
      category: "Cake",
      bahan: [
        "Adonan kuning telur :",
        "75 gram susu uht",
        "75 gram minyak sayur",
        "100 gram tepung terigu protein rendah",
        "1/4 vanilla essence",
        "5 kuning telur",
        "Adonan putih telur :",
        "5 putih telur",
        "1sdt air lemon (bisa pakai air jeruk nipis, cuka atau cream of tartar)",
        "120 gram gula pasir"
      ],
      video: "https://www.youtube.com/embed/XGAp4pX-CQM"
    },
    "carrot-cake": {
      title: "Carrot Cake",
      time: "15 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "2 butir telur (2 eggs)",
        "185 gr gula pasir (Sugar)",
        "100 ml minyak sayut (vegetable oil)",
        "160 gr yoghurt",
        "1/2 Sdt vanilla extract (1/2 tsp vanilla extract)",
        "210 gr tepung serba guna/protein sedang (all-purpose flour)",
        "1 1/2 Sdt baking soda (1 1/2 tsp baking soda)",
        "1/2 Sdt bubuk kayu manis (1/2 tsp cinnamon powder)",
        "2 cubit garam (2 pinches of salt)",
        "150 gr nanas cincang (chooped pineapple)",
        "175 gr Wortel, parut (Carrot, grated)",
        "70 gr kacang walnut (walnuts)"
      ],
      video: "https://www.youtube.com/embed/UtbDXmX5VTA"
    },
    "banana-cake": {
      title: "Banana Cake",
      time: "6 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "200g pisang",
        "50g gula tebu",
        "70g mentega tawar",
        "2 telur",
        "160g tepung kue",
        "6g baking powder",
        "1 pisang (topping)"
      ],
      video: "https://www.youtube.com/embed/NCFrZPukelk"
    },
    "strawberry-cake": {
      title: "Strawberry Cake",
      time: "18 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "4 butir telur (200 gr)",
        "2 cubit garam",
        "-1/2 sdt vanila extract",
        "110 gr gula pasir",
        "115 gr tepung kue / protein rendah",
        "15 gr mentega tawar",
        "25 gr / ml susu cair",
        "Syrup:",
        "100 ml air",
        "10 gr gula pasir",
        "Chantily cream:",
        "450 gr / ml whipping cream cair",
        "45 gr gula pasir",
        "1/2 sdt vanila extract",
        "Strawberry secukupnya untuk potongan dan topping atas"
      ],
      video: "https://www.youtube.com/embed/5JXrg0bsQJg"
    },
    "opera-cake": {
      title: "Opera Cake",
      time: "15 min",
      level: "Sulit",
      category: "Cake",
      bahan: [
        "Bahan A :",
        "150 Putih Telur",
        "¼ st Cream Of Tart",
        "¼ st Garam",
        "80 gr Gula Pasir Rose Brand",
        "Bahan B :",
        "250 grTelur = 5 butir",
        "150 grGula Pasir Rose Brand",
        "¼ st Ny.Liem Vanilla Cream",
        "Bahan C :",
        "50 gr Terigu Bola Salju",
        "150 gr Kacang Almond Powder",
        "Bahan D :",
        "50 gr Mentega Wijsman",
        "COFFEE SYRUP",
        "200 cc Air",
        "50 gr Gula Pasir Rose Brand",
        "7 gr Kopi Instan Nescafe",
        "GANACHE",
        "350 gr Anchor Whipping Cream",
        "350 gr Elmer Dark Classic Compound",
        "25 gr Unsalted Butter",
        "BUTTER CREAM COFFEE",
        "250 gr Unsalted Butter",
        "125 gr Gula Fructose Rose Brand",
        "6 gr Nescafe diseduh dengan 12 gr air panas",
        "6 gr Ny.Liem Mocca Hopyes"
      ],
      video: "https://www.youtube.com/embed/7q2wC2-YToo"
    },
    "crepes-cake": {
      title: "Rainbow Mille Crepes Cake",
      time: "8 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "4 butir telur",
        "75 gram gula pasir",
        "500 ml susu cair full cream",
        "180 gram terigu",
        "75 gram butter/margarin, lelehkan",
        "Aneka pewarna makanan (optional)",
        "CREAM :",
        "400 gram whipping cream cair (kondisi harus dingin)"
      ],
      video: "https://www.youtube.com/embed/NpEncqK8KkQ"
    },
    "matcha-cake": {
      title: "Matcha Coconut Cake",
      time: "7 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "Resep Cake:",
        "4 butir Kuning telur",
        "50 gr Icing Sugar",
        "60 gr Butter cair",
        "90 gr Santan kental",
        "100 gr Terigu Pro. Sedang",
        "12 gr Matcha muchuu",
        "4 butir Putih telur",
        "50 gr Gula",
        "0,5 gr Cream of tartar",
        "Resep Krim Putih:",
        "200 gr Whip cream",
        "20 gr Icing sugar",
        "10 gr Kelapa Kering",
        "Resep Krim Matcha:",
        "300 gr Whip cream",
        "30 gr Icing sugar",
        "15 gr Kelapa kering",
        "12 gr Matcha Muchuu"
      ],
      video: "https://www.youtube.com/embed/V6Is48yi8-U"
    },
    "fudge-cake": {
      title: "Chocolate Fudge Cake",
      time: "3 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "Bahan Cake :",
        "Dark chocolate",
        "Butter",
        "Minyak",
        "Vanilla extract",
        "Gula (caster sugar)",
        "3 telur",
        "Tepung terigu",
        "Cocoa powder",
        "Baking powder",
        "Garam",
        "Air panas / kopi panas",
        "Bahan Frosting",
        "Dark chocolate",
        "Heavy cream",
        "Butter",
        "Garam",
        "Brown sugar"
      ],
      video: "https://www.youtube.com/embed/Cw_5lTwvWfY"
    },
    "pineapple-cake": {
      title: "Pineapple Cake",
      time: "16 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "Bahan Topingan Nanas :",
        "Nanas kalengan model ring 8 slice",
        "Cherry kalengan secukupnya",
        "Brown sugar / gula semut 50 gr",
        "Mentega secukupnnya",
        "Bahan Adonan Kue :",
        "Tepung terigu protein rendah 350 gr",
        "Baking powder 2 sdt",
        "Baking soda 1/2 sdt",
        "Garam 1 sdt",
        "Mentega dicairkan 120 gr",
        "Gula pasir 270 gr",
        "Telur 3 butir",
        "SP emulsifier 1/2 sdt",
        "Vanilla 2 sdt",
        "Pineapple syrup 150 ml"
      ],
      video: "https://www.youtube.com/embed/cx4meJbEhnI"
    },
    "marmer-cake": {
      title: "Marmer Cake",
      time: "13 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "9 butir kuning telur",
        "7 butir putih telur",
        "330 gr margarin dingin/beku",
        "200 gr tepung terigu",
        "250 gr gula halus",
        "1 sachet susu bubuk",
        "1/2 sdt vanili bubuk",
        "1 sdm/10 gr coklat bubuk",
        "sedikit pasta coklat"
      ],
      video: "https://www.youtube.com/embed/H31O6_Ho9J8"
    },
    "lemon-cake": {
      title: "Lemon Layer Cake",
      time: "17 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "Bahan Cake :",
        "180 gr mentega tawar",
        "150 gr gula halus",
        "2 cubit garam",
        "1/2 sdt vanilla",
        "3 butir telur",
        "1 kuning telur",
        "180 gr tepung kue",
        "3/4 sdt baking powder",
        "1/2 sdt baking soda",
        "25 gr air lemon",
        "2 sdm minyak sayur",
        "Parutan 1 buah lemon",
        "Bahan Curd :",
        "65 gr lemon juice",
        "Parutan 1 buah lemon",
        "65 gr gula",
        "2 butir kuning telur",
        "1 telur utuh",
        "2 cubit garam",
        "30 gr mentega",
        "Cream Cheese Frosting :",
        "180 gr mentega tawar",
        "150 gr cream cheese",
        "115 gr gula halus",
        "1/2 sdt vanilla"
      ],
      video: "https://www.youtube.com/embed/sW_fAzEPLQc"
    },
    "rainbow-cake": {
      title: "Rainbow Cake",
      time: "11 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "4 butir telur",
        "10 sdm / 150 gr gula pasir",
        "1 sdt Sp",
        "140 gr / 14 sdm tepung terigu",
        "6 sdm kental manis",
        "1 sachet santan instan uk 65 ml",
        "100 ml minyak sayur",
        "pewarna makanan"
      ],
      video: "https://www.youtube.com/embed/YNrU3KlN2d0"
    },
    "truffle-cake": {
      title: "Chocolate Truffle Cake",
      time: "4 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "180 gr tepung terigu",
        "25 gr cocoa powder",
        "5 gr baking soda",
        "150 gr gula",
        "1/4 sdt garam",
        "96 gr minyak sayur",
        "1 sdt vanilla essence",
        "240 gr susu panas",
        "1 sdm cuka",
        "400 gr dark chocolate",
        "200 gr whipping cream",
        "2 sdm gula",
        "2 sdm air panas",
        "Tambahan :",
        "1 sdm butter",
        "Dark chocolate hiasan",
        "Chocolate shaving",
        "Golden pearls (opsional)"
      ],
      video: "https://www.youtube.com/embed/AwsmTD_7Wn8"
    },
    "mousse-cake": {
      title: "Chocolate Mousse Cake",
      time: "8 min",
      level: "Mudah",
      category: "Cake",
      bahan: [
        "145 gr dark chocolate",
        "garam secubit",
        "1 lembar gelatin / 4 gr gelatin bubuk",
        "115 gr susu cair",
        "225 gr whiping cream cair dingin",
        "1/2 sdt vanilla extract",
        "Chantily Cream :",
        "70 gr whipping cream cair, dingin",
        "7 gr gula pasir"
      ],
      video: "https://www.youtube.com/embed/h_AWYJbKyBc"
    },
    "pound-cake": {
      title: "Orange Pound Cake",
      time: "9 min",
      level: "Sedang",
      category: "Cake",
      bahan: [
        "180 Gr mentega tawar",
        "165 Gr gula pasir",
        "1 1/2 parutan jeruk sunkist",
        "2 cubit garam",
        "1/2 Sdt vanilla extract",
        "3 Butir telur",
        "2 Telur kuning",
        "195 Gr tepung kue",
        "3/4 Sdt Baking powder",
        "55 Gr/ml perasan jeruk sunkist",
        "Sugar glaze :",
        "150 gr gula icing",
        "3-4 sdm orange juice"
      ],
      video: "https://www.youtube.com/embed/AsWvpHp8V5U"
    },
    "vanilla-milkshake": {
      title: "Vanilla Milkshake", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "120 ml susu full cream",
        "2 cup es krim vanilla",
        "1/2 sdt vanilla extract"
      ],
      video: "https://www.youtube.com/embed/K-v-ZA6Et4E"
    },
    "chocolate-milkshake": {
      title: "Chocolate Milkshake", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "100 ml susu",
        "Es krim coklat",
        "Es batu",
        "Whipping cream",
        "Cokocip"
      ],
      video: "https://www.youtube.com/embed/Xo3QYXgADkc"
    },
    "strawberry-milkshake": {
      title: "Strawberry Milkshake", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "A. Selai Stroberi :",
        "Buah Strawberry sesuai kebutuhan",
        "Gula Pasir 100 Gram",
        "Garam sejumput",
        "B. Membuat Milkshake :",
        "Selai Stroberi",
        "Susu Cair 100 ML",
        "Gula Pasir 25 Gram",
        "Bubuk Strawberry Powder",
        "Es batu",
        "Garam"
      ],
      video: "https://www.youtube.com/embed/hwaKBtMqcAs"
    },
    "oreo-milkshake": {
      title: "Oreo Milkshake", time: "5 min", level: "Mudah", category: "Drink",
      bahan: [
        "5 keping biskuit Oreo",
        "secukupnya es batu",
        "150 ml susu cair",
        "secukupnya susu kental manis coklat",
        "secukupnya whipe cream"
      ],
      video: "https://www.youtube.com/embed/topqjvaukDQ"
    },
    "banana-milkshake": {
      title: "Banana Milkshake", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "200 gr pisang",
        "Susu full cream",
        "20 gr susu kental manis",
        "1 scoop es krim vanilla",
        "Es batu"
      ],
      video: "https://www.youtube.com/embed/sE__8Sj2c94"
    },
    "affogato": {
      title: "Affogato", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "2 sendok Es Krim Vanila",
        "1 Shot Espresso atau Kopi Seduh Kental 30ml",
        "1 Shot Kahlua 30ml (opsional)"
      ],
      video: "https://www.youtube.com/embed/m7WtezHUmEc"
    },
    "mocha-milkshake": {
      title: "Mocha Milkshake", time: "3 min", level: "Sedang", category: "Drink",
      bahan: [
        "Instant coffee 11/2 teaspoon",
        "Milk 1/2 cup",
        "Vanilla ice cream 11/2 cup",
        "Chocolate sauce 2 tablespoons",
        "Chocolate flakes/crushed",
        "Whipped cream"
      ],
      video: "https://www.youtube.com/embed/j9fKwemUfBk"
    },
    "iced-mocha-latte": {
      title: "Iced Mocha Latte", time: "4 min", level: "Sedang", category: "Drink",
      bahan: [
        "10 gram coklat powder",
        "Es cube",
        "Fres milk 150 ml",
        "simple syrup 50 ml",
        "Espressi 30 ml"
      ],
      video: "https://www.youtube.com/embed/P2_2oOApvdI"
    },
    "caramel-frappe": {
      title: "Caramel Frappe", time: "5 min", level: "Sedang", category: "Drink",
      bahan: [
        "2 Shot kopi",
        "2 Gelas es",
        "1 Gelas susu",
        "3 Sendok makan gula",
        "1/3 Gelas saus karamel"
      ],
      video: "https://www.youtube.com/embed/ol_1FDz-y2g"
    },
    "ice-cream-coffee": {
      title: "Ice Cream Coffee", time: "4 min", level: "Sedang", category: "Ice",
      bahan: [
        "200 ml whip cream",
        "2 butir telur",
        "50 gram gula",
        "25 ml kopi instan"
      ],
      video: "https://www.youtube.com/embed/hGs6yAfgevE"
    },
    "hot-chocolate-creamy": {
      title: "Hot Chocolate Creamy", time: "5 min", level: "Sedang", category: "Drink",
      bahan: [
        "80g Coklat hitam",
        "300ml susu",
        "5g Bubuk kokoa",
        "25g Gula",
        "8g Kanji dr tepung jagung",
        "30ml susu",
        "Whipping cream",
        "Marshmallow"
      ],
      video: "https://www.youtube.com/embed/-sCoBX841mE"
    },
    "chocolate-smoothie": {
      title: "Coklat Crunch Smoothies", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "Bahan whipe Cream :",
        "1 sdt SP",
        "1 bungkus Susu Bubuk",
        "3 sdm Gula Pasir",
        "1 bungkus Susu Kental Manis",
        "100 ml Air Es",
        "Bahan minuman coklat :",
        "60 gr Bubuk Minuman Coklat",
        "60 gr Susu Kental Manis",
        "300 ml Susu Cair Full Cream",
        "100 ml Susu Evaporasi",
        "Es Batu Secukupnya",
        "Toping :",
        "Keju parut, choco crunch, pasta coklat"
      ],
      video: "https://www.youtube.com/embed/pla2cO10_hA"
    },
    "nutella-milk": {
      title: "Nutella Oat Milk Latte", time: "2 min", level: "Mudah", category: "Drink",
      bahan: [
        "30 - 50 ml susu cair UHT",
        "2 sdm Nutella",
        "Secukupnya batu es",
        "200 ml Oat Milk rasa chocolate hazelnut"
      ],
      video: "https://www.youtube.com/embed/bAkmw4oTGRw"
    },
    "choco-banana-smoothie": {
      title: "Chocolate Banana Smoothie", time: "7 min", level: "Sedang", category: "Drink",
      bahan: [
        "Banana - 3 nos",
        "Dark Chocolate Piece - ½ Cup",
        "Milk - 2 Cups",
        "Honey - 2 tbsp",
        "Ice Cubes - 10 nos",
        "Cinnamon Powder - ½ tsp"
      ],
      video: "https://www.youtube.com/embed/eILdqoJrc8o"
    },
    "mango-smoothie": {
      title: "Mango Smoothie Dessert", time: "5 min", level: "Sedang", category: "Drink",
      bahan: [
        "Whipcream :",
        "2 sachet susu dancow",
        "2 sdm gula pasir",
        "60 gr susu kental manis",
        "50 gr/3 sdm es batu",
        "Bahan jus :",
        "1 kg buah mangga",
        "12 sdm gula pasir",
        "12 sdm skm",
        "300 ml susu UHT full cream",
        "6 bungkus es batu"
      ],
      video: "https://www.youtube.com/embed/UwaJ7DwVXSY"
    },
    "avocado-choco": {
      title: "Avocado Smoothie", time: "1 min", level: "sedang", category: "Drink",
      bahan: [
        "Bahan white Cream :",
        "1 sdt SP",
        "1 bungkus Susu Bubuk",
        "3 sdm Gula Pasir",
        "1 bungkus Susu Kental Manis",
        "100 ml Air Es",
        "Jus Alpukat :",
        "3 buah Alpukat",
        "50 gr Gula Pasir",
        "2 bungkus Susu Kental Manis",
        "200 ml Susu Cair Full Cream",
        "Es Batu Secukupnya"
      ],
      video: "https://www.youtube.com/embed/xAj6ixqklq8"
    },
    "blueberry-smoothie": {
      title: "Blueberry Smoothie", time: "2 min", level: "sedang", category: "Drink",
      bahan: [
        "Unsweetened almond milk",
        "Frozen blueberries",
        "Banana",
        "Vanilla extract",
        "Honey"
      ],
      video: "https://www.youtube.com/embed/wRxXTbeG0O0"
    },
    "peach-cream": {
      title: "Peach Agua Fresca Cream", time: "2 min", level: "sedang", category: "Drink",
      bahan: [
        "2 kantong buah persik beku atau 10 buah persik segar",
        "2 cangkir susu",
        "1 cangkir krim kocok kental atau Half & Half",
        "1 kaleng susu kental manis (lechera) atau 3/4 cangkir gula",
        "2 hingga 3 cangkir air",
        "Es secukupnya"
      ],
      video: "https://www.youtube.com/embed/0hgF-VN3OKg"
    },
    "choco-chip-cookies": {
      title: "Chocolate Chip Cookies", time: "5 min", level: "Mudah", category: "Cookies",
      bahan: [
        "100 gr Margarin",
        "35 gr Butter",
        "80 gr Gula halus",
        "30 gr Gula palem",
        "1sdt Baking Powder",
        "1 sdt Vanila esens",
        "1 btr Telur utuh Size besar",
        "200 Tepung terigu protein rendah",
        "15 gr Susu bubuk",
        "100gr Choco Chip"
      ],
      video: "https://www.youtube.com/embed/H7saUorUd3Y"
    },
    "double-choco-cookies": {
      title: "Double Chocolate Cookies", time: "3 min", level: "Sedang", category: "Cookies",
      bahan: [
        "120 gr tepung terigu",
        "40 gr cocoa powder",
        "1/4 sdt garam",
        "1 sdt baking powder",
        "75 gr butter (leleh)",
        "100 gr gula pasir",
        "100 gr brown sugar",
        "1 butir telur",
        "1 kuning telur",
        "1 sdt vanilla extract",
        "170 gr chocolate chips"
      ],
      video: "https://www.youtube.com/embed/LV99_0ji4q4"
    },
    "choco-crinkle-cookies": {
      title: "Chocolate Crinkle Cookies", time: "3 min", level: "Sedang", category: "Cookies",
      bahan: [
        "60 gr cocoa powder",
        "95 gr brown sugar",
        "95 gr gula putih",
        "50 gr minyak",
        "2 telur",
        "1 sdt vanilla",
        "120 gr tepung terigu",
        "5 gr baking powder",
        "3 gr garam",
        "60 gr icing sugar"
      ],
      video: "https://www.youtube.com/embed/fNen4IXo5kY"
    },
    "brownie-cookies": {
      title: "Brownie Cookies (Fudgy)", time: "3 min", level: "Sedang", category: "Cookies",
      bahan: [
        "100 gr coklat hitam",
        "30 gram mentega tawar",
        "1 telur",
        "50 gram tepung kue",
        "65 gram gula pasir",
        "1 gram soda kue",
        "5 gr coklat bubuk",
        "1 gram garam"
      ],
      video: "https://www.youtube.com/embed/Bj51yJcaq5E"
    },
    "nutella-cookies": {
      title: "Nutella Stuffed Cookies", time: "1 min", level: "Sulit", category: "Cookies",
      bahan: [
        "12 sdm. Nutella",
        "1/2 c. (1 batang) Mentega, dilunakkan",
        "1/2 c. gula merah",
        "1/4 c. gula",
        "1 telur besar",
        "1 sdm. susu",
        "1 sdt. ekstrak vanili murni",
        "1 c. tepung serbaguna",
        "1/2 c. bubuk kakao hitam tanpa pemanis",
        "1/2 sdt. soda kue",
        "1/2 sdt. garam kosher",
        "Garam laut, untuk hiasan"
      ],
      video: "https://www.youtube.com/embed/BEwrxoax3FE"
    },
    "butter-cookies": {
      title: "Butter Cookies", time: "6 min", level: "Mudah", category: "Cookies",
      bahan: [
        "100 Gr Mentega tawar",
        "55 Gr Gula halus",
        "1 kuning telur besar sekitar 20 Gr",
        "1/2 Sdt Vanilla extract",
        "125 Gr Tepung serba guna",
        "15 Gr pati jagung, maizena",
        "2 jumput garam"
      ],
      video: "https://www.youtube.com/embed/MqERRBpmUkc"
    },
    "sugar-cookies": {
      title: "Sugar Cookies", time: "14 min", level: "Mudah", category: "Cookies",
      bahan: [
        "Bahan Cookies :",
        "115 gr Filma Margarin",
        "60 gr Gula Halus",
        "1/2 sdt Vanila Pasta",
        "25 gr Telur",
        "200 gr Terigu Protein Sedang",
        "15 gr Susu Bubuk",
        "Topping Icing :",
        "250 gr Gula Halus",
        "50 gr Putih Telur",
        "1/2 sdt Vanila Pasta",
        "Pewarna secukupnya"
      ],
      video: "https://www.youtube.com/embed/oydVriLoFWE"
    },
    "shortbread-cookies": {
      title: "Shortbread Cookies", time: "4 min", level: "Mudah", category: "Cookies",
      bahan: [
        "1 cangkir (16 sdm) mentega",
        "1/2 cangkir (50g) gula halus",
        "2 cangkir (250g) tepung terigu serbaguna"
      ],
      video: "https://youtu.be/te2hbuewsEM?si=xX1GDz-bioB_ao8D"
    },
    "oatmeal-cookies": {
      title: "Oatmeal Cookies", time: "5 min", level: "Mudah", category: "Cookies",
      bahan: [
        "1 cangkir (130 g) tepung gandum atau tepung gandum utuh",
        "1 cangkir oat gulung kuno (100 g)",
        "3/4 sdt baking powder",
        "1/4 sdt garam",
        "1 sdt ekstrak vanila",
        "1/3 cangkir (90 g) minyak kelapa cair",
        "1/4 - 1/2 cangkir (50 - 90g) gula pasir",
        "2-3 sendok makan susu 30-45 ml",
        "1/4 cangkir kacang cincang, buah kering (opsional)"
      ],
      video: "https://www.youtube.com/embed/t3Ou6KcxPpE"
    },
    "peanut-cookies": {
      title: "Peanut Butter Cookies", time: "8 min", level: "Mudah", category: "Cookies",
      bahan: [
        "240 gr selai kacang",
        "100 gr gula pasir",
        "1 butir telur",
        "50gr cornflakes, remukkan"
      ],
      video: "https://www.youtube.com/embed/H27iqeP-BVE"
    },
    "strawberry-cookies": {
      title: "Strawberry Cheesecake Cookies", time: "7 min", level: "Sedang", category: "Cookies",
      bahan: [
        "Cheesecake filling:",
        "175 gr cream cheese",
        "25 gr gula halus",
        "1/2 sdt vanilla extract",
        "2 cubit garam",
        "1/2 buah lemon, parut kulitnya",
        "Cookies:",
        "110 gr butter",
        "50 gr brown sugar",
        "80 gr gula kastor",
        "1 butir telur",
        "1/2 sdt baking soda",
        "195 gr tepung serba guna",
        "1 sdt vanilla extract",
        "2 jumput garam",
        "Strawberry potong secukupnya"
      ],
      video: "https://www.youtube.com/embed/oqfiHXpPs-U"
    },
    "lemon-cookies": {
      title: "Lemon Crinkle Cookies", time: "4 min", level: "Mudah", category: "Cookies",
      bahan: [
        "115 gr mentega tawar",
        "140 gr gula kastor",
        "1 butir telur",
        "Parutan kulit 1 lemon",
        "30 ml air jeruk lemon",
        "195 gr tepung terigu",
        "1/2 sdt baking powder",
        "2 cubit garam",
        "1/2 sdt vanilla extract",
        "Pewarna kuning (opsional)",
        "Gula halus untuk baluran"
      ],
      video: "https://www.youtube.com/embed/ygjZnAqztHo"
    },
    "blueberry-cookies": {
      title: "Blueberry Cookies", time: "3 min", level: "Sedang", category: "Cookies",
      bahan: [
        "3 sdm mentega tawar",
        "1/3 cup gula",
        "1/3 cup blueberry beku",
        "1/8 sdt garam",
        "1/2 sdt baking powder",
        "1/2 cup tepung terigu",
        "1/4 cup tepung oat",
        "1/4 cup white chocolate chips"
      ],
      video: "https://www.youtube.com/embed/xBHR9tfRLuM"
    },
    "matcha-cookies": {
      title: "Matcha White Chocolate Cookies", time: "4 min", level: "Sedang", category: "Cookies",
      bahan: [
        "180 gr tepung terigu",
        "1 sdm matcha powder",
        "1 sdm susu bubuk",
        "1/2 sdt baking powder",
        "1/2 sdt baking soda",
        "1/2 sdt garam",
        "115 gr mentega",
        "150 gr gula",
        "1 butir telur",
        "1 sdt vanilla extract",
        "100 gr white chocolate",
        "White chocolate untuk topping"
      ],
      video: "https://www.youtube.com/embed/UBpnhqXKhno"
    },
    "coconut-cookies": {
      title: "Coconut Cookies", time: "4 min", level: "Mudah", category: "Cookies",
      bahan: [
        "100 gr mentega",
        "100 gr gula halus",
        "1 kuning telur",
        "30 gr kelapa parut",
        "125 gr tepung terigu",
        "1/2 sdt baking powder"
      ],
      video: "https://www.youtube.com/embed/OGgO8b1bnGA"
    },
    "red-velvet-cookies": {
      title: "Red Velvet Cookies", time: "8 min", level: "Sedang", category: "Cookies",
      bahan: [
        "150 gr butter/margarin",
        "100 gr gula halus",
        "1 telur",
        "50 gr brown sugar",
        "1 sdm coklat bubuk",
        "20 gr maizena",
        "250 gr tepung",
        "1 sdt baking powder",
        "1 sdt pasta red velvet",
        "Choco chips"
      ],
      video: "https://www.youtube.com/embed/t6_p7B_OnqA"
    },
    "oreo-cookies": {
      title: "Oreo Stuffed Cookies", time: "4 min", level: "Sedang", category: "Cookies",
      bahan: [
        "210 gr tepung",
        "1/4 sdt garam",
        "1/2 sdt baking soda",
        "112 gr mentega",
        "150 gr brown sugar",
        "1 telur",
        "1 sdt vanilla",
        "170 gr chocolate chips",
        "12 Oreo"
      ],
      video: "https://www.youtube.com/embed/OPPzFVgcA0M"
    },
    "smores-cookies": {
      title: "S’mores Cookies", time: "3 min", level: "Sedang", category: "Cookies",
      bahan: [
        "105 gr butter",
        "70 gr brown sugar",
        "70 gr gula pasir",
        "1 telur",
        "1/2 sdt baking soda",
        "200 gr tepung",
        "1 sdt vanilla",
        "2 jumput garam",
        "100 gr chocolate chips",
        "Marshmallow",
        "Chocolate chips tambahan"
      ],
      video: "https://www.youtube.com/embed/WH9P7sKn8d0"
    },
    "biscoff-cookies": {
      title: "Lotus Biscoff Cookies", time: "2 min", level: "Sedang", category: "Cookies",
      bahan: [
        "75 gr gula halus",
        "250 gr butter",
        "30 ml susu",
        "1/2 sdt vanilla",
        "195 gr tepung",
        "65 gr maizena",
        "20 biskuit Lotus"
      ],
      video: "https://www.youtube.com/embed/SGfGVKQrjOw"
    },
    "choco-ice-cream": {
      title: "Chocolate Ice Cream", time: "4 min", level: "Mudah", category: "Ice",
      bahan: [
        "400g whipping cream",
        "140g susu kental",
        "60g bubuk kokoa",
        "Bekukan 4 jam"
      ],
      video: "https://www.youtube.com/embed/xfwi2WEbLbs"
    },
    "choco-fudge-ice": {
      title: "Chocolate Fudge Ice Cream", time: "3 min", level: "Sedang", category: "Ice",
      bahan: [
        "397 gr susu kental manis",
        "480 ml heavy cream",
        "60 gr cocoa powder",
        "90 gr fudge"
      ],
      video: "https://www.youtube.com/embed/dwu7xHL0vxY"
    },
    "choco-gelato": {
      title: "Chocolate Gelato", time: "17 min", level: "Sulit", category: "Ice",
      bahan: [
        "4 kuning telur",
        "200 gr gula pasir",
        "500 gr susu full cream",
        "200 gr heavy cream",
        "3/4 sdt garam",
        "2 sdt vanilla",
        "100 gr bubuk coklat",
        "65 gr dark chocolate",
        "Cake coklat (opsional)"
      ],
      video: "https://www.youtube.com/embed/TnfqXUnmKLE"
    },
    "brownie-ice": {
      title: "Brownie Ice Cream", time: "4 min", level: "Sedang", category: "Ice",
      bahan: [
        "50 gr DCC",
        "70 gr minyak",
        "70 gr tepung",
        "1/2 sdt baking powder",
        "2 telur",
        "70 gr gula",
        "1 sdt SP",
        "100 ml susu",
        "250 gr SKM",
        "2 kuning telur",
        "100 gr whip cream bubuk",
        "150 ml susu dingin",
        "125 ml susu",
        "50 gr whip cream",
        "125 gr DCC",
        "Kacang (opsional)"
      ],
      video: "https://www.youtube.com/embed/3wvcDoPg-8U"
    },
    "nutella-ice": {
      title: "Nutella Ice Cream", time: "7 min", level: "Sedang", category: "Ice",
      bahan: [
        "1 kuning telur",
        "150 gr gula",
        "125 ml susu",
        "600 ml krim",
        "200 gr Nutella",
        "30 ml minyak",
        "Vanilla"
      ],
      video: "https://www.youtube.com/embed/pj-Z61OK0bc"
    },
    "strawberry-ice": {
      title: "Strawberry Ice Cream", time: "4 min", level: "Mudah", category: "Ice",
      bahan: [
        "400 cc susu",
        "200 gr whipped cream",
        "4 sdm selai strawberry"
      ],
      video: "https://www.youtube.com/embed/VOEhsz51u2M"
    },
    "mango-ice": {
      title: "Mango Ice Cream", time: "5 min", level: "Mudah", category: "Ice",
      bahan: [
        "2 mangga",
        "Susu kental manis",
        "SP",
        "100 ml air"
      ],
      video: "https://www.youtube.com/embed/yweyD9vJXbM"
    },
    "blueberry-ice": {
      title: "Blueberry Ice Cream", time: "3 min", level: "Mudah", category: "Ice",
      bahan: [
        "400 ml whipped cream",
        "350 ml SKM",
        "1 sdt vanilla",
        "100 gr blueberry",
        "2 sdm madu"
      ],
      video: "https://www.youtube.com/embed/iUtMC3nn2bg"
    },
    "banana-ice": {
      title: "Banana Ice Cream", time: "11 min", level: "Mudah", category: "Ice",
      bahan: [
        "3 pisang",
        "100 ml air",
        "20 gr gula",
        "10 ml lemon",
        "20 gr maizena",
        "300 ml susu",
        "100 ml krim",
        "Saus coklat (opsional)"
      ],
      video: "https://www.youtube.com/embed/2PUmHhDOvM4"
    },
    "lemon-ice": {
      title: "Lemon Ice Cream", time: "2 min", level: "Mudah", category: "Ice",
      bahan: [
        "480 ml heavy cream",
        "400 gr SKM",
        "80-120 ml lemon",
        "Kulit lemon"
      ],
      video: "https://www.youtube.com/embed/d8UQYQnaTLg"
    },
    "oreo-ice": {
      title: "Oreo Ice Cream", time: "7 min", level: "Mudah", category: "Ice",
      bahan: [
        "500 ml whipping cream",
        "150 ml SKM",
        "1 bungkus Oreo",
        "1/2 sdt garam",
        "50 gr coklat"
      ],
      video: "https://www.youtube.com/embed/fxxEIz0Jasw"
    },
    "choco-chip-ice": {
      title: "Mint Chocolate Chip Ice Cream", time: "4 min", level: "Mudah", category: "Ice",
      bahan: [
        "480 ml cream",
        "400 gr SKM",
        "1.5 sdt mint extract",
        "Pewarna hijau",
        "Chocolate chips"
      ],
      video: "https://www.youtube.com/embed/ComUOwW32Q0"
    },
    "biscoff-ice": {
      title: "Biscoff Ice Cream", time: "2 min", level: "Sedang", category: "Ice",
      bahan: [
        "480 ml cream",
        "225 gr SKM",
        "250 gr Biscoff spread",
        "Biskuit Lotus"
      ],
      video: "https://www.youtube.com/embed/ikdssMtBHqI"
    },
    "smores-ice": {
      title: "S'mores Ice Cream", time: "4 min", level: "Sedang", category: "Ice",
      bahan: [
        "Susu",
        "Marshmallow",
        "Gula",
        "Krim",
        "Vanilla",
        "Coklat",
        "Biskuit graham"
      ],
      video: "https://www.youtube.com/embed/y85b0yVu7uQ"
    },
    "matcha-ice": {
      title: "Matcha Ice Cream", time: "9 min", level: "Sedang", category: "Ice",
      bahan: [
        "530 gr susu",
        "169 gr cream",
        "140 gr gula",
        "15 gr madu",
        "100 gr kuning telur",
        "30 gr matcha"
      ],
      video: "https://www.youtube.com/embed/2MLjYuueYnU"
    },
    "avocado-ice": {
      title: "Avocado Ice Cream", time: "6 min", level: "Mudah", category: "Ice",
      bahan: [
        "3 alpukat",
        "1 kaleng SKM",
        "750 ml air",
        "9 sdm gula",
        "3 sdm maizena"
      ],
      video: "https://www.youtube.com/embed/sbg1vM7tw6M"
    },
    "bubblegum-ice": {
      title: "Bubblegum Ice Cream", time: "9 min", level: "Mudah", category: "Ice",
      bahan: [
        "Susu",
        "Gula",
        "SKM",
        "Perisa bubblegum",
        "Maizena",
        "Pewarna",
        "SP"
      ],
      video: "https://www.youtube.com/embed/rcJj-TC0NJg"
    },
    "rolled-ice": {
      title: "Rolled Ice Cream", time: "6 min", level: "Sulit", category: "Ice",
      bahan: [
        "60 ml cream",
        "30 ml susu",
        "15 gr gula",
        "2 Oreo"
      ],
      video: "https://www.youtube.com/embed/zVnZ7RPQnYk"
    },
    "chocolate-pudding": {
      title: "Chocolate Pudding Vla Vanilla", time: "7 min", level: "Mudah", category: "Pudding",
      bahan: [
        "Bahan Puding Coklat :",
        "1 Liter Susu Cair Full Cream",
        "600 Ml Air",
        "45 Gram Coklat Bubuk",
        "2 Bungkus Agar-agar Tanpa Rasa",
        "240 Gram Gula Pasir",
        "1/2 Sdt Garam",
        "Bahan Vla Vanilla :",
        "600 Ml Susu Cair Full Cream",
        "5-6 Sdm Gula Pasir",
        "1 Sdt Vanilla Ekstrak",
        "1 Butir Kuning Telur",
        "3 Sdm Maizena",
        "1/4 Sdt Garam"
      ],
      video: "https://www.youtube.com/embed/uI5NI_H3aIk"
    },
    "lava-pudding": {
      title: "Chocolate Lava Pudding", time: "6 min", level: "Sedang", category: "Pudding",
      bahan: [
        "Puding coklat lava :",
        "1 bungkus agar-agar Tanpa rasa",
        "200 gram dark chocolate, lelehkan",
        "50 gram Gula pasir",
        "1 butir kuningTelur, Kocok",
        "500 ml susu coklat",
        "Bahan Fla :",
        "500 ml susu",
        "1 sdt rhum essence",
        "1 sdt Tepung maizena",
        "1 butir Telur, Kocok",
        "garam"
      ],
      video: "https://www.youtube.com/embed/CEfmPOxB36g"
    },
    "mousse-pudding": {
      title: "Chocolate Mousse Pudding", time: "5 min", level: "Sedang", category: "Pudding",
      bahan: [
        "100 gram whipe krim bubuk",
        "200 ml air es",
        "1 sdt agar-agar bubuk",
        "15 gram coklat bubuk",
        "50 gram gula pasir",
        "450 ml susu cair tawar",
        "100 gram dark cooking chocolate",
        "2 kuning telur"
      ],
      video: "https://www.youtube.com/embed/-DV7QXtzxVA"
    },
    "brownie-pudding": {
      title: "Brownie Pudding", time: "8 min", level: "Sedang", category: "Pudding",
      bahan: [
        "3 butir telur",
        "300 gr gula",
        "1/2 sdt vanilla",
        "55 gr cocoa powder",
        "50 gr tepung pro sedang",
        "1/2 sdt coffee instan",
        "1/4 sdt garam",
        "165 gr butter, melt"
      ],
      video: "https://www.youtube.com/embed/fNITC1T1nNc"
    },
    "strawberry-pudding": {
      title: "Strawberry Pudding", time: "9 min", level: "Mudah", category: "Pudding",
      bahan: [
        "1 sachet agar-agar bening 7 gram",
        "1 sachet nutrijell strawberry 15 gram",
        "1 kaleng kental manis",
        "5 sdm gula pasir",
        "2 liter Air",
        "Selai strawberry secukupnya"
      ],
      video: "https://www.youtube.com/embed/IckCVcEm5ls"
    },
    "mango-pudding": {
      title: "Mango Pudding", time: "5 min", level: "Mudah", category: "Pudding",
      bahan: [
        "2 buah mangga matang",
        "300 ml susu + 60 ml susu",
        "100 gr gula",
        "2 sejumput garam",
        "60 gr tepung maizena",
        "Air perasan 1/2 buah jeruk nipis"
      ],
      video: "https://www.youtube.com/embed/1mamxKOS16g"
    },
    "banana-pudding": {
      title: "Banana Pudding", time: "8 min", level: "Mudah", category: "Pudding",
      bahan: [
        "250 ml / gr Susu cair",
        "2 butir kuning telur",
        "60 gr gula pasir",
        "25 gr pati jagung / maizena",
        "1/2 sdt vanilla extract",
        "180 ml/ gr whipping cream",
        "2-3 pisang matang",
        "Biskuit sesuai selera"
      ],
      video: "https://www.youtube.com/embed/wQVXBz8gCA4"
    },
    "blueberry-pudding": {
      title: "Blueberry Milk Pudding", time: "4 min", level: "Mudah", category: "Pudding",
      bahan: [
        "Bahan puding blueberry :",
        "1 sachet nutrijell blueberry",
        "100gr gula pasir",
        "700ml susu full cream",
        "Bahan puding susu :",
        "1 sachet agar-agar plain",
        "80gr gula pasir",
        "2sdm tepung maizena",
        "700ml susu full cream"
      ],
      video: "https://www.youtube.com/embed/_iRqhdI5bn4"
    },
    "lemon-pudding": {
      title: "Nutella Oreo Pudding", time: "5 min", level: "Mudah", category: "Pudding",
      bahan: [
        "Bahan Puding Cokelat :",
        "1 bks Agar agar plain",
        "80 gr Gula pasir",
        "Sejumput garam",
        "800 ml susu UHT",
        "1 btr Kuning telur",
        "50 gr DCC",
        "1 sdm Cokelat bubuk",
        "Selai Nutella",
        "Bahan Puding Oreo :",
        "1 bks Agar agar plain",
        "80 gr Gula pasir",
        "800 ml Susu UHT plain",
        "1 bks Oreo",
        "Bahan Vla :",
        "300 ml Susu UHT plain",
        "1 sdm Tepung maizena",
        "30 gr Gula pasir",
        "1 btr Kuning telur",
        "1/2 sdt Vanilla essens"
      ],
      video: "https://www.youtube.com/embed/Gjb6nj8bncM"
    },
    "caramel-pudding": {
      title: "Caramel Pudding (Flan)", time: "12 min", level: "Sedang", category: "Pudding",
      bahan: [
        "Caramel :",
        "135 gr gula pasir",
        "45 gr air",
        "Custard :",
        "4 kuning telur",
        "2 telur utuh kecil",
        "350 ml susu cair",
        "70 gr gula pasir",
        "1/2 sdt vanilla",
        "2 cubit besar garam"
      ],
      video: "https://www.youtube.com/embed/2ieaD72QDeE"
    },
    "custard-pudding": {
      title: "Coffee Caramel Pudding", time: "4 min", level: "Sedang", category: "Pudding",
      bahan: [
        "Bahan karamel :",
        "125gr gula pasir",
        "Bahan Pudding :",
        "500ml susu uht",
        "1bungkus agar agar plain",
        "30gr gula pasir",
        "1butir kuning telur"
      ],
      video: "https://www.youtube.com/embed/td7zgYCjP4M"
    },
    "milk-pudding": {
      title: "Gyukaku Pudding", time: "11 min", level: "Mudah", category: "Pudding",
      bahan: [
        "125 ml susu",
        "125 ml cream",
        "2 sdm gula",
        "1 sdt vanilla essence",
        "1 sdt gelatin powder",
        "2 sdm air putih",
        "Saos gula merah :",
        "5 sdm brown sugar",
        "5 sdm air"
      ],
      video: "https://www.youtube.com/embed/ETejIyQ8nVQ"
    },
    "rice-pudding": {
      title: "Rice Pudding", time: "7 min", level: "Sedang", category: "Pudding",
      bahan: [
        "Beras (long grain rice)",
        "Air",
        "Garam",
        "Gula",
        "Susu",
        "1 kuning telur",
        "Vanilla extract",
        "Kayu manis (cinnamon)",
        "Mentega",
        "Buah kering (opsional)"
      ],
      video: "https://www.youtube.com/embed/unR-MpB1l2k"
    },
    "chia-pudding": {
      title: "Chia Seed Pudding", time: "10 min", level: "Mudah", category: "Pudding",
      bahan: [
        "3 sdm chia seed",
        "240 ml susu",
        "1–2 sdm pemanis"
      ],
      video: "https://www.youtube.com/embed/Vr3kDbGJZiw"
    },
    "avocado-pudding": {
      title: "Avocado Chocolate Pudding", time: "4 min", level: "Mudah", category: "Pudding",
      bahan: [
        "Bahan puding coklat :",
        "puding coklat nutrijel belgian chocolate 3 sachet",
        "air 1000 ml",
        "Bahan puding alpukat :",
        "alpukat matang 400 gr",
        "kental manis 80 gr",
        "susu fullcream 100 ml",
        "agar-agar plain 1,5 sachet",
        "gula 130 gr",
        "susu fullcream 700 ml"
      ],
      video: "https://www.youtube.com/embed/pGUVDNOPrvo"
    },
    "matcha-pudding": {
      title: "Matcha Pudding", time: "4 min", level: "Sedang", category: "Pudding",
      bahan: [
        "7 gr gelatin powder",
        "50 gr air",
        "6 gr matcha powder",
        "30 gr air",
        "200 gr susu",
        "20 gr agave syrup",
        "70 gr whipping cream",
        "Pasta kacang merah manis (azuki)",
        "Dango (opsional)"
      ],
      video: "https://www.youtube.com/embed/F9FFTtZimcY"
    },
    "oreo-pudding": {
      title: "Cheese Oreo Pudding", time: "9 min", level: "Mudah", category: "Pudding",
      bahan: [
        "Puding cheese oreo :",
        "775 ml susu cair",
        "150 gr cream cheese",
        "90 gr gula pasir",
        "1 bungkus agar agar plain",
        "2 cubit garam",
        "1/2 sdt vanilla",
        "10-12 keping oreo utuh",
        "Puding coklat :",
        "450 ml susu cair",
        "45 gr gula pasir",
        "1/2 bungkus agar-agar",
        "1 sdm coklat bubuk",
        "40 gr dark chocolate",
        "1/2 sdt vanilla",
        "1 cubit garam"
      ],
      video: "https://www.youtube.com/embed/GqCd3VdHaYQ"
    },
    "bread-pudding": {
      title: "Bread Pudding", time: "9 min", level: "Sedang", category: "Pudding",
      bahan: [
        "5-6 lembar roti tawar",
        "Kismis untuk toping",
        "4 butir telur",
        "350 susu cair",
        "100 g gula pasir",
        "100 g margarine",
        "1/4 sdt pasta vanila",
        "Bubuk cinamon ( optional )"
      ],
      video: "https://www.youtube.com/embed/oTBf0ow2EiY"
    }
  };

  // Prioritas lookup: cari dulu di data statis (pakai resolvedId), jika tidak ada cari di Firestore
  // 🔥 LOOKUP: cari item dari data statis (pakai resolvedId) atau dari Firestore (data baru admin)
  const item =
    data[resolvedId] ||
    firestoreItem;

  // useMemo: menghitung persentase progress bahan yang sudah dicentang
  // Hanya dihitung ulang jika 'checked' atau 'item' berubah (optimasi performa)
  // 🔥 Progress bahan
  const progress = useMemo(() => {
    if (!item) return 0;
    // Hitung total bahan yang bukan header (baris yang tidak diakhiri ":")
    const total = item.bahan.filter((b) => !b.endsWith(":")).length || 1;
    // Hitung berapa bahan yang sudah dicentang
    const done = Object.values(checked).filter(Boolean).length;
    // Kembalikan persentase, maksimal 100%
    return Math.min(100, Math.round((done / total) * 100));
  }, [checked, item]);

  // Event handler: toggle centang/tidak centang pada bahan berdasarkan index
  const toggleCheck = (i) => {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  // Fungsi helper: mengembalikan nama CSS class berdasarkan tingkat kesulitan resep
  // "mudah" → "level-easy", "sedang" → "level-medium", "sulit" → "level-hard"
  const levelClass = (lvl) => {
    const l = (lvl || "").toLowerCase();
    if (l.includes("mudah")) return "level-easy";
    if (l.includes("sedang")) return "level-medium";
    if (l.includes("sulit")) return "level-hard";
    return "";
  };

  // 🔥 DEBUG (boleh hapus nanti)
  console.log("ID:", id);
  console.log("RESOLVED ID:", resolvedId);
  console.log("DATA:", data[resolvedId]);
  console.log("FIRESTORE ITEM:", firestoreItem);
  console.log("ITEM:", item);

  // Conditional rendering: jika item tidak ditemukan (null/undefined), tampilkan halaman kosong
  if (!item) {
    return (
      <div className="detail-empty">
        <div className="empty-card">
          <div className="empty-emoji">🍰</div>
          <h2>Resep tidak ditemukan</h2>
          <p>Resep yang kamu cari mungkin sudah dipindahkan atau belum tersedia.</p>
          <Link to="/" className="back-btn">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // Menghitung total bahan (tidak termasuk baris header yang diakhiri ":")
  const totalBahan = item.bahan.filter((b) => !b.endsWith(":")).length;
  // Menghitung berapa bahan yang sudah dicentang oleh pengguna
  const doneBahan = Object.values(checked).filter(Boolean).length;

  return (
    <div className="detail-page">

      {/* ══ HERO — center semua ══ */}
      <section className="d-hero">
        <div className="d-hero-inner">

          {/* Tombol kembali — kiri sendiri */}
          <div className="d-hero-topbar">
            <Link to="/" className="d-back-btn">
              <span className="d-back-arrow">&#8592;</span>
              Kembali
            </Link>
          </div>

          {/* Semua konten hero di-center */}
          <div className="d-hero-center">
            <div className="d-category-badge">
              <span className="d-badge-dot"></span>
              {item.category}
            </div>

            <h1 className="d-title">{item.title}</h1>

            <p className="d-desc">
              Sajian {item.category.toLowerCase()} istimewa yang bisa kamu buat sendiri di rumah.
            </p>

            {/* Stats — floating pill chips */}
            <div className="d-stats">
              <div className="d-stat">
                <span className="d-stat-icon">⏱</span>
                <div className="d-stat-text">
                  <span className="d-stat-label">Waktu</span>
                  <span className="d-stat-val">{item.time}</span>
                </div>
              </div>
              <div className="d-stat">
                <span className="d-stat-icon">📊</span>
                <div className="d-stat-text">
                  <span className="d-stat-label">Tingkat</span>
                  <span className={`d-stat-val ${levelClass(item.level)}`}>{item.level}</span>
                </div>
              </div>
              <div className="d-stat">
                <span className="d-stat-icon">🧁</span>
                <div className="d-stat-text">
                  <span className="d-stat-label">Kategori</span>
                  <span className="d-stat-val">{item.category}</span>
                </div>
              </div>
              <div className="d-stat">
                <span className="d-stat-icon">📝</span>
                <div className="d-stat-text">
                  <span className="d-stat-label">Bahan</span>
                  <span className="d-stat-val">{totalBahan} item</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══ MAIN — layout adaptif berdasarkan panjang resep ══ */}
      {(() => {
        const isLong = totalBahan > 10;

        return (
          <>
            <div className={`d-layout${isLong ? " d-layout--long" : " d-layout--short"}`}>

              {/* ── KOLOM KIRI — video (+ tips kalau resep panjang) ── */}
              <aside className={`d-col-left${isLong ? "" : " d-col-left--short"}`}>

                {/* Video */}
                <div className="d-card d-video-card">
                  <div className="d-section-label">
                    <span className="d-label-dot"></span>
                    Video Tutorial
                  </div>
                  {item.video ? (
                    <div className="d-video-wrap">
                      <iframe
                        src={item.video
                          .replace("watch?v=", "embed/")
                          .replace("youtu.be/", "www.youtube.com/embed/")
                          .split("?si=")[0]}
                        title={item.title}
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      ></iframe>
                    </div>
                  ) : (
                    <div className="d-video-empty">
                      <span>🎥</span>
                      <p>Video tutorial belum tersedia</p>
                    </div>
                  )}
                </div>

                {/* Tips card — HANYA di kolom kiri kalau resep PANJANG */}
                {isLong && (
                  <div className="d-card d-tips-card">
                    <div className="d-section-label">
                      <span className="d-label-dot d-label-dot--pink"></span>
                      Tips & Trik
                    </div>
                    <ul className="d-tips-list">
                      <li className="d-tip-item">
                        <span className="d-tip-icon">🌡️</span>
                        <div>
                          <strong>Suhu Bahan</strong>
                          <p>Pastikan semua bahan dalam suhu ruang sebelum mulai memasak untuk hasil terbaik.</p>
                        </div>
                      </li>
                      <li className="d-tip-item">
                        <span className="d-tip-icon">⚖️</span>
                        <div>
                          <strong>Timbang Tepat</strong>
                          <p>Gunakan timbangan dapur untuk hasil yang konsisten, terutama untuk tepung dan gula.</p>
                        </div>
                      </li>
                      <li className="d-tip-item">
                        <span className="d-tip-icon">🍳</span>
                        <div>
                          <strong>Siapkan Dulu</strong>
                          <p>Centang semua bahan sebelum mulai agar proses memasak lebih lancar dan menyenangkan.</p>
                        </div>
                      </li>
                      <li className="d-tip-item">
                        <span className="d-tip-icon">✨</span>
                        <div>
                          <strong>Sajikan Hangat</strong>
                          <p>Sebagian besar dessert paling nikmat disajikan segera setelah matang atau dalam kondisi segar.</p>
                        </div>
                      </li>
                    </ul>
                    <div className="d-tips-quote">
                      <span className="d-tips-quote-mark">"</span>
                      <p>Memasak adalah seni, dan setiap hidangan adalah karya yang penuh cinta.</p>
                    </div>
                  </div>
                )}

              </aside>

              {/* ── KOLOM KANAN — bahan ── */}
              <main className="d-col-right">
                <div className="d-card d-bahan-card">
                  <div className="d-bahan-top">
                    <div>
                      <div className="d-section-label">
                        <span className="d-label-dot"></span>
                        Bahan-bahan
                      </div>
                      <p className="d-bahan-hint">Ketuk bahan untuk menandai sudah disiapkan</p>
                    </div>
                    <div className="d-progress-wrap">
                      <span className="d-progress-count">
                        {doneBahan}<em>/{totalBahan}</em>
                      </span>
                      <div className="d-progress-bar">
                        <div className="d-progress-fill" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <ul className={`d-bahan-list${isLong ? " d-bahan-list--2col" : ""}`}>
                    {item.bahan.map((b, i) => {
                      const isHeader = b.endsWith(":");
                      if (isHeader) {
                        return <li key={i} className="d-bahan-group">{b}</li>;
                      }
                      const isChecked = !!checked[i];
                      return (
                        <li
                          key={i}
                          className={`d-bahan-item${isChecked ? " d-checked" : ""}`}
                          onClick={() => toggleCheck(i)}
                        >
                          <span className="d-bahan-icon">{isChecked ? "✓" : "✦"}</span>
                          <span className="d-bahan-text">{b}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </main>

            </div>

            {/* Tips & Trik — HANYA untuk resep PENDEK, full width di tengah */}
            {!isLong && (
              <div className="d-tips-center-wrap">
                <div className="d-card d-tips-center-card">
                  <div className="d-section-label">
                    <span className="d-label-dot d-label-dot--pink"></span>
                    Tips & Trik
                  </div>
                  <div className="d-tips-center-grid">
                    <div className="d-tip-item">
                      <span className="d-tip-icon">🌡️</span>
                      <div>
                        <strong>Suhu Bahan</strong>
                        <p>Pastikan semua bahan dalam suhu ruang sebelum mulai memasak untuk hasil terbaik.</p>
                      </div>
                    </div>
                    <div className="d-tip-item">
                      <span className="d-tip-icon">⚖️</span>
                      <div>
                        <strong>Timbang Tepat</strong>
                        <p>Gunakan timbangan dapur untuk hasil yang konsisten, terutama untuk tepung dan gula.</p>
                      </div>
                    </div>
                    <div className="d-tip-item">
                      <span className="d-tip-icon">🍳</span>
                      <div>
                        <strong>Siapkan Dulu</strong>
                        <p>Centang semua bahan sebelum mulai agar proses memasak lebih lancar dan menyenangkan.</p>
                      </div>
                    </div>
                    <div className="d-tips-quote d-tips-quote--inline">
                      <span className="d-tips-quote-mark">"</span>
                      <p>Memasak adalah seni, dan setiap hidangan adalah karya yang penuh cinta.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        );
      })()}

      {/* ══ CTA — full-bleed dark section ══ */}
      {/* Wave divider — transisi dari halaman ke CTA gelap */}
      <div className="d-cta-wave">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,24 C360,48 1080,0 1440,24 L1440,48 L0,48 Z" fill="#0f0520"/>
        </svg>
      </div>

      <section className="d-cta">
        {/* Sparkle */}
        <span className="d-cta-spark d-cta-spark-1">✦</span>
        <span className="d-cta-spark d-cta-spark-2">✧</span>
        <span className="d-cta-spark d-cta-spark-3">✦</span>
        <span className="d-cta-spark d-cta-spark-4">✧</span>

        {/* Hiasan kue mengambang */}
        <span className="d-cta-deco d-cta-deco-1">🎂</span>
        <span className="d-cta-deco d-cta-deco-2">🍪</span>
        <span className="d-cta-deco d-cta-deco-3">🍩</span>
        <span className="d-cta-deco d-cta-deco-4">🧁</span>
        <span className="d-cta-deco d-cta-deco-5">🍦</span>
        <span className="d-cta-deco d-cta-deco-6">🍓</span>
        <span className="d-cta-deco d-cta-deco-7">🍫</span>
        <span className="d-cta-deco d-cta-deco-8">🍬</span>

        <div className="d-cta-inner">
          <div className="d-cta-icon">🎂</div>
          <p className="d-cta-text">Selamat mencoba</p>
          <h2 className="d-cta-title">{item.title}</h2>
          <p className="d-cta-sub">Semoga berhasil dan hasilnya lezat!</p>
          <Link to="/" className="d-cta-btn">
            ← Lihat Resep Lainnya
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Detail;