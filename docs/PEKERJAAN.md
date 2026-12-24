# Catatan pekerjaan — fotobox-landing

> Dokumen hidup: baca di awal sesi, perbarui di akhir sesi (AGENTS.md §0.2). Hanya lokal.

Terakhir diperbarui: **2026-12-24** · oleh: Claude Opus 5.6

## Menunggu reviu sebelum merge

| Cabang | Ringkasan | Cara verifikasi | Risiko / catatan | Dibuat |
|---|---|---|---|---|
| _(kosong)_ | | | | |

## Sedang dikerjakan

_Tidak ada._

- **Varian WebP dibuat saat build (2026-12-24; Claude Opus 5.6; permintaan pemilik):** `next/image` memakai custom loader
  (`src/lib/image-loader.ts`) + `sharp` (`scripts/images.mjs`, otomatis lewat `predev`/`prebuild`, keluaran `public/_img/`
  tidak masuk git), bukan Image Optimization Vercel, karena kuota paket gratis terbatas. Gambar baru saat server dev
  berjalan → `npm run images`. Build Command di Vercel harus `npm run build` (bukan `next build`), jika tidak semua
  gambar 404.
- **2026-10-17** · Claude Opus 5.5 · **Foto contoh baru (AI Gemini)** menggantikan foto Pexels: galeri tema (42, render ulang
  landscape+portrait), galeri template (24), mockup hero, `public/og/tema.png`; `CREDITS.txt` & `scripts/showcase.py` diperbarui.
- **2026-10-17** · Claude Opus 5.5 · **Harga perkenalan tampil** (keputusan pemilik): per booth, belum PPN — Harian Rp39rb,
  Mingguan Rp99rb, Bulanan Basic/Pro/Bisnis Rp79rb/149rb/299rb, Tahunan (bayar 10 bulan) Rp790rb/1,49jt/2,99jt. Tombol
  "Pilih paket" → WhatsApp dengan pesan paket terisi; label "Harga perkenalan"; FAQ & JSON-LD `AggregateOffer`. Aturan
  AGENTS §5 diperbarui (harga hanya di `plans.prices`).
- **2026-10-17** · Claude Opus 5.5 · **Paket per durasi**: tabel Paket punya pilihan **Harian/Mingguan/Bulanan/Tahunan**
  (`sections/PlanTable.tsx`, klien). Harian/Mingguan = satu kolom **Paket Acara** (fitur Pro; harian tanpa katalog/editor
  tema, mingguan bebas pilih tema); Bulanan/Tahunan = Basic/Pro/Bisnis. Harga tetap "Tanya harga". `PLAN_LABEL.weekly`,
  opsi Mingguan di form lisensi admin (tingkat disembunyikan untuk harian/mingguan), teks kunci tema & FAQ disesuaikan.
- **2026-10-17** · Claude Opus 5.5 · **Paket Basic/Pro/Bisnis**: landing Paket jadi tabel perbandingan (ala ourbooth/fotoo,
  referensi `fotoo.id/pricelist.pdf`), harga tetap "Tanya harga"; admin pilih **tingkat paket** saat buat/ubah lisensi,
  tampil di daftar lisensi, detail pelanggan, & Langganan pemilik. Isi tabel = usulan, belum final.
- **2026-10-17** · Claude Opus 5.5 · Dashboard Booth › Ubah tampilan: **warna aksen** tema Default (9 pilihan + warna
  bebas, pratinjau langsung) — `theme-forms.tsx`.
- **2026-10-17** · Claude Opus 5.5 · Landing Perangkat ala ourbooth: **foto produk asli tanpa latar** (Wikimedia Commons:
  DNP DS-RX1HS, SELPHY CP1300/1500, Sony α7C, Elgato Cam Link, Logitech C920, MacBook Pro dengan layar diganti tema Sissi)
  — latar dihapus pakai macOS Vision, kartu mendatar berpanel warna + lengkungan, kredit di `public/showcase/devices/CREDITS.txt`
  (CC BY/BY-SA wajib atribusi; ilustrasi SVG buatan sendiri dihapus).
- **2026-10-17** · Claude Opus 5.5 · Landing: **ilustrasi perangkat** digambar sendiri (`shared/DeviceArt.tsx`; cetakan & layar =
  gambar asli template/tema) menggantikan ikon; **favicon & ikon iOS = favicon resmi Sissi** (`app/icon.svg`,
  `apple-icon.tsx`), pratinjau tautan (OG) gaya baru + Plus Jakarta Sans statis (`src/assets/fonts`, OFL). **Audit "AI slop"**:
  hapus label kicker di tiap bagian (judul rata kiri), ikon dalam kotak pastel, marquee slogan, gradasi & label melayang di hero,
  cahaya blur kontak, tanda pisah "—" berlebihan di copy; centang jadi tanda kecil; fitur = kartu Hias + deretan fitur.
