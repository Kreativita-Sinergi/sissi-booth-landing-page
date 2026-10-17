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
    "Aplikasi photobooth untuk usaha photobox & vendor event: 40+ tema booth, puluhan template cetak, atau desain sendiri. Tamu foto, bayar, cetak, dan ambil softcopy sendiri, tetap jalan walau internet putus.",
  email: "sissikreatifteknologi@gmail.com",
  phone: "085161462806",
  whatsapp: "https://wa.me/6285161462806",
} as const;

/** Gambar pratinjau tautan (src/app/opengraph-image.tsx). */
export const og = {
  alt: "Sissi Booth: aplikasi photobooth untuk usaha photobox & vendor event",
  chips: ["40+ tema booth", "Template cetak", "Jalan tanpa internet"],
};

/** Diawali `/` agar tetap jalan dari halaman lain (mis. /panduan). */
export const nav = [
  { label: "Tema", href: "/#tema" },
  { label: "Template", href: "/#template" },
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
  body: "Ganti tampilan booth tiap acara: pilih dari 40+ tema & puluhan template cetak, minta desain custom, atau bikin sendiri. Tamu foto, bayar, cetak, dan ambil softcopy sendiri. Tetap jalan tanpa internet.",
  primary: { label: "Minta demo", href: "#kontak" },
  secondary: { label: "Lihat tema", href: "#tema" },
  badges: [
    { label: "40+ tema booth", dot: "pink" },
    { label: "Template strip & 4R", dot: "blue" },
    { label: "Tetap jalan tanpa internet", dot: "green" },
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
  body: "Satu tema mengubah semua layar booth: latar, huruf, warna tombol, sampai susunan layar tunggu. Tiap booth boleh pakai tema berbeda.",
  /** Tema yang ditampilkan (maks. 9, satu per kategori agar beragam). */
  picks: ["kawaii-pink", "garden-blush", "balon-ceria", "toga-navy", "korporat-gelap", "neon-party", "vaporwave", "ketupat-hijau", "kembang-api"],
  more: "Ini baru sebagian. Ada 40+ tema di 12 kategori, dan kamu bisa request atau bikin sendiri.",
  moreCta: { label: "Request tema custom", href: "#kontak" },
};

/** Galeri template cetak. */
export const templates = {
  kicker: "TEMPLATE CETAK",
  title: "Bingkai cetak siap pakai",
  body: "Template bingkai untuk strip 2×6 & kartu 4R, lengkap dengan bentuk foto, hiasan, dan tulisan. Muncul otomatis di booth; pemilik tinggal pilih yang tampil.",
  /** Template yang ditampilkan (nama di showcase.ts). */
  picks: ["Konfeti Ceria", "Mawar Blush", "Mawar Putih", "Balon Warna", "Balon Langit", "Lempar Toga", "Lampu Natal", "Awan Pink", "Langit Pink", "Bokeh Warna"],
  more: "Masih ada template untuk wedding, ulang tahun, wisuda, corporate, lebaran, pesta, dan lainnya.",
  paper: "Ukuran kertas: strip 2×6, 4R (4×6), serta 5×7 & 6×8 untuk printer DNP, tegak maupun mendatar.",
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
        "Layar mendatar & tegak; versi tegak bisa disusun otomatis",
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
        "Strip 2×6, 4R, 5×7 & 6×8, tegak atau mendatar",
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
    { title: "Layout fleksibel", body: "Strip, grid, satu foto besar, sampai layout mendatar, mengikuti template.", icon: "layout", accent: "blue" },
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
    { title: "Tunai lewat kasir", body: "Kasir masukkan PIN di booth. Transaksi tercatat atas nama operator dan masuk rekap tunai." },
    { title: "Kode tiket & diskon", body: "Jual tiket di kasir/pintu masuk, tamu ketik kodenya di booth. Kode diskon untuk promo. Tetap dicek tanpa internet." },
    { title: "QRIS", body: "Tamu scan & bayar sendiri (penyedia pembayaran segera tersambung)." },
  ],
};

