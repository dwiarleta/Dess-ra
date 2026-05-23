// ============================================================
// dessertsData.js
// File ini berisi data statis semua dessert yang ditampilkan
// di halaman Home sebagai fallback jika Firestore kosong.
//
// Setiap item memiliki:
//   id       → slug unik, dipakai sebagai parameter URL (/detail/:id)
//   name     → nama dessert yang ditampilkan di card
//   img      → path gambar dari folder /public
//   category → kategori: "Cake" | "Drink" | "Cookies" | "Ice" | "Pudding"
//   time     → estimasi waktu membuat (disesuaikan dengan Detail.jsx)
//   level    → tingkat kesulitan: "Mudah" | "Sedang" | "Sulit"
// ============================================================

const dessertsData = [
    // ── CAKE ──────────────────────────────────────────────────
    { id: "lava-cake",          name: "Choco Lava Cake",             img: "/dark-lava-cake.jpg",        category: "Cake",    time: "7 min",  level: "Sedang" },
    { id: "red-velvet",         name: "Red Velvet",                  img: "/redvelvet.jpg",             category: "Cake",    time: "16 min", level: "Mudah"  },
    { id: "blackforest",        name: "Blackforest",                 img: "/blackforest.jpg",           category: "Cake",    time: "6 min",  level: "Sedang" },
    { id: "cheesecake",         name: "Cheese Cake",                 img: "/cheesecake.jpg",            category: "Cake",    time: "6 min",  level: "Sulit"  },
    { id: "banana-cake",        name: "Banana Cake",                 img: "/bananacake.jpg",            category: "Cake",    time: "6 min",  level: "Mudah"  },
    { id: "chiffon-cake",       name: "Chiffon Cake",                img: "/ciffoncake.jpg",            category: "Cake",    time: "8 min",  level: "Sedang" },
    { id: "carrot-cake",        name: "Carrot Cake",                 img: "/carrotcake.jpg",            category: "Cake",    time: "15 min", level: "Mudah"  },
    { id: "sponge-cake",        name: "Sponge Cake",                 img: "/spongecake.jpg",            category: "Cake",    time: "5 min",  level: "Mudah"  },
    { id: "strawberry-cake",    name: "Strawberry Cake",             img: "/strawberrycake.jpg",        category: "Cake",    time: "18 min", level: "Mudah"  },
    { id: "opera-cake",         name: "Opera Cake",                  img: "/operacake.jpg",             category: "Cake",    time: "15 min", level: "Sulit"  },
    { id: "crepes-cake",        name: "Mille Crepes Cake",           img: "/crepescake.jpg",            category: "Cake",    time: "8 min",  level: "Mudah"  },
    { id: "matcha-cake",        name: "Matcha Coconut Cake",         img: "/coconutmatcha.jpg",         category: "Cake",    time: "7 min",  level: "Mudah"  },
    { id: "fudge-cake",         name: "Chocolate Fudge Cake",        img: "/fudgecake.jpg",             category: "Cake",    time: "3 min",  level: "Mudah"  },
    { id: "pineapple-cake",     name: "Pineapple Cake",              img: "/pineapple.jpg",             category: "Cake",    time: "16 min", level: "Mudah"  },
    { id: "marmer-cake",        name: "Marmer Cake",                 img: "/marmercake.jpg",            category: "Cake",    time: "13 min", level: "Mudah"  },
    { id: "lemon-cake",         name: "Lemon Cake",                  img: "/lemoncake.jpg",             category: "Cake",    time: "17 min", level: "Mudah"  },
    { id: "rainbow-cake",       name: "Rainbow Cake",                img: "/rainbow.jpg",               category: "Cake",    time: "11 min", level: "Mudah"  },
    { id: "truffle-cake",       name: "Chocolate Truffle Cake",      img: "/trufflecake.jpg",           category: "Cake",    time: "4 min",  level: "Mudah"  },
    { id: "mousse-cake",        name: "Chocolate Mousse Cake",       img: "/chocomousse.jpg",           category: "Cake",    time: "8 min",  level: "Mudah"  },
    { id: "pound-cake",         name: "Orange Pound Cake",           img: "/poundcake.jpg",             category: "Cake",    time: "9 min",  level: "Sedang" },

    // ── DRINK ─────────────────────────────────────────────────
    { id: "vanilla-milkshake",      name: "Vanilla Milkshake",           img: "/vanila.jpg",            category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "chocolate-milkshake",    name: "Chocolate Milkshake",         img: "/cokelat.jpg",           category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "strawberry-milkshake",   name: "Strawberry Milkshake",        img: "/stroberi.jpg",          category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "oreo-milkshake",         name: "Oreo Milkshake",              img: "/oreo.jpg",              category: "Drink",   time: "5 min",  level: "Mudah"  },
    { id: "banana-milkshake",       name: "Banana Milkshake",            img: "/banana.jpg",            category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "affogato",               name: "Affogato",                    img: "/affogato.jpg",          category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "mocha-milkshake",        name: "Mocha Milkshake",             img: "/moca.jpg",              category: "Drink",   time: "3 min",  level: "Sedang" },
    { id: "iced-mocha-latte",       name: "Iced Mocha Latte",            img: "/icemoca.jpg",           category: "Drink",   time: "4 min",  level: "Sedang" },
    { id: "caramel-frappe",         name: "Caramel Frappe",              img: "/caramel.jpg",           category: "Drink",   time: "5 min",  level: "Sedang" },
    { id: "ice-cream-coffee",       name: "Ice Cream Coffee",            img: "/eskopi.jpg",            category: "Ice",     time: "4 min",  level: "Sedang" },
    { id: "hot-chocolate-creamy",   name: "Hot Chocolate Creamy",        img: "/hotcokelat.jpg",        category: "Drink",   time: "5 min",  level: "Sedang" },
    { id: "chocolate-smoothie",     name: "Coklat Crunch Smoothies",     img: "/smotehies.jpg",         category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "nutella-milk",           name: "Nutella Oat Milk Latte",      img: "/nutelalate.jpg",        category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "choco-banana-smoothie",  name: "Chocolate Banana Smoothie",   img: "/smoties-banana.jpg",    category: "Drink",   time: "7 min",  level: "Sedang" },
    { id: "mango-smoothie",         name: "Mango Smoothie Dessert",      img: "/mangga.jpg",            category: "Drink",   time: "5 min",  level: "Sedang" },
    { id: "avocado-choco",          name: "Avocado Smoothie",            img: "/avocado.jpg",           category: "Drink",   time: "1 min",  level: "Sedang" },
    { id: "blueberry-smoothie",     name: "Blueberry Smoothie",          img: "/bluberi.jpg",           category: "Drink",   time: "2 min",  level: "Mudah"  },
    { id: "peach-cream",            name: "Peach Agua Fresca Cream",     img: "/peach.jpg",             category: "Drink",   time: "2 min",  level: "Sedang" },

    // ── COOKIES ───────────────────────────────────────────────
    { id: "choco-chip-cookies",     name: "Chocolate Chip Cookies",          img: "/chipcookies.jpg",           category: "Cookies", time: "5 min",  level: "Mudah"  },
    { id: "double-choco-cookies",   name: "Double Chocolate Cookies",        img: "/dobelcoklat.jpg",           category: "Cookies", time: "3 min",  level: "Sedang" },
    { id: "choco-crinkle-cookies",  name: "Chocolate Crinkle Cookies",       img: "/crinkle.jpg",               category: "Cookies", time: "3 min",  level: "Sedang" },
    { id: "brownie-cookies",        name: "Brownie Cookies (Fudgy)",         img: "/brownie.jpg",               category: "Cookies", time: "3 min",  level: "Sedang" },
    { id: "nutella-cookies",        name: "Nutella Stuffed Cookies",         img: "/nutela.jpg",                category: "Cookies", time: "1 min",  level: "Sulit"  },
    { id: "butter-cookies",         name: "Butter Cookies",                  img: "/butter.jpg",                category: "Cookies", time: "6 min",  level: "Mudah"  },
    { id: "sugar-cookies",          name: "Sugar Cookies",                   img: "/sugarcokies.jpg",           category: "Cookies", time: "14 min", level: "Mudah"  },
    { id: "shortbread-cookies",     name: "Shortbread Cookies",              img: "/shortbread.jpg",            category: "Cookies", time: "4 min",  level: "Mudah"  },
    { id: "oatmeal-cookies",        name: "Oatmeal Cookies",                 img: "/oatmeal.jpg",               category: "Cookies", time: "5 min",  level: "Mudah"  },
    { id: "peanut-cookies",         name: "Peanut Butter Cookies",           img: "/peanut.jpg",                category: "Cookies", time: "8 min",  level: "Mudah"  },
    { id: "strawberry-cookies",     name: "Strawberry Cheesecake Cookies",   img: "/strawberrycheesecake.jpg",  category: "Cookies", time: "7 min",  level: "Sedang" },
    { id: "lemon-cookies",          name: "Lemon Crinkle Cookies",           img: "/lemon.jpg",                 category: "Cookies", time: "4 min",  level: "Mudah"  },
    { id: "blueberry-cookies",      name: "Blueberry Cookies",               img: "/bluberi-cookies.jpg",       category: "Cookies", time: "3 min",  level: "Sedang" },
    { id: "matcha-cookies",         name: "Matcha White Chocolate Cookies",  img: "/matchacookies.jpg",         category: "Cookies", time: "4 min",  level: "Sedang" },
    { id: "coconut-cookies",        name: "Coconut Cookies",                 img: "/coconutcokkies.jpg",        category: "Cookies", time: "4 min",  level: "Mudah"  },
    { id: "red-velvet-cookies",     name: "Red Velvet Cookies",              img: "/velvetcokies.jpg",          category: "Cookies", time: "8 min",  level: "Sedang" },
    { id: "oreo-cookies",           name: "Oreo Stuffed Cookies",            img: "/oreocokies.jpg",            category: "Cookies", time: "4 min",  level: "Sedang" },
    { id: "smores-cookies",         name: "S'mores Cookies",                 img: "/smores.jpg",                category: "Cookies", time: "3 min",  level: "Sedang" },
    { id: "biscoff-cookies",        name: "Lotus Biscoff Cookies",           img: "/lotus.jpg",                 category: "Cookies", time: "2 min",  level: "Sedang" },

    // ── ICE ───────────────────────────────────────────────────
    { id: "choco-ice-cream",  name: "Chocolate Ice Cream",           img: "/escoklat.jpg",        category: "Ice", time: "4 min",  level: "Mudah"  },
    { id: "choco-fudge-ice",  name: "Chocolate Fudge Ice Cream",     img: "/fudgecoklat.jpg",     category: "Ice", time: "3 min",  level: "Sedang" },
    { id: "choco-gelato",     name: "Chocolate Gelato",              img: "/gelato.jpg",          category: "Ice", time: "17 min", level: "Sulit"  },
    { id: "brownie-ice",      name: "Brownie Ice Cream",             img: "/bronises.jpg",        category: "Ice", time: "4 min",  level: "Sedang" },
    { id: "nutella-ice",      name: "Nutella Ice Cream",             img: "/nutelaes.jpg",        category: "Ice", time: "7 min",  level: "Sedang" },
    { id: "strawberry-ice",   name: "Strawberry Ice Cream",          img: "/stroberies.jpg",      category: "Ice", time: "4 min",  level: "Mudah"  },
    { id: "mango-ice",        name: "Mango Ice Cream",               img: "/manggaes.jpg",        category: "Ice", time: "5 min",  level: "Mudah"  },
    { id: "blueberry-ice",    name: "Blueberry Ice Cream",           img: "/bluberies.jpg",       category: "Ice", time: "3 min",  level: "Mudah"  },
    { id: "banana-ice",       name: "Banana Ice Cream",              img: "/bananaes.jpg",        category: "Ice", time: "11 min", level: "Mudah"  },
    { id: "lemon-ice",        name: "Lemon Ice Cream",               img: "/lemones.jpg",         category: "Ice", time: "2 min",  level: "Mudah"  },
    { id: "oreo-ice",         name: "Oreo Ice Cream",                img: "/oreoes.jpg",          category: "Ice", time: "7 min",  level: "Mudah"  },
    { id: "choco-chip-ice",   name: "Mint Chocolate Chip Ice Cream", img: "/mintes.jpg",          category: "Ice", time: "4 min",  level: "Mudah"  },
    { id: "biscoff-ice",      name: "Biscoff Ice Cream",             img: "/biscofes.jpg",        category: "Ice", time: "2 min",  level: "Sedang" },
    { id: "smores-ice",       name: "S'mores Ice Cream",             img: "/smores-eskrim.jpg",   category: "Ice", time: "4 min",  level: "Sedang" },
    { id: "matcha-ice",       name: "Matcha Ice Cream",              img: "/matchaes.jpg",        category: "Ice", time: "9 min",  level: "Sedang" },
    { id: "avocado-ice",      name: "Avocado Ice Cream",             img: "/alpukates.jpg",       category: "Ice", time: "6 min",  level: "Mudah"  },
    { id: "bubblegum-ice",    name: "Bubblegum Ice Cream",           img: "/bubble.jpg",          category: "Ice", time: "9 min",  level: "Mudah"  },
    { id: "rolled-ice",       name: "Rolled Ice Cream",              img: "/esroll.jpg",          category: "Ice", time: "6 min",  level: "Sulit"  },

    // ── PUDDING ───────────────────────────────────────────────
    { id: "chocolate-pudding",  name: "Chocolate Pudding Vla Vanilla",  img: "/puding-vla.jpg",          category: "Pudding", time: "7 min",  level: "Mudah"  },
    { id: "lava-pudding",       name: "Chocolate Lava Pudding",         img: "/lava-puding.jpg",          category: "Pudding", time: "6 min",  level: "Sedang" },
    { id: "mousse-pudding",     name: "Chocolate Mousse Pudding",       img: "/mousepuding.jpg",          category: "Pudding", time: "5 min",  level: "Sedang" },
    { id: "brownie-pudding",    name: "Brownie Pudding",                img: "/brownie-puding.jpg",       category: "Pudding", time: "8 min",  level: "Sedang" },
    { id: "strawberry-pudding", name: "Strawberry Pudding",             img: "/strawberry-puding.jpg",    category: "Pudding", time: "9 min",  level: "Mudah"  },
    { id: "mango-pudding",      name: "Mango Pudding",                  img: "/mangga-puding.jpg",        category: "Pudding", time: "5 min",  level: "Mudah"  },
    { id: "banana-pudding",     name: "Banana Pudding",                 img: "/banana-puding.jpg",        category: "Pudding", time: "8 min",  level: "Mudah"  },
    { id: "blueberry-pudding",  name: "Blueberry Milk Pudding",         img: "/bluberi-puding.jpg",       category: "Pudding", time: "4 min",  level: "Mudah"  },
    { id: "lemon-pudding",      name: "Nutella Oreo Pudding",           img: "/oreo-puding.jpg",          category: "Pudding", time: "5 min",  level: "Mudah"  },
    { id: "caramel-pudding",    name: "Caramel Pudding (Flan)",         img: "/caramel-puding.jpg",       category: "Pudding", time: "12 min", level: "Sedang" },
    { id: "custard-pudding",    name: "Coffee Caramel Pudding",         img: "/coffee-caramel.jpg",       category: "Pudding", time: "4 min",  level: "Sedang" },
    { id: "milk-pudding",       name: "Gyukaku Pudding",                img: "/gyukaku.jpg",              category: "Pudding", time: "11 min", level: "Mudah"  },
    { id: "rice-pudding",       name: "Rice Pudding",                   img: "/rice-puding.jpg",          category: "Pudding", time: "7 min",  level: "Sedang" },
    { id: "chia-pudding",       name: "Chia Seed Pudding",              img: "/chia-puding.jpg",          category: "Pudding", time: "10 min", level: "Mudah"  },
    { id: "avocado-pudding",    name: "Avocado Chocolate Pudding",      img: "/avocado-puding.jpg",       category: "Pudding", time: "4 min",  level: "Mudah"  },
    { id: "matcha-pudding",     name: "Matcha Pudding",                 img: "/matcha-puding.jpg",        category: "Pudding", time: "4 min",  level: "Sedang" },
    { id: "oreo-pudding",       name: "Cheese Oreo Pudding",            img: "/cheese-puding.jpg",        category: "Pudding", time: "9 min",  level: "Mudah"  },
    { id: "bread-pudding",      name: "Bread Pudding",                  img: "/roti-puding.jpg",          category: "Pudding", time: "9 min",  level: "Sedang" },
];

// Ekspor agar bisa diimport di file lain (HomeBaru.jsx, Detail.jsx)
export default dessertsData;