- **2026-10-17** · Claude Opus 5.5 · Landing: galeri tema = 9 tema pilihan (`themes.picks`, satu per kategori, tanpa filter)
  + "Masih banyak lagi"; template = 10 pilihan (`templates.picks`); section Perangkat ala ourbooth (baris merek + 6 kartu:
  printer profesional, SELPHY, Sony/Canon/Nikon USB, HDMI capture, webcam, laptop — Sambung/Hasil, tanpa label status).
- **2026-10-17** · Claude Opus 5.5 · Landing (masukan pemilik): logo seukuran sissi.id (`h-6` + "Booth" kecil); footer ala
  sissi.id (deskripsi, kolom Produk/Bantuan/Kontak, hak cipta, kembali ke atas; logo terang resmi `sissi-logo-light.svg`);
  galeri tema **per kategori** (maks. 9, "Masih banyak lagi" + request custom); galeri template **semua ukuran tanpa
  filter**; section **Rekomendasi perangkat** (kamera/printer/laptop, label jujur Teruji vs Didukung sesuai kode aplikasi:
  Sony teruji; Canon/Nikon USB, HDMI capture, webcam, DNP/SELPHY/printer sistem didukung — belum uji fisik).
- **2026-10-17** · Claude Opus 5.5 · **Landing tidak lagi Sticker Bomb** (keputusan pemilik): gaya umum — latar putih/abu,
  aksen oranye merek (`brand`), logo Sissi resmi + "Booth", huruf Plus Jakarta Sans, kartu garis tipis + bayangan lembut,
  bayangan contoh template tipis. Komponen bersama (`Button`, `Chip`, `StickerBox`, `Section`, `Marks`, `Devices`, `Logo`)
  dan semua section + panduan + 404 diubah; galeri `/s/` tetap.
- **2026-10-17** · Claude Opus 5.5 · **Redesain landing page (lebih general)**: fokus fleksibilitas tampilan — hero baru
  ("Satu booth, seribu gaya"), **galeri 41 tema** (filter 12 kategori) & **24 template cetak** (diisi foto contoh CC0,
  filter ukuran) dari render aplikasi asli (`public/showcase/`, `scripts/showcase.py`), **Tiga cara tampil beda**
  (katalog · bikin sendiri · request custom), **Editor web**, cara kerja 6 langkah (layar terbaru), **Jualan** (paket,
  tunai PIN, tiket, diskon, QRIS), **Perangkat** (kamera, printer, kertas), **Dashboard**; perbandingan, cocok untuk, FAQ &
  kontak diperbarui; ProblemSolution & AdminPanel dihapus. Gaya merek Sticker Bomb tetap (latar `paper` netral untuk
  galeri). Perbaikan `StarSticker`: kelas `relative` tidak lagi mengalahkan `absolute` (stiker hero/kontak di tempatnya).
- **2026-10-17** · Claude Opus 5.5 · Template: format **5×7 & 6×8** (media DNP) di editor & filter; tombol **Paket**
  di kartu template (unduh .zip untuk booth offline, `/…/template/[id]/paket`). Panduan "Buat template di aplikasi"
  **disembunyikan** (`hidden`, editor di aplikasi sudah dihapus; video tidak dibuat ulang).
- **2026-10-17** · Claude Opus 5.5 · **Filter ukuran frame** di daftar template admin & pemilik (Strip 2×6 / 4R tegak /
  4R mendatar; `format=` di URL, dipertahankan saat cari). Katalog 24 template cetak bawaan dibuat di service.
- **2026-10-17** · Claude Opus 5.5 · **Admin Template bawaan: kategori di halaman sendiri** — tab Template | Kategori
  (`PageTabs` di `ui.tsx`, `template-tabs.tsx`, halaman `/admin/template/kategori`); dulu tabel kategori menempel di
  bawah daftar template berhalaman. Jumlah template per kategori = tautan ke daftar yang sudah tersaring.
- **2026-10-16** · Claude Opus 5.5 · **Sorot lapisan di kanvas** (seperti Photoshop): kursor di baris panel Lapisan →
  elemennya bergaris biru + label nama di kanvas editor tema (juga saat kursor di atas elemen kanvas; elemen tersembunyi
  ditandai "· tersembunyi"); di editor template, foto/gambar di baris itu bergaris tegas.