/** Rekomendasi perangkat — HANYA yang didukung kode aplikasi (fotobox-app: core/camera, core/printing). */
export type DeviceIcon = "printer" | "selphy" | "camera" | "hdmi" | "webcam" | "laptop";
export const devices = {
  kicker: "PERANGKAT",
  title: "Sambungkan kamera & printer kamu",
  body: "Sissi Booth jalan di laptop/PC Windows atau macOS, tersambung ke kamera dan printer foto yang biasa dipakai photobooth.",
  brandsLabel: { printer: "Printer", camera: "Kamera" },
  brands: {
    printer: ["DNP", "Canon SELPHY", "HiTi", "Mitsubishi", "Kodak"],
    camera: ["Sony", "Canon", "Nikon", "Webcam USB", "HDMI capture"],
  },
  rowLabels: { connect: "Sambung", result: "Hasil" },
  items: [
    { icon: "printer", print: "Mawar Blush", category: "Printer", title: "Printer foto profesional", models: "DNP DS-RX1HS · DS620 · HiTi · Mitsubishi · Kodak", connect: "USB, driver printer bawaan pabrik", result: "Strip 2×6, 4R, 5×7, 6×8" },
    { icon: "selphy", print: "Balon Langit", category: "Printer", title: "Canon SELPHY", models: "CP1300 · CP1500", connect: "USB, driver printer Canon", result: "Kartu 4R · strip dicetak 2 per lembar" },
    { icon: "camera", category: "Kamera", title: "Sony · Canon · Nikon", models: "Mirrorless & DSLR (α7C, α6400, EOS R50, Z50, …)", connect: "Kabel USB, live view langsung", result: "Foto resolusi penuh dari kamera" },
    { icon: "hdmi", category: "Kamera", title: "HDMI capture card", models: "Kamera apa pun dengan HDMI bersih (Fujifilm, Panasonic, …)", connect: "Capture card USB", result: "Foto dari video, hingga 4K" },
    { icon: "webcam", category: "Kamera", title: "Webcam USB", models: "Logitech C920 · Brio · dan webcam USB lain", connect: "Colok & pakai", result: "Paling hemat untuk mulai" },
    { icon: "laptop", screen: "kawaii-pink", category: "Komputer", title: "Laptop / PC", models: "Windows 10/11 · macOS", connect: "Layar mendatar atau kiosk tegak", result: "Disarankan RAM 8 GB & port USB" },
  ] satisfies { icon: DeviceIcon; print?: string; screen?: string; category: string; title: string; models: string; connect: string; result: string }[],
  note: "Dukungan bisa berbeda per model & driver. Uji perangkatmu sebelum acara; tim Sissi siap bantu cek. Merek adalah milik pemiliknya masing-masing.",
  credits: { label: "Kredit foto perangkat", href: "/showcase/devices/CREDITS.txt" },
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
    "Atur tema & template per booth, booth ikut berubah otomatis",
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
      ours: { text: "Paket, tunai ber-PIN, tiket, diskon, tercatat otomatis", ok: true },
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

/** Jenis paket & harga perkenalan (keputusan pemilik 2026-10-17). Harga per booth, belum termasuk PPN. */
export type PlanCell = boolean | string;
export const plans = {
  kicker: "PAKET",
  title: "Pilih paket sesuai kebutuhan booth",
  subtitle: "Sewa harian atau mingguan untuk acara, atau langganan bulanan & tahunan untuk usaha photobox. Semua per booth.",
  cta: "Pilih paket",
  badge: "Harga perkenalan",
  /** Harga (Rupiah) per booth: [basic, pro, bisnis] untuk langganan; satu harga untuk Paket Acara. Tahunan = bayar 10 bulan. */
  prices: {
    daily: [39000],
    weekly: [99000],
    monthly: [79000, 149000, 299000],
    yearly: [790000, 1490000, 2990000],
  } satisfies Record<string, number[]>,
  per: { daily: "/hari", weekly: "/minggu", monthly: "/bulan", yearly: "/tahun" },
  yearlyHint: "≈ {month}/bulan",
  /** Pesan WhatsApp saat memilih paket; {plan} = nama paket + durasi. */
  waText: "Halo Sissi, saya mau pesan Sissi Booth paket {plan}.",
  /** Durasi: harian & mingguan = satu "Paket Acara" (fitur setara Pro); bulanan & tahunan = Basic/Pro/Bisnis. */
  durations: [
    { key: "daily", label: "Harian", short: true },
    { key: "weekly", label: "Mingguan", short: true },
    { key: "monthly", label: "Bulanan", short: false },
    { key: "yearly", label: "Tahunan", short: false },
  ],
  event: {
    name: "Paket Acara",
    body: {
      daily: "Untuk satu hari acara: semua fitur Pro, tampilan tema Simple dengan warna aksen pilihanmu.",
      weekly: "Untuk acara beberapa hari atau pameran: semua fitur Pro, bebas pilih tema dari katalog.",
    },
  },
  tiers: [
    { key: "basic", name: "Basic", body: "Untuk mulai: satu booth, tampilan simpel, jualan tunai.", badge: null },
    { key: "pro", name: "Pro", body: "Paling lengkap untuk usaha photobox yang jalan terus.", badge: "Paling cocok" },
    { key: "bisnis", name: "Bisnis", body: "Untuk banyak booth & brand: desain custom dan dukungan prioritas.", badge: null },
  ],
  /** Baris perbandingan: [basic, pro, bisnis]; string = nilai, true = ada, false = tidak.
   *  `event` = [harian, mingguan] untuk Paket Acara (bila tidak ada, sama dengan Pro). */
  groups: [
    {
      title: "Tampilan",
      rows: [
        { label: "Tema Simple + warna aksen", cells: [true, true, true] },
        { label: "Katalog 40+ tema booth", cells: [false, true, true], event: [false, true] },
        { label: "Editor tema (buat sendiri)", cells: [false, true, true], event: [false, true] },
        { label: "Template cetak katalog & editor", cells: ["Maks. 10 buatan sendiri", "Tanpa batas", "Tanpa batas"] },
        { label: "Request desain tema & template custom", cells: [false, false, true] },
        { label: "Tanpa tulisan \"sissi booth\" (white label)", cells: [false, false, "Segera"] },
      ],
    },
    {
      title: "Foto & cetak",
      rows: [
        { label: "Webcam & HDMI capture card", cells: [true, true, true] },
        { label: "Kamera mirrorless/DSLR lewat USB", cells: [false, true, true] },
        { label: "Strip 2×6, 4R, 5×7, 6×8", cells: [true, true, true] },
        { label: "Softcopy QR & GIF boomerang", cells: [true, true, true] },
        { label: "Galeri online", cells: ["7 hari", "30 hari", "30 hari"] },
        { label: "Tetap jalan tanpa internet", cells: [true, true, true] },
      ],
    },
    {
      title: "Jualan & operasional",
      rows: [
        { label: "Mode event & tunai lewat PIN kasir", cells: [true, true, true] },
        { label: "Paket cetak & tambah cetak", cells: [true, true, true] },
        { label: "Kode tiket, kode diskon, banyak operator", cells: [false, true, true] },
        { label: "QRIS otomatis", cells: [false, "Segera", "Segera"] },
        { label: "Dashboard, laporan & rekap tunai", cells: [true, true, true] },
        { label: "Booth per lisensi", cells: ["1", "1–2", "3+"], event: ["Sesuai kebutuhan", "Sesuai kebutuhan"] },
        { label: "Dukungan", cells: ["WhatsApp", "WhatsApp", "Prioritas + bantu setup"] },
      ],
    },
  ] satisfies { title: string; rows: { label: string; cells: [PlanCell, PlanCell, PlanCell]; event?: [PlanCell, PlanCell] }[] }[],
  note: {
    short: "Harga perkenalan per booth, belum termasuk PPN. Sewa 4 hari sudah setara Pro sebulan, jadi kalau acaramu rutin, pilih Bulanan.",
    long: "Tahunan = bayar 10 bulan, gratis 2 bulan. Harga perkenalan per booth, belum termasuk PPN. Pelanggan awal dapat harga ini terkunci selama 1 tahun.",
  },
};

export const audience = {
  kicker: "COCOK UNTUK",
  title: "Cocok buat siapa aja?",
  items: [
    { label: "Usaha photobox", accent: "pink", tilt: -4, use: "Satu booth ke banyak acara, ganti tema & bingkai tiap klien.", mode: "Event", plan: "Bulanan/Tahunan" },
    { label: "Vendor wedding & event", accent: "yellow", tilt: 3, use: "Tema elegan + nama pengantin & tanggal di setiap strip.", mode: "Event", plan: "Mingguan/Bulanan" },
    { label: "Kafe & restoran", accent: "green", tilt: -2, use: "Booth di pojok kafe, tamu bayar sendiri, jadi pemasukan tambahan.", mode: "Kiosk", plan: "Bulanan" },
    { label: "Mal & tempat wisata", accent: "blue", tilt: 4, use: "Tema musiman (lebaran, natal, tahun baru) tanpa ganti perangkat.", mode: "Kiosk", plan: "Tahunan" },
    { label: "Brand activation", accent: "orange", tilt: -3, use: "Tema & template custom sesuai brand, softcopy dibagikan tamu.", mode: "Event", plan: "Harian" },
    { label: "Sekolah & kampus", accent: "lilac", tilt: 2, use: "Pensi, wisuda, sampai dies natalis. Ada tema wisudanya juga.", mode: "Event", plan: "Harian" },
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
    ["Bisa bikin tema & template sendiri?", "Bisa, lewat dashboard web. Editor tema punya mode mudah (ganti warna, tulisan, latar) dan mode lanjutan (bebas susun); gambar latar layar tunggu otomatis dipakai juga di halaman booth lainnya. Editor template bisa membaca desain dari Canva/Photoshop dan mendeteksi lubang fotonya otomatis."],
    [
      "Bisa pakai kamera mirrorless/DSLR?",
      "Bisa, lewat kabel USB (foto resolusi penuh) atau HDMI capture card. Untuk hasil paling tajam, pakai flash dengan bukaan f/8 dan fokus manual yang dikunci.",
    ],
    [
      "Jepretnya otomatis atau tamu yang pencet?",
      "Bisa dipilih per booth. Otomatis: semua foto diambil berurutan setelah hitung mundur. Manual: tamu menekan tombol JEPRET di layar, tombol remote, atau keyboard (Spasi/Enter) untuk tiap foto. Batas waktu tiap halaman juga bisa dimatikan supaya tamu tidak terburu-buru.",
    ],
    ["Tamu bayar pakai apa?", "Di mode kiosk: tunai lewat kasir (operator memasukkan PIN di booth), kode tiket yang dijual di kasir, atau QRIS (penyedia pembayaran segera tersambung). Bisa pakai kode diskon juga."],
    ["Kalau internet putus?", "Booth tetap jalan: foto, cetak, pembayaran tunai/tiket, dan softcopy lewat Wi-Fi booth sendiri. Begitu online lagi, data terkirim ke dashboard."],
    ["Foto tamu disimpan berapa lama?", "Softcopy di galeri online bisa diunduh selama 30 hari, lalu dihapus permanen. Salinannya juga tersimpan di galeri sesi pada perangkat booth."],
    ["Bisa coba dulu sebelum langganan?", "Bisa. Pasang aplikasinya dan langsung coba dalam mode demo: foto, hias, dan cetak seperti biasa; hasilnya diberi tanda \"DEMO\". Hubungi tim Sissi kalau mau ditemani demo."],
    [
      "Kalau ganti laptop booth?",
      "Bisa sendiri tanpa menghubungi tim Sissi: lepas lisensi di laptop lama (aplikasi › Lisensi › Lepas lisensi), buat kunci baru di dashboard › Langganan, lalu aktifkan di laptop baru. Tema, template, paket, dan laporanmu tetap aman di dashboard.",
    ],
    ["Ada paket apa saja?", "Untuk acara ada Paket Acara harian atau mingguan (fitur setara Pro; mingguan bebas pilih tema). Untuk usaha photobox ada langganan bulanan atau tahunan dengan tiga tingkat: Basic, Pro, dan Bisnis. Semua per booth. Harga perkenalan mulai Rp39rb/hari, Rp99rb/minggu, atau Rp79rb/bulan (belum termasuk PPN); lengkapnya di bagian Paket."],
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
  body: "Tim Sissi tunjukkan cara kerjanya langsung, bantu pilih tema & template, terima request desain custom, sekalian bantu pilih paket harian, mingguan, bulanan, atau tahunan.",
  email: "Email kami",
  whatsapp: "Chat WhatsApp",
};

/** Kebijakan privasi (src/app/privasi/page.tsx). Fakta harus sama dengan sistem: retensi galeri = GALLERY_RETENTION_DAYS
 *  fotobox-service (30 hari), transaksi booth tanpa foto, landing tanpa analitik. Ubah teks bila sistem berubah. */
export const privacy = {
  meta: {
    title: "Kebijakan Privasi · Sissi Booth",
    description: "Data apa yang disimpan Sissi Booth, berapa lama, dan cara meminta penghapusan foto atau data akunmu.",
  },
  title: "Kebijakan Privasi",
  updated: "Berlaku sejak 17 Oktober 2026",
  intro:
    "Sissi Booth dibuat oleh PT. Sissi Kreatif Teknologi. Halaman ini menjelaskan data apa yang kami simpan saat kamu memakai booth (sebagai tamu) atau aplikasi & dashboard Sissi Booth (sebagai pemilik booth), untuk apa, dan berapa lama.",
  sections: [
    {
      title: "Tamu booth",
      items: [
        "Foto, strip cetak, dan GIF yang kamu ambil disimpan di laptop booth supaya bisa dicetak dan dikirim ke HP-mu. Pemilik booth menentukan berapa lama file itu disimpan di laptop.",
        "Bila booth tersambung internet, file yang sama diunggah ke galeri online supaya bisa kamu unduh lewat kode QR. Galeri online dihapus permanen paling lambat 30 hari setelah sesi foto.",
        "Siapa pun yang punya tautan atau kode QR sesi bisa membuka galeri itu, jadi bagikan hanya ke orang yang kamu mau.",
        "Booth mengirim catatan transaksi ke dashboard pemilik (waktu, layout, bingkai, jumlah cetak, cara & nilai bayar) tanpa foto.",
        "Persetujuan diminta di layar tunggu sebelum foto pertama: dengan menekan Mulai, kamu setuju fotomu disimpan sementara untuk dikirim ke kamu.",
      ],
    },
    {
      title: "Pemilik booth",
      items: [
        "Data akun: nama, email, nomor WhatsApp, dan kata sandi (disimpan dalam bentuk acak satu arah, tidak bisa dibaca siapa pun).",
        "Data lisensi & perangkat: paket, masa aktif, nama booth, dan sidik perangkat (disimpan sebagai hash) untuk mengaktifkan booth.",
        "Data usaha: transaksi booth, pengaturan paket & harga, operator kasir, tema, template, dan gambar yang kamu unggah.",
        "Data ini dipakai untuk menjalankan layanan, menampilkan laporan di dashboard, dan menghubungimu soal langganan.",
      ],
    },
    {
      title: "Yang tidak kami lakukan",
      items: [
        "Kami tidak menjual atau menyewakan data atau foto kepada pihak lain.",
        "Foto tamu tidak dipakai untuk iklan, pelatihan AI, atau keperluan lain di luar pengiriman ke tamu.",
        "Situs ini tidak memakai alat analitik atau iklan pihak ketiga. Cookie hanya dipakai untuk menjaga sesi masuk dashboard.",
      ],
    },
    {
      title: "Keamanan",
      items: [
        "Koneksi ke server memakai HTTPS. Kunci lisensi dan token perangkat hanya disimpan dalam bentuk hash.",
        "Akses dashboard dibatasi per akun: pemilik hanya melihat data booth miliknya.",
      ],
    },
    {
      title: "Hak kamu",
      items: [
        "Kamu bisa meminta salinan, perbaikan, atau penghapusan data pribadimu, sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
        "Tamu yang ingin fotonya dihapus lebih cepat: hubungi pemilik booth di acara itu, atau kirim kode sesi (tertulis di bawah kode QR) ke kami.",
        "Pemilik booth bisa meminta penghapusan akun. Data transaksi yang wajib disimpan untuk pembukuan langganan dapat kami simpan sesuai ketentuan yang berlaku.",
      ],
    },
  ],
  contactTitle: "Hubungi kami",
  contactBody: "Pertanyaan atau permintaan soal data pribadi:",
  changes: "Kebijakan ini bisa diperbarui bila layanan berubah. Tanggal berlaku di atas selalu menunjukkan versi terbaru.",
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
  description: "Aplikasi photobooth untuk usaha photobox & vendor event: banyak tema booth, template cetak siap pakai, dan desain sendiri. Tetap jalan tanpa internet.",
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
        { label: "Kebijakan privasi", href: "/privasi" },
      ],
    },
  ],
  contactTitle: "Kontak",
  // Konstan (bukan new Date()): halaman diprerender statis.
  year: 2026,
};
