/**
 * Semua teks & data landing page Sissi Booth. Ubah isi di sini — komponen hanya
 * menampilkan. Warna memakai nama token di globals.css (tanpa awalan `bg-`).
 */

export type Accent = "pink" | "blue" | "green" | "orange" | "lilac" | "yellow" | "white";

export const site = {
  name: "sissi booth",
  company: "Sissi Kreatif Teknologi",
  title: "Sissi Booth · Aplikasi Photobooth untuk Bisnis",
  description:
    "Aplikasi photobooth untuk usaha photobox & vendor event: 40+ tema booth, puluhan template cetak, atau desain sendiri. Tamu foto, bayar, cetak, dan ambil softcopy sendiri — tetap jalan walau internet putus.",
  email: "sissikreatifteknologi@gmail.com",
  phone: "085161462806",
  whatsapp: "https://wa.me/6285161462806",
} as const;

/** Gambar pratinjau tautan (src/app/opengraph-image.tsx). */
export const og = {
  alt: "Sissi Booth: aplikasi photobooth untuk usaha photobox & vendor event",
  chips: ["40+ TEMA BOOTH", "TEMPLATE CETAK", "TANPA INTERNET"],
};

/** Diawali `/` agar tetap jalan dari halaman lain (mis. /panduan). */
export const nav = [
  { label: "Tema", href: "/#tema" },
  { label: "Template", href: "/#template" },
  { label: "Fitur", href: "/#fitur" },
  { label: "Perangkat", href: "/#perangkat" },
  { label: "Paket", href: "/#paket" },
  { label: "Panduan", href: "/panduan" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const navCta = { label: "Minta demo", href: "/#kontak" };

export const hero = {
  kicker: "APLIKASI PHOTOBOOTH UNTUK BISNIS",
  title: "Satu booth,",
  highlight: "seribu gaya.",
  body: "Ganti tampilan booth tiap acara: pilih dari 40+ tema & puluhan template cetak, minta desain custom, atau bikin sendiri. Tamu foto, bayar, cetak, dan ambil softcopy sendiri — tetap jalan tanpa internet.",
  primary: { label: "Minta demo", href: "#kontak" },
  secondary: { label: "Lihat tema", href: "#tema" },
  badges: [
    { label: "40+ tema booth", dot: "pink" },
    { label: "Template strip & 4R", dot: "blue" },
    { label: "Tanpa internet", dot: "green" },
  ] satisfies { label: string; dot: Accent }[],
  /** Contoh tema di mockup hero (slug di public/showcase/tema). */
  laptopTheme: "kawaii-pink",
  kioskTheme: "navy-emas",
  /** Template strip contoh di samping laptop (nama di showcase.ts). */
  printName: "Mawar Blush",
  sticker: "Ganti tema sekali klik",
  pill: "Bisa desain sendiri",
};

export const marquee = ["40+ tema booth", "Template cetak siap pakai", "Request desain custom", "Bikin tema & template sendiri", "Tanpa internet", "Tunai, tiket & QRIS"];

export const steps = {
  kicker: "CARA KERJA",
  title: "Tamu jalan sendiri, dari pilih gaya sampai bawa pulang",
  items: [
    { label: "Pilih layout", image: "/showcase/booth/layout.webp" },
    { label: "Pilih bingkai", image: "/showcase/booth/bingkai.webp" },
    { label: "Bayar", image: "/showcase/booth/bayar.webp" },
    { label: "Cekrek!", image: "/showcase/booth/jepret.webp" },
    { label: "Hias", image: "/showcase/booth/hias.webp" },
    { label: "Cetak + QR", image: "/showcase/booth/hasil.webp" },
  ],
};

/** Galeri tema booth (data gambar: src/constants/showcase.ts). */
export const themes = {
  kicker: "TEMA BOOTH",
  title: "Ganti suasana booth sekali klik",
  body: "Tema mengubah seluruh tampilan booth — layar tunggu, huruf, warna tombol, sampai susunan — dan bisa beda di tiap booth. Pilih kategori untuk melihat contohnya.",
  /** Maks. tema per kategori yang ditampilkan. */
  perCategory: 9,
  more: "Masih banyak lagi — katalog tema terus bertambah, dan kamu juga bisa request atau bikin sendiri.",
  moreCta: { label: "Request tema custom", href: "#kontak" },
  note: "Tampilan asli aplikasi Sissi Booth (bukan mockup). Tiap tema punya versi layar mendatar & tegak.",
};

/** Galeri template cetak. */
export const templates = {
  kicker: "TEMPLATE CETAK",
  title: "Bingkai cetak siap pakai",
  body: "Template bingkai untuk strip 2×6 & kartu 4R, lengkap dengan bentuk foto, hiasan, dan tulisan. Muncul otomatis di booth; pemilik tinggal pilih yang tampil.",
  paper: "Ukuran kertas: strip 2×6, 4R (4×6), serta 5×7 & 6×8 untuk printer DNP — tegak maupun mendatar.",
};

/** Tiga cara punya tampilan sendiri. */
export type WayIcon = "catalog" | "custom" | "diy";
export const ways = {
  kicker: "FLEKSIBEL",
  title: "Tiga cara tampil beda",
  items: [
    {
      icon: "catalog",
      title: "Pilih dari katalog",
      body: "Puluhan tema & template siap pakai untuk wedding, ulang tahun, wisuda, corporate, lebaran, natal, pesta, sampai yang imut. Termasuk di semua paket.",
      accent: "yellow",
      cta: null,
    },
    {
      icon: "diy",
      title: "Bikin sendiri",
      body: "Editor tema & template di dashboard web. Mode mudah tinggal ganti warna, tulisan, dan latar; mode lanjutan bebas susun seperti Canva.",
      accent: "blue",
      cta: null,
    },
    {
      icon: "custom",
      title: "Request desain custom",
      body: "Mau sesuai brand atau tema acara? Tim Sissi desainkan tema booth & template cetak khusus untukmu, siap dipakai di semua booth-mu.",
      accent: "pink",
      cta: { label: "Request desain", href: "#kontak" },
    },
  ] satisfies { icon: WayIcon; title: string; body: string; accent: Accent; cta: { label: string; href: string } | null }[],
};

/** Editor di dashboard web. */
export const editors = {
  kicker: "EDITOR WEB",
  title: "Desain sendiri, langsung dari browser",
  items: [
    {
      title: "Editor tema booth",
      image: "/showcase/app/editor-tema.webp",
      alt: "Editor tema booth Sissi di dashboard web",
      points: [
        "Seret & susun tulisan, tombol MULAI, stiker, gambar, contoh foto",
        "Atur latar, huruf, warna, garis, bayangan & arah bayangan",
        "Layar mendatar & tegak — tegak bisa disusun otomatis",
        "Mode mudah buat yang mau cepat; mode lanjutan buat yang mau bebas",
      ],
    },
    {
      title: "Editor template cetak",
      image: "/showcase/app/editor-template.webp",
      alt: "Editor template cetak Sissi di dashboard web",
      points: [
        "Unggah desain dari Canva/Photoshop, lubang foto terdeteksi otomatis",
        "Bentuk foto bebas: kotak, bulat, hati, bintang, sampai gambar tangan",
        "Tambah hiasan PNG di atas foto, atur lapisan seperti Photoshop",
        "Strip 2×6, 4R, 5×7 & 6×8 — tegak atau mendatar",
      ],
    },
  ],
};

/** Ikon kartu fitur (dipetakan ke lucide di komponen). */
export type FeatureIcon = "camera" | "layout" | "printer" | "gif" | "frame";

export const features = {
  kicker: "FITUR",
  title: "Bukan cuma jepret",
  hero: {
    title: "Hias sepuasnya",
    body: "Sembilan filter, dari B&W sampai Dreamy yang lembut berkilau, plus stiker lucu. Tamu bebas gaya sebelum fotonya dicetak.",
    image: "/showcase/booth/hias.webp",
    alt: "Layar Hias Sissi Booth: pilihan filter dan stiker",
  },
  items: [
    { title: "Kamera bebas", body: "Webcam, capture card, sampai kamera mirrorless/DSLR lewat USB.", icon: "camera", accent: "pink" },
    { title: "Layout fleksibel", body: "Strip, grid, satu foto besar, sampai layout mendatar — mengikuti template.", icon: "layout", accent: "blue" },
    { title: "Cetak kilat", body: "Strip 2×6, 4R, 5×7, 6×8 dengan kalibrasi posisi cetak.", icon: "printer", accent: "white" },
    { title: "GIF boomerang", body: "Animasi lucu dari pose-pose tamu, ikut terkirim ke HP.", icon: "gif", accent: "lilac" },
    { title: "Nama & logo acara", body: "Tercetak di tiap strip; bingkai bisa beda tiap acara.", icon: "frame", accent: "green" },
  ] satisfies { title: string; body: string; icon: FeatureIcon; accent: Accent }[],
};

export const modes = {
  kicker: "DUA MODE",
  title: "Disewa per acara, atau jalan sendiri?",
  items: [
    {
      title: "MODE KIOSK",
      subtitle: "Tamu bayar sendiri, langsung foto.",
      points: ["Paket cetak + lembar tambahan", "Tunai lewat PIN kasir, kode tiket, atau QRIS", "Booth bisa jalan tanpa operator"],
      accent: "pink",
    },
    {
      title: "MODE EVENT",
      subtitle: "Disewa untuk acara, tamu foto gratis.",
      points: ["Tema & bingkai khusus acara", "Batas cetak per sesi", "Operator pegang kendali"],
      accent: "blue",
    },
  ] satisfies { title: string; subtitle: string; points: string[]; accent: Accent }[],
};

/** Jualan di booth (mode kiosk). */
export const selling = {
  kicker: "JUALAN",
  title: "Cara bayar sesuai booth-mu",
  image: "/showcase/booth/bayar.webp",
  alt: "Layar Bayar Sissi Booth: paket, lembar tambahan, dan cara bayar",
  items: [
    { title: "Paket & lembar tambahan", body: "Atur paket (harga + jumlah lembar), harga lembar tambahan, dan batas per sesi. Tamu bisa tambah cetak di akhir." },
    { title: "Tunai lewat kasir", body: "Kasir masukkan PIN di booth — transaksi tercatat atas nama operator, rekap tunainya ada di dashboard." },
    { title: "Kode tiket & diskon", body: "Jual tiket di kasir/pintu masuk, tamu ketik kodenya di booth. Kode diskon untuk promo. Tetap dicek tanpa internet." },
    { title: "QRIS", body: "Tamu scan & bayar sendiri (penyedia pembayaran segera tersambung)." },
  ],
};

/** Rekomendasi perangkat — HANYA yang sudah didukung kode aplikasi (lihat fotobox-app: core/camera, core/printing). */
export type DeviceStatus = "tested" | "supported";
export const devices = {
  kicker: "REKOMENDASI PERANGKAT",
  title: "Kamera & printer yang cocok",
  body: "Pakai yang sudah kamu punya, atau mulai dari rekomendasi ini. Semua terhubung ke laptop/PC Windows atau macOS yang menjalankan Sissi Booth.",
  status: { tested: "Teruji", supported: "Didukung" } satisfies Record<DeviceStatus, string>,
  groups: [
    {
      title: "Kamera",
      items: [
        {
          name: "Sony mirrorless (α7C, α7 III/IV, α6400, ZV-E10, …)",
          how: "Kabel USB — live view + jepret foto resolusi penuh",
          note: "Pilihan utama. Sony α7C sudah diuji langsung.",
          status: "tested",
        },
        {
          name: "Canon EOS (R50, R10, R6, M50, 90D, 200D, …)",
          how: "Kabel USB — live view + jepret resolusi penuh",
          note: "Atau lewat HDMI capture card.",
          status: "supported",
        },
        {
          name: "Nikon (Z5, Z6, Z50, Zfc, D750, D7500, …)",
          how: "Kabel USB — live view + jepret resolusi penuh",
          note: "Atau lewat HDMI capture card.",
          status: "supported",
        },
        {
          name: "Kamera apa pun + HDMI capture card",
          how: "Keluaran HDMI bersih (mis. Fujifilm, Panasonic)",
          note: "Foto diambil dari video (maks. 4K).",
          status: "supported",
        },
        {
          name: "Webcam USB (mis. Logitech C920 / Brio)",
          how: "Colok & pakai — paling murah untuk mulai",
          note: "Cocok untuk booth kecil & kiosk.",
          status: "supported",
        },
      ],
    },
    {
      title: "Printer foto",
      items: [
        {
          name: "DNP DS-RX1HS / DS620",
          how: "Dye-sub, standar photobooth komersial",
          note: "Strip 2×6 (potong otomatis), 4R, 5×7, 6×8.",
          status: "supported",
        },
        {
          name: "Canon SELPHY CP1300 / CP1500",
          how: "Dye-sub ringkas, mudah dibawa",
          note: "Kartu 4R; strip dicetak 2 per lembar lalu dipotong.",
          status: "supported",
        },
        {
          name: "HiTi, Mitsubishi, Kodak photo printer",
          how: "Dye-sub komersial lain",
          note: "Selama terpasang sebagai printer di Windows/macOS.",
          status: "supported",
        },
      ],
    },
    {
      title: "Laptop / PC",
      items: [
        {
          name: "Laptop/PC Windows 10/11 atau MacBook",
          how: "Layar mendatar, atau monitor/kiosk tegak",
          note: "Disarankan RAM 8 GB, port USB untuk kamera & printer.",
          status: "supported",
        },
      ],
    },
  ] satisfies { title: string; items: { name: string; how: string; note: string; status: DeviceStatus }[] }[],
  note: "\"Didukung\" = sudah ada di aplikasi; uji dulu perangkatmu sebelum acara — tim Sissi siap bantu cek lewat WhatsApp.",
};

export const offline = {
  kicker: "TANPA INTERNET",
  title: "Internet putus? Tetap jalan.",
  items: [
    { title: "Ada sinyal", body: "Foto dikirim ke cloud. Tamu scan 1 QR dan bisa unduh kapan aja, sampai 30 hari.", highlight: false },
    { title: "Sissi Booth", body: "Ada sinyal atau nggak, aplikasi pilih sendiri cara kirimnya. Cetak nggak butuh internet.", highlight: true },
    { title: "Tanpa sinyal", body: "Booth bikin Wi-Fi sendiri. Tamu sambung lalu unduh langsung di tempat.", highlight: false },
  ],
};

/** Dashboard web pemilik. */
export const dashboard = {
  kicker: "DASHBOARD",
  title: "Pantau semua booth dari web",
  image: "/showcase/app/dashboard.webp",
  alt: "Dashboard Sissi Booth: pendapatan, transaksi, dan keuntungan",
  points: [
    "Pendapatan, keuntungan, transaksi & lembar tercetak per hari",
    "Rekap tunai per operator, kode tiket & diskon",
    "Atur tema & template per booth — booth ikut berubah otomatis",
    "Galeri online tamu, acara, dan banyak booth dalam satu akun",
    "Panel admin di booth tetap ada, terkunci PIN",
  ],
};

/** Sel perbandingan: `ok` = memang bisa (diberi centang). */
export type CompareCell = { text: string; ok?: boolean };

export const comparison = {
  kicker: "BANDINGKAN",
  title: "Sissi Booth vs booth manual",
  columns: { manual: "Booth manual", ours: "Sissi Booth" },
  rows: [
    { label: "Cetak strip & 4R", manual: { text: "Bisa", ok: true }, ours: { text: "Bisa, plus 5×7 & 6×8", ok: true } },
    {
      label: "Tampilan booth",
      manual: { text: "Satu tampilan, ganti manual" },
      ours: { text: "40+ tema, ganti dari dashboard", ok: true },
    },
    {
      label: "Ganti bingkai per acara",
      manual: { text: "Edit manual di software" },
      ours: { text: "Katalog template, editor web, atau request custom", ok: true },
    },
    {
      label: "Tamu bayar",
      manual: { text: "Operator terima tunai, catat manual" },
      ours: { text: "Paket, tunai ber-PIN, tiket, diskon — tercatat otomatis", ok: true },
    },
    {
      label: "Kirim softcopy",
      manual: { text: "Operator kirim satu per satu (AirDrop/WA)" },
      ours: { text: "Tamu scan QR sendiri", ok: true },
    },
    {
      label: "Internet venue putus",
      manual: { text: "Softcopy tertunda" },
      ours: { text: "Tetap jalan lewat Wi-Fi booth", ok: true },
    },
    { label: "Butuh operator", manual: { text: "Selalu" }, ours: { text: "Opsional (mode kiosk)", ok: true } },
  ] satisfies { label: string; manual: CompareCell; ours: CompareCell }[],
  note: "Booth manual = operator + laptop + aplikasi kamera biasa.",
};

export const plans = {
  kicker: "PAKET LANGGANAN",
  title: "Bayar sesuai ramainya booth",
  subtitle: "Harian buat sekali acara. Bulanan atau tahunan buat booth yang jalan terus.",
  cta: "Tanya harga",
  items: [
    { name: "HARIAN", body: "Pas untuk satu acara atau coba-coba dulu.", accent: "pink", badge: "COCOK BUAT EVENT" },
    { name: "BULANAN", body: "Untuk booth yang rutin jalan tiap minggu.", accent: "blue", badge: null },
    { name: "TAHUNAN", body: "Untuk bisnis photobox jangka panjang.", accent: "green", badge: "SETAHUN TENANG" },
  ] satisfies { name: string; body: string; accent: Accent; badge: string | null }[],
};

export const audience = {
  kicker: "COCOK UNTUK",
  title: "Cocok buat siapa aja?",
  items: [
    { label: "Usaha photobox", accent: "pink", tilt: -4, use: "Satu booth ke banyak acara, ganti tema & bingkai tiap klien.", mode: "Event", plan: "Bulanan/Tahunan" },
    { label: "Vendor wedding & event", accent: "yellow", tilt: 3, use: "Tema elegan + nama pengantin & tanggal di setiap strip.", mode: "Event", plan: "Harian/Bulanan" },
    { label: "Kafe & restoran", accent: "green", tilt: -2, use: "Booth di pojok kafe, tamu bayar sendiri, jadi pemasukan tambahan.", mode: "Kiosk", plan: "Bulanan" },
    { label: "Mal & tempat wisata", accent: "blue", tilt: 4, use: "Tema musiman (lebaran, natal, tahun baru) tanpa ganti perangkat.", mode: "Kiosk", plan: "Tahunan" },
    { label: "Brand activation", accent: "orange", tilt: -3, use: "Tema & template custom sesuai brand, softcopy dibagikan tamu.", mode: "Event", plan: "Harian" },
    { label: "Sekolah & kampus", accent: "lilac", tilt: 2, use: "Pensi, wisuda, sampai dies natalis — ada tema wisudanya.", mode: "Event", plan: "Harian" },
  ] satisfies { label: string; accent: Accent; tilt: number; use: string; mode: string; plan: string }[],
  modeLabel: "Mode",
  planLabel: "Paket",
};

export const faq = {
  kicker: "FAQ",
  title: "Yang sering ditanya",
  items: [
    ["Perangkat apa yang dibutuhkan?", "Laptop/PC Windows atau macOS, kamera, dan printer foto. Kameranya bebas: webcam, capture card, sampai mirrorless/DSLR lewat USB."],
    ["Printer & kertas apa yang didukung?", "Printer foto yang terpasang di laptop/PC, termasuk printer dye-sub (DNP, HiTi, Mitsubishi, Kodak) dan Canon SELPHY. Ukuran: strip 2×6, 4R, serta 5×7 & 6×8 untuk printer DNP. Posisi cetak bisa dikalibrasi."],
    ["Berapa banyak tema & template yang tersedia?", "Lebih dari 40 tema booth dan 20-an template cetak di 12 kategori (wedding, ulang tahun, wisuda, corporate, lebaran, natal & tahun baru, pesta, imut, dan lainnya), terus bertambah."],
    ["Bisa minta tema atau template custom?", "Bisa. Tim Sissi bisa mendesainkan tema booth dan template cetak sesuai brand atau acaramu. Hubungi kami untuk detailnya."],
    ["Bisa bikin tema & template sendiri?", "Bisa, lewat dashboard web. Editor tema punya mode mudah (ganti warna, tulisan, latar) dan mode lanjutan (bebas susun). Editor template bisa membaca desain dari Canva/Photoshop dan mendeteksi lubang fotonya otomatis."],
    [
      "Bisa pakai kamera mirrorless/DSLR?",
      "Bisa, lewat kabel USB (foto resolusi penuh) atau HDMI capture card. Untuk hasil paling tajam, pakai flash dengan bukaan f/8 dan fokus manual yang dikunci.",
    ],
    ["Tamu bayar pakai apa?", "Di mode kiosk: tunai lewat kasir (operator memasukkan PIN di booth), kode tiket yang dijual di kasir, atau QRIS (penyedia pembayaran segera tersambung). Bisa pakai kode diskon juga."],
    ["Kalau internet putus?", "Booth tetap jalan: foto, cetak, pembayaran tunai/tiket, dan softcopy lewat Wi-Fi booth sendiri. Begitu online lagi, data terkirim ke dashboard."],
    ["Foto tamu disimpan berapa lama?", "Softcopy di galeri online bisa diunduh selama 30 hari, lalu dihapus permanen. Salinannya juga tersimpan di galeri sesi pada perangkat booth."],
    ["Bisa coba dulu sebelum langganan?", "Bisa. Hubungi tim Sissi untuk demo. Di versi demo kamu bisa foto, hias, dan cetak seperti biasa; hasilnya diberi tanda \"DEMO\"."],
    ["Ada paket apa saja?", "Harian, bulanan, dan tahunan. Hubungi tim Sissi untuk info harga."],
  ] as const,
  /** Tautan lanjutan di bawah jawaban tertentu (kunci = pertanyaan). */
  links: {
    "Bisa pakai kamera mirrorless/DSLR?": { label: "Lihat panduan setelan kamera", href: "/panduan/kamera" },
    "Bisa bikin tema & template sendiri?": { label: "Lihat panduan template bingkai", href: "/panduan/template-bingkai" },
  } as Record<string, { label: string; href: string }>,
};

export const contact = {
  title: "Penasaran?",
  highlight: "Coba demonya!",
  body: "Tim Sissi tunjukkan cara kerjanya langsung, bantu pilih tema & template, terima request desain custom, sekalian kasih info harga paket harian, bulanan, dan tahunan.",
  email: "Email kami",
  whatsapp: "Chat WhatsApp",
};

/** Halaman 404 (src/app/not-found.tsx). */
export const notFoundPage = {
  meta: "Halaman tidak ditemukan · Sissi Booth",
  kicker: "ERROR 404",
  title: "Yah, fotonya",
  highlight: "nggak ketemu!",
  body: "Halaman yang kamu cari nggak ada atau sudah dipindah. Coba balik ke beranda atau buka panduan.",
  home: { label: "Ke beranda", href: "/" },
  guide: { label: "Buka panduan", href: "/panduan" },
  sticker: "404",
};

export const footer = {
  description: "Aplikasi photobooth untuk usaha photobox & vendor event: banyak tema booth, template cetak siap pakai, dan desain sendiri — tetap jalan tanpa internet.",
  company: "PT. Sissi Kreatif Teknologi",
  rights: "Hak cipta dilindungi.",
  backToTop: "Kembali ke atas",
  city: "Pekanbaru, Riau",
  columns: [
    {
      title: "Produk",
      links: [
        { label: "Tema booth", href: "/#tema" },
        { label: "Template cetak", href: "/#template" },
        { label: "Fitur", href: "/#fitur" },
        { label: "Perangkat", href: "/#perangkat" },
        { label: "Paket", href: "/#paket" },
      ],
    },
    {
      title: "Bantuan",
      links: [
        { label: "Panduan", href: "/panduan" },
        { label: "FAQ", href: "/#faq" },
        { label: "Minta demo", href: "/#kontak" },
        { label: "Sissi.id", href: "https://sissi.id" },
      ],
    },
  ],
  contactTitle: "Kontak",
  // Konstan (bukan new Date()): halaman diprerender statis.
  year: 2026,
};