- **2026-10-16** · Claude Opus 5.5 · **W3b editor tema** (keputusan pemilik: tema bukan sekadar warna): penggambar Layar
  tunggu dari data `theme-render.tsx` (kartu katalog = gambar landscape + portrait asli), **editor tema** layar penuh
  `theme-editor.tsx` (seret/ubah ukuran/putar + magnet, tab Tambah/Lapisan/Latar/Gaya/Info, panel elemen, urungkan, ⌘S,
  pratinjau Kiosk/Event/GIF, Landscape/Portrait + **Pakai susunan landscape** / Ikuti otomatis), `/admin/tema/[id]`,
  halaman pemilik **`/dashboard/tema`** (+ `[id]`, menu Tema booth: salin tema Sissi & ubah, buat, hapus), dialog Ubah
  tampilan memakai gambar asli. Logika `lib/dash/theme-layout.ts` (`autoPortrait` = acuan aplikasi), font booth
  `lib/dash/booth-fonts.ts`. Tombol unggah paket zip disembunyikan (API tetap). Lint+tsc+build hijau, `check:dev` bersih.
  Revisi pemilik (mode lanjutan): **Tema baru** = `/…/tema/baru` kanvas kosong, belum masuk daftar sampai Simpan (draf
  otomatis di localStorage + dialog "Lanjutkan draf?"); tersimpan tapi belum lengkap = bagian **Draf**. Panel **Aset
  sistem** + daftar periksa & status Draf/Siap; kotak lengkap (`theme-editor-parts.tsx`: bantalan arah bayangan, blur,
  warna beralfa, warna garis, jarak isi, tanpa isi); huruf (miring, jarak, tinggi baris, garis luar, bayangan); ikon
  tombol; kepekatan; kunci & sembunyikan; pilih banyak (Shift, seret area), rata & bagi jarak; salin/potong/tempel antar
  orientasi; zoom; daftar pintasan (`?`).
  Lanjutan: dialog dirender lewat portal (tidak terkurung kartu ber-opacity); tema baru bergaya polos; font "ikut tema"
  (`FontPicker` dengan contoh huruf); tab Gaya dengan pratinjau layar lain. **Mode mudah** (`theme-easy-editor.tsx`,
  logika `lib/dash/theme-easy.ts`): susunan Tengah/Kiri/Foto penuh, latar warna/foto + penggelap, tulisan, logo, 6 gaya
  huruf, palet warna, bentuk tombol, info tambahan; pratinjau landscape + portrait; selalu siap pakai. "Tema baru" →
  pilih mode (`theme-designer.tsx`); pindah ke lanjutan = konfirmasi, tidak bisa kembali.
  Revisi pemilik: warna tulisan diatur sendiri (judul / subjudul terpisah; palet hanya latar & tombol; Foto penuh tidak
  memaksa putih); tombol = 9 template (`EASY_BUTTONS`: Polos, Bulat lembut, Pil, Tegas, Garis, Sticker, 3D, Kaca, Neon).
  **Contoh foto**: 7 model (`STRIP_MODELS`: strip 4/3, sepasang, 4R 4/2 foto, 4R mendatar, polaroid) × isi foto (siluet,
  polos, ikon kamera, wajah ceria, foto sendiri ≤4) — di tab Tambah, panel elemen (bentuk, jumlah foto), & mode mudah.
- **2026-10-11** · Claude Opus 5.5 · **W4 paket & bayar (web)**: halaman pemilik **Paket & harga** (paket, lembar tambahan &
  batas, sakelar cara bayar per booth), **Operator** (tambah, ganti PIN, aktif/nonaktif), **Kode tiket & diskon** (batch
  kode + halaman lihat & cetak kartu kode + CSV + batal; kode diskon persen/rupiah, batas & masa berlaku), **Rekap tunai**
  (per hari/operator/cara bayar); kolom Bayar di Transaksi (operator, kode tiket + masalahnya, diskon, tambah cetak).
- **2026-10-11** · Claude Opus 5.5 · **W3 tema (web)**: halaman admin `/admin/tema` (kartu pratinjau warna, tambah/ubah
  dengan pratinjau langsung, aktif/nonaktif, unggah paket zip, hapus tema non-bawaan), dialog **Ubah tampilan** di
  `/dashboard/booth` (pilih tema + frame sesuai tema/semua/kategori tertentu; paket harian terkunci Default), galeri
  `/s/[code]` memakai warna tema sesi. Komponen `theme-ui.tsx` (pratinjau) & `theme-forms.tsx`, aksi `theme-actions.ts`.
- **2026-10-11** · Claude Opus 5.5 · Editor template: **hijau penanda** — area hijau terang (#00FF00) di JPG/PNG terdeteksi
  saat unggah (`findGreen` di `lib/dash/template.ts`, area kecil diabaikan, tepi kehijauan ikut dibuang), pengguna ditanya
  dulu lalu diubah jadi PNG transparan (`keyGreen`) → deteksi lubang biasa. PNG panduan kini memakai kotak hijau; teks
  Saran gambar & Panduan menyebut cara hijau. Sebelumnya: tab Lapisan, dialog Simpan, notifikasi geser, dll.
- **2026-10-10** · Claude Opus 5.5 · Editor template: **gambar hiasan** (lapisan gambar di atas foto & bingkai: unggah
  terpisah lewat `uploadOwnerAsset/uploadAdminAsset` → `POST …/template-assets`, geser/ukuran proporsional/putar/magnet/
  urungkan, majukan/mundurkan, pratinjau & kartu daftar ikut menampilkan), elemen editor = foto lalu gambar (`El`);
  **panduan langkah demi langkah** (`template-guide.tsx`, otomatis sekali — localStorage `sb-template-guide-v1` — + tombol
  Panduan); unggah gambar latar bisa diurungkan; kartu unggah awal ringkas + unduh panduan ukuran; daftar format rapi.
- **2026-10-10** · Claude Opus 5.5 · Editor template: **layar penuh di desktop** (halaman & kanvas tidak bergulir pada zoom
  ≤ 100%, bingkai pas tinggi layar; panel "Posisi & ukuran" melayang), **tombol Pintasan** di bar atas (dialog) menggantikan
  tab sidebar, **pen tool ala Photoshop** (klik = sudut, klik + seret = lengkung Bézier, klik titik pertama = tutup; edit:
  seret kendali, Alt = patahkan, Alt + seret titik = tarik lengkung, Alt + klik = sudut), seret bebas otomatis dihaluskan,
  tombol Haluskan / Sudut tajam. Slot `custom` kini bisa punya `handles`. Diuji e2e (gambar, edit, simpan + buka ulang, HP).
- **2026-10-10** · Claude Opus 5.5 · **Editor template gaya Canva**: bar atas (nama langsung diketik, urungkan/ulangi, zoom
  50–300% + Ctrl/⌘+roda, pratinjau, simpan dengan daftar "lengkapi dulu"), sidebar ikon **Elemen** (tambah foto 5 bentuk,
  **bentuk sendiri**: klik titik demi titik / seret bebas, urutan foto), **Latar**, **Info**, **Pintasan**; toolbar kontekstual
  (satu foto: bentuk, edit titik, lengkung, lapisan, miring, tengah, urutan, duplikat, hapus · banyak foto: rata 6 arah,
  jarak rata, samakan ukuran, lapisan); pilih banyak (Shift+klik, kotak pilih, ⌘A); pegangan sisi + sudut; **pintasan**
  ⌘Z/⌘⇧Z, ⌘C/⌘V, ⌘D, Delete, panah, ⌘[ ], P, ⌘± ⌘0, ⌘S, ?; edit titik bentuk bebas (klik dua kali). Bagian pendukung dipisah
  ke `template-editor-parts.tsx`. Perbaikan: titik coretan di ref (gerakan cepat tidak hilang), penyederhanaan coretan
  tertutup, klik dua kali saat pointer ditangkap kanvas. Uji e2e (pilih, gambar, edit titik, urungkan, simpan & buka lagi
  bentuk bebas di API baru, HP tanpa luapan), build + `check:dev` bersih.

- **2026-10-10** · Claude Opus 5.5 · Editor template lebih mudah: panel kanan **bertab (Slot foto · Gambar · Info)** dan menempel
  saat digulir (klik slot → tab Slot; titik merah = tab yang perlu diisi; "Sebelum menyimpan" bisa diklik); **toolbar cepat**
  di atas panggung (bentuk, lapisan, duplikat, hapus / tambah slot); garis slot **mengikuti bentuk**; **area lubang asli
  diwarnai** lewat masker CSS dari alpha bingkai (lubang tidak beraturan terlihat jelas); **lapisan slot** (di bawah bingkai
  = lewat lubang, biru · di atas bingkai = seperti stiker, ungu; slot tambahan otomatis di atas); posisi % dipindah ke
  bagian lipat; input file kini menerima JPG/WEBP. Pratinjau mengikuti urutan lapisan.

- **2026-10-10** · Claude Opus 5.5 · Editor template lebih rapi & jelas: panel **Saran gambar bingkai** (ukuran tiap format,
  tips PNG transparan/area aman/4 MB/Canva, tombol unduh **PNG panduan** per format); **magnet** saat geser & ubah
  ukuran slot (tepi/tengah kanvas, garis aman, tepi/tengah & ukuran slot lain; garis bantu merah; Alt = bebas); alat
  **Rapikan** (tengah datar/tegak, samakan ukuran, semua di tengah, jarak rata ↕/↔); sakelar **garis aman** cetak;
  tombol Batal di header dihapus (sudah ada ← Template); **Atur posisi gambar** juga untuk template tersimpan (muat
  gambar dengan CORS + `?cors=1` agar tidak memakai cache non-CORS); warna latar Atur gambar hanya mengisi ruang di luar
  gambar (lubang foto tetap transparan). Catatan: server dev Turbopack sempat menyajikan `globals.css` lama — perubahan
  isi berkas memicu kompilasi ulang.

- **2026-10-10** · Claude Opus 5.5 · Editor template: **gambar tidak pas → dialog konfirmasi** (alasan dalam bahasa sederhana +
  pilih format, "Paling pas" disarankan) → **mode Atur gambar** (seret, zoom slider/roda mouse, Penuhi kotak / Tampilkan
  utuh / Ke tengah, warna bagian kosong, ganti format; bagian terpotong tampil pudar) → Terapkan = dirender ke PNG ukuran
  cetak di browser lalu lubang dideteksi. JPG/WEBP & ukuran Canva bisa dipakai; tombol "Atur posisi gambar" untuk mengatur
  ulang. Teks bantuan kosong & daftar "Sebelum menyimpan". Diuji e2e (Story Canva 1080×1920, JPG persegi, PNG 8 MB, HP).
  **Catatan:** bingkai berupa foto penuh warna bisa tetap > 4 MB sebagai PNG → usul backlog: API menerima JPEG untuk
  bingkai tanpa transparansi.

- **2026-10-10** · Claude Opus 5.5 · **Template bingkai W2b+W2c**: editor template web (unggah PNG, deteksi lubang
  transparan otomatis termasuk bentuk hati/bulat/miring, slot geser/ubah ukuran/putar/bentuk 6 jenis, pratinjau foto
  contoh, validasi format strip 2×6 / 4R tegak / 4R mendatar), daftar template pemilik (Semua/Buatan saya/Bawaan Sissi,
  kategori, cari, sakelar tampil, ubah, hapus) dan admin (template bawaan + kelola kategori). Uji e2e Chrome headless
  (pemilik buat & ubah, admin buat bawaan, bawaan tampil di pemilik, seret/ukuran/putar), `check:dev` bersih, build hijau.

- **2026-10-10** · Claude Opus 5.5 · Logo dashboard diganti **SVG resmi Sissi** dari pemilik; favicon dashboard ikon Sissi
  (kotak putih); tombol Batal/Simpan di dialog kembali ikut bergulir (judul & X tetap). Hijau + `check:dev` bersih.

- **2026-10-10** · Claude Opus 5.5 · Revisi dashboard (masukan pemilik): logo Sissi dari POS (sidebar, header HP,
  halaman masuk); tabel menempel ke tepi kartu (kepala abu, sorot baris, tombol tidak mepet); pagination bernomor
  `‹ 1 2 3 4 5 … 12 13 ›` + "Menampilkan 1–30 dari 376" (HP: "6 / 13"); dialog dengan judul/X & tombol bawah tetap
  (`DialogFooter`); konfirmasi sebelum keluar. Lint + tsc + build hijau, `check:dev` bersih, dicek visual.

- **2026-10-10** · Claude Opus 5.5 · **Dashboard `/admin` & `/dashboard` jadi netral** (update besar v2, tahap W1 —
  `../docs/rencana.md` §7): token netral di `globals.css`, fon Inter khusus dashboard (`src/lib/dash/font.ts`), komponen
  `ui/client/pickers/shell/login/search` + semua halaman panel ditulis ulang gayanya (API komponen tidak berubah). Tombol
  pemicu aksi berbahaya bergaris merah; merah penuh hanya di dialog konfirmasi. Lint + tsc + build hijau; `check:dev`
  36 halaman (1440 & 390) bersih; dicek visual. Data uji lokal: admin `uji-dashboard@sissi.id` dibuat & sandi pemilik
  uji `rani14328@booth.id` diganti (DB dev lokal saja).

- **2026-10-09** · Claude Opus 5.5 · Panduan cara foto: cara stiker dengan mouse (scroll / Shift+scroll).
- **2026-10-09** · Claude Opus 5.5 · Panduan softcopy-harga: langkah harga → "Harga & pembayaran QRIS (segera hadir)"
  (gambar `qris-segera.jpg`; `harga-*.jpg` dihapus), FAQ harga diperbarui. Gambar galeri-sesi & aktifkan-lisensi diperbarui
  (status "Belum selesai", QR menunggu unggah, form aktivasi dilipat, tanpa kolom server); teks langkah lisensi disesuaikan.
- **2026-10-09** · Claude Opus 5.5 · Gambar `cara-foto/terima-kasih.jpg` diperbarui (layar terima kasih kini satu tombol).
- **2026-10-09** · Claude Opus 5.5 · Panduan disesuaikan perubahan aplikasi: hias (tab STIKER, LANJUT CETAK; gambar
  `cara-foto/hias-filter.jpg` & `stiker-cubit.jpg` baru), mode kiosk "segera hadir" (sesi-mode & harga), petunjuk masuk admin.
- **2026-10-09** · Claude Opus 5.5 · Panduan `/panduan/desain-template`: gambar ditangkap ulang (kartu teks bawah kini
  terlipat → "ketuk UBAH", kotak "Impor dari Canva / PNG"), poin teks bawah hanya untuk bingkai bawaan.
- **2026-10-09** · Claude Opus 5.5 · **Panduan baru `/panduan/desain-template`** (#11 "Buat template di aplikasi", tanpa video):
  teks di bawah foto (Enter, rata, font, warna), BUAT DESAIN, latar (bingkai/warna/gambar, geser & perbesar), tulisan & logo
  (aman dari kotak foto), label di layar tamu, simpan, tampil di booth; gambar asli dari aplikasi (capture `11` di
  `fotobox-app/tool/guide_capture_test.dart`) + sampul. Panduan 05 jadi "Impor bingkai dari Canva/Photoshop" (video lama
  tetap) + label & FAQ ke panduan baru; FAQ beranda "bingkai sendiri" diperbarui + tautan panduan.
- **2026-10-09** · Claude Opus 5.5 · **Video YouTube berhenti saat halaman ditinggalkan**: Next 16 menyimpan halaman lama
  tersembunyi (back instan) sehingga iframe tetap memutar suara; `shared/YouTube.tsx` kini mengosongkan iframe saat
  disembunyikan/dilepas lalu kembali ke sampul. Diuji: putar → pindah ke /panduan → back = tanpa iframe, sampul tampil.
  (Pause otomatis saat di-scroll: tidak dikerjakan, keputusan pemilik.)
- **2026-10-09** · Claude Opus 5.5 · **Cek dashboard otomatis** `npm run check:dev` (`scripts/dev-check.mjs`: Chrome headless,
  semua halaman /admin & /dashboard di 1440 & 390 — issue Next, error konsol, luapan, log dev; kredensial dari env).
  **Keamanan web**: header global di `next.config.ts` (CSP tanpa nonce agar halaman tetap statis, frame-ancestors none,
  nosniff, Referrer/Permissions-Policy, HSTS di produksi, tanpa `x-powered-by`); cookie `sb_admin`/`sb_owner` kini berjalur
  `/admin` / `/dashboard` (+`priority: high`; cookie lama jalur `/` dihapus saat masuk/keluar). `/panduan/[slug]` membaca
  `params` di dalam `<Suspense>` (peringatan navigasi instan Next 16). **Panduan admin** `/admin/panduan` (menu baru).
- **2026-10-09** · Claude Opus 5.5 · Ringkasan pemilik: **Jam ramai** (`HourChart`, batang HTML 24 jam, jam tersibuk pink),
  **Bingkai terlaris** & **Filter terlaris** (`FRAME_LABEL`/`FILTER_LABEL` di `format.ts` = teks aplikasi). Galeri online:
  **Unduh semua (zip)** per periode (`/dashboard/unduh/foto` → `/owner/photos.zip`). Dicek 1440/390 + `next dev` 0 issue.
- **2026-10-09** · Claude Opus 5.5 · Dashboard pemilik: **sisa kertas per booth** (`PaperLevel`, kuning ≤30%, pink ≤10%),
  kolom Kertas di admin › Booth; **banner langganan** (tanpa lisensi aktif / habis ≤7 hari, tautan WA) di layout panel.
  Diperiksa juga di `next dev` (0 issue). AGENTS.md: blok aturan agen bawaan `next dev` ikut di-commit.
- **2026-10-09** · Claude Opus 5.5 · **Panduan setelan kamera pro** `/panduan/kamera` (entri baru di `guides.ts`, grup
  Persiapan; sampul buatan sendiri): sambungkan (PC Remote, JPEG), cara paling tajam flash + f/8 + MF (Setting Effect OFF),
  tanpa flash AF-C wajah + setengah shutter otomatis, tes sebelum acara. `video` panduan kini opsional (halaman, kartu,
  JSON-LD menyesuaikan; langkah tanpa gambar tidak menampilkan figure). FAQ beranda: "Bisa pakai kamera mirrorless/DSLR?"
  + tautan ke panduan (`faq.links`). QR di aplikasi (admin Kamera) menuju halaman ini.

- **2026-10-09** · Claude Opus 5.5 · **Dashboard admin Sissi (`/admin`) & pemilik booth (`/dashboard`)** + galeri QR
  `/s/[code]` dipindah dari server Go. Login email+sandi (cookie httpOnly), Server Actions, proxy unduhan CSV/zip,
  grafik SVG tanpa pustaka, dropdown & kalender kustom. Admin: ringkasan, pelanggan (+detail: lisensi, kunci tampil
  sekali + kirim WA, perpanjang/tangguhkan/kunci baru, lepas booth, catat/batal pembayaran), lisensi, pembayaran,
  transaksi, booth, log aktivitas, pengaturan admin. Pemilik: ringkasan (pendapatan, keuntungan & rinciannya, vs periode
  lalu, harian, layout, booth), transaksi, acara (+zip foto), galeri, booth, langganan, pengaturan. Lint + tsc + build
  hijau; uji menyeluruh lokal (API :8090 + data contoh, login form, buat pemilik → lisensi, kalender, CSV/zip) dan cek
  visual 1440 & 390 tanpa luapan. Env Vercel baru: `API_BASE_URL` (…/api/v1).

- **2026-10-08** · Claude Opus 5.5 · **Landing page v1** sesuai Figma "Sissi Booth Landing Page": navbar (menu
  mobile), hero (mockup laptop + kiosk), pita berjalan, masalah→solusi, cara kerja 5 langkah, fitur, dua mode,
  anti-offline, panel admin, perbandingan, paket Harian/Bulanan/Tahunan ("Tanya harga" → WhatsApp), cocok untuk,
  FAQ (`<details>`), kontak (email & WhatsApp), footer. Statis, lint + typecheck + build hijau; dicek visual
  desktop 1440 & mobile 390 (tanpa luapan horizontal).

- **2026-10-08** · Claude Opus 5.5 · FAQ jadi akordeon beranimasi (grid-rows 0fr→1fr, satu terbuka, aria +
  `inert`, hormati reduced-motion); teks "Windows & Android" dihapus dari hero, pita, FAQ, footer, metadata.

- **2026-10-08** · Claude Opus 5.5 · Perbandingan diganti jadi **"Sissi Booth vs booth manual"**: lawan konkret,
  sel berisi teks (centang hanya bila memang bisa, titik abu-abu bila tidak), satu baris seri (cetak strip), baris
  "Bahasa Indonesia & tim lokal" dibuang; mobile jadi kartu per baris. 

- **2026-10-08** · Claude Opus 5.5 · Bagian masalah diganti jadi **"Pernah dapet chat kayak gini?"**: 4 bubble chat
  (tamu, EO, venue, operator) + balasan hijau "Pakai Sissi Booth". Balasan QRIS tidak menyebut rekap pembayaran karena
  panel admin aplikasi belum punya rekap. `CrossMark` dihapus (tak terpakai). 

- **2026-10-08** · Claude Opus 5.5 · **Kurangi pengulangan ("satu topik satu rumah")**: Dua mode dipindah sebelum
  Fitur; Fitur jadi bento (kartu besar layar Hias + 5 kartu berwarna: kamera, layout, cetak, GIF boomerang, bingkai);
  "Softcopy via QR" & "Galeri sesi" keluar dari Fitur; Panel admin 4 aksi konkret; "Anti-offline" → "Tanpa internet";
  FAQ internet & bayar diganti "Bisa coba dulu?" (demo bertanda DEMO) & "Foto disimpan berapa lama?" (30 hari).
  **Bug diperbaiki:** `StickerBox` selalu `bg-white` sehingga warna latar via className kalah → prop `fill`
  (kartu kuning "Sissi Booth" di bagian Tanpa internet kini tampil sesuai Figma).

- **2026-10-08** · Claude Opus 5.5 · **Gaya tulisan**: judul/teks yang terdengar template ditulis ulang (hero,
  Fitur "Bukan cuma jepret", Dua mode, Panel admin, Paket, Kontak "Penasaran? Coba demonya!", metadata); bahasa santai
  konsisten ("nggak"). Kontak & tombol dirapikan untuk layar 360 px (judul fluid, tombol tidak patah baris).

- **2026-10-08** · Claude Opus 5.5 · "Cocok buat siapa aja?" jadi 6 kartu skenario (pil miring + cara pakai + chip
  Mode & Paket). Baris segmen di kartu Dua mode dibuang (rumahnya kini di sini). Rekomendasi paket per segmen =
  usulan, belum data.

- **2026-10-08** · Claude Opus 5.5 · Kartu "Cocok untuk" berwarna (pink/kuning/hijau/biru/oranye/lilac) dengan pil putih; latar section tetap putih. `Section` kini punya tone `lilac/pink/blue` (belum dipakai).

- **2026-10-08** · Claude Opus 5.5 · (ukuran S) **Favicon** monogram "sb", **ikon iOS** 180, **pratinjau tautan**
  1200×630 bergaya Sticker Bomb (judul hero + chip + layar kiosk) lewat `next/og`, statis; meta `twitter:card`.

- **2026-10-08** · Claude Opus 5.5 · Figma "Sissi Booth Landing Page" disinkronkan dengan kode (skrip
  `../desain/figma/landing.js`). Bila mengubah tampilan/teks di kode, perbarui skrip itu juga lalu `./run.sh landing.js`.

- **2026-10-08** · Claude Opus 5.5 · Teks Hias tanpa klaim "kulit halus" (mempercantik dihapus di aplikasi); nomor
  telepon ditulis `085161462806` (kode, Figma landing & slide promosi).

- **2026-10-09** · Claude Opus 5.5 · **Galeri QR di `booth.sissi.id/s/KODE`** (keputusan pemilik): `next.config.ts`
  meneruskan `/s/*` ke server galeri (`GALLERY_ORIGIN`, bawaan `https://apibooth.sissi.id`). Diuji lokal dengan server
  tiruan. Atur `GALLERY_ORIGIN` di Vercel saat server online. Catatan: Vercel Hobby = non-komersial → Pro untuk bisnis.

- **2026-10-09** · Claude Opus 5.5 · (ukuran M, disetujui) **Panduan pengguna `/panduan`** bergaya pusat panduan Loka
  Kasir: 9 panduan tertulis (`/panduan/<slug>`), tiap panduan berisi prasyarat, langkah bernomor dengan tangkapan
  layar aplikasi asli, poin & catatan (tips/info/perhatian), tanya jawab, panduan terkait, daftar langkah lengket
  (desktop), dan video YouTube yang cocok (sampul lokal, iframe youtube-nocookie saat diklik). Teks dari naskah video
  Remotion + deskripsi YouTube. Nav dapat menu "Panduan"; tautan nav kini `/#…`. Lint + tsc + build hijau (semua
  panduan statis); cek visual 1440 & 390. Catatan: slug asing menampilkan halaman 404 tapi status HTTP 200
  (`dynamicParams` tidak boleh dengan `cacheComponents`). Figma landing belum disinkronkan.

- **2026-10-09** · Claude Opus 5.5 · (ukuran XS) **Halaman 404 kustom** `src/app/not-found.tsx` (gaya Sticker Bomb:
  "Yah, fotonya nggak ketemu!", tombol Ke beranda & Buka panduan, strip foto + stiker 404); teks di `notFoundPage`
  (`content.ts`). Menggantikan 404 bawaan Next untuk semua alamat & slug panduan yang tidak ada. Build hijau; cek 1440 & 390.

- **2026-10-09** · Claude Opus 5.5 · (ukuran S) **SEO**: `sitemap.xml` (beranda, /panduan, 9 panduan), `robots.txt`
  (larang /admin, /dashboard, /s/ + tautan sitemap), canonical beranda, JSON-LD (beranda: Organization, WebSite,
  SoftwareApplication, FAQPage; panduan: HowTo + VideoObject dengan tanggal tayang YouTube, BreadcrumbList, FAQPage).
  Build hijau; output diverifikasi (JSON-LD ter-parse). **Pemilik:** verifikasi domain di Google Search Console lalu
  kirim `https://booth.sissi.id/sitemap.xml`.

## Berikutnya

1. Reviu pemilik atas teks (terutama jawaban FAQ) & tampilan.
2. Deploy ke **Vercel** dengan domain **booth.sissi.id** (diputuskan pemilik 2026-10-08; pemilik yang mengonlinekan).

## Backlog
- **Pasang lagi section Cara kerja, Fitur ("Bukan cuma jepret"), dan Jualan ("Cara bayar sesuai booth-mu")** di landing
  setelah tampilan aplikasi final: perbarui tangkapan layar `public/showcase/booth/` lalu tambahkan lagi ke `src/app/page.tsx`
  (komponen & isi masih ada; disembunyikan 2026-10-17 atas keputusan pemilik). Nav "Fitur" ikut dinonaktifkan selama itu.
- Landing: Figma "Sissi Booth Landing Page" belum mengikuti redesain 2026-10-17. Foto contoh template/tema = 4 pose
  buatan AI (Gemini, 2026-10-17); bisa diganti foto tamu/booth asli (dengan izin) bila ada. Gaya landing diputuskan: umum (2026-10-17).

- [ ] Bila admin aplikasi punya rekap pembayaran, tambahkan "rekap ada di admin" ke balasan chat QRIS.

- [ ] Analitik (opsional, butuh keputusan pemilik soal privasi).
- [ ] Tangkapan layar di `public/screens/` dari Figma — perbarui bila desain aplikasi berubah.

## Keputusan terbuka

- Rekomendasi paket per segmen di "Cocok buat siapa aja?" masih usulan Claude — konfirmasi pemilik.

- Retensi galeri 30 hari disebut di FAQ & bagian Tanpa internet — konfirmasi (sama dengan keputusan terbuka di fotobox-service).
- FAQ menawarkan demo (versi demo bertanda "DEMO") — pastikan alur pemberian demo ke calon klien.

- Harga paket = harga perkenalan 2026-10-17 (`plans.prices`). Basic dijual sebelum pembatasan fitur per tingkat ada
  (aplikasi masih memberi fitur Pro ke semua lisensi) — perlu dikerjakan di service + app.
