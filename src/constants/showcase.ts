/**
 * Galeri tema booth & template cetak di landing page. DIBUAT OTOMATIS oleh `scripts/showcase.py`
 * (gambar = render aplikasi booth di `public/showcase/`). Jangan diubah manual — jalankan ulang skripnya.
 */

export type ShowcaseCategory = { slug: string; name: string };
export type ShowcaseTheme = { slug: string; name: string; category: string; description: string };
export type ShowcaseTemplate = { id: string; name: string; format: string; photos: number; category: string };

export const showcaseCategories: ShowcaseCategory[] = [
  {
    "slug": "umum",
    "name": "Umum"
  },
  {
    "slug": "wedding",
    "name": "Wedding"
  },
  {
    "slug": "ulang-tahun",
    "name": "Ulang tahun"
  },
  {
    "slug": "wisuda",
    "name": "Wisuda"
  },
  {
    "slug": "corporate",
    "name": "Corporate"
  },
  {
    "slug": "pesta",
    "name": "Pesta Malam"
  },
  {
    "slug": "imut",
    "name": "Imut & Lucu"
  },
  {
    "slug": "retro",
    "name": "Retro"
  },
  {
    "slug": "koboi",
    "name": "Koboi"
  },
  {
    "slug": "koran",
    "name": "Koran"
  },
  {
    "slug": "lebaran",
    "name": "Lebaran"
  },
  {
    "slug": "natal-tahun-baru",
    "name": "Natal & Tahun Baru"
  }
];

export const showcaseThemes: ShowcaseTheme[] = [
  {
    "slug": "general",
    "name": "General",
    "category": "umum",
    "description": "Bersih & netral, cocok untuk acara apa pun."
  },
  {
    "slug": "komik-pop",
    "name": "Komik Pop",
    "category": "umum",
    "description": "Pop art kuning-pink, titik halftone & sinar."
  },
  {
    "slug": "mono-minimal",
    "name": "Mono Minimal",
    "category": "umum",
    "description": "Hitam-krem bersih ala galeri."
  },
  {
    "slug": "pastel-pop",
    "name": "Pastel Pop",
    "category": "umum",
    "description": "Pastel lembut + konfeti — ramah untuk acara apa pun."
  },
  {
    "slug": "default",
    "name": "Simple",
    "category": "umum",
    "description": "Bersih & netral, satu warna aksen yang bisa diganti per booth."
  },
  {
    "slug": "sticker-bomb",
    "name": "Sticker Bomb",
    "category": "umum",
    "description": "Kuning ceria, garis tebal & bayangan keras — gaya awal Sissi Booth."
  },
  {
    "slug": "garden-blush",
    "name": "Garden Blush",
    "category": "wedding",
    "description": "Taman bunga blush & daun sage, lembut dan romantis."
  },
  {
    "slug": "navy-emas",
    "name": "Navy & Emas",
    "category": "wedding",
    "description": "Biru malam berkilau emas untuk resepsi malam."
  },
  {
    "slug": "sage-elegan",
    "name": "Sage Elegan",
    "category": "wedding",
    "description": "Hijau sage + gerbang emas, rapi & mewah."
  },
  {
    "slug": "wedding",
    "name": "Wedding",
    "category": "wedding",
    "description": "Lembut & elegan untuk pernikahan dan lamaran."
  },
  {
    "slug": "balon-ceria",
    "name": "Balon Ceria",
    "category": "ulang-tahun",
    "description": "Langit biru, balon & konfeti pesta."
  },
  {
    "slug": "kue-pink",
    "name": "Kue Pink",
    "category": "ulang-tahun",
    "description": "Pink manis dengan garis & konfeti, seperti kue tart."
  },
  {
    "slug": "meses-pelangi",
    "name": "Meses Pelangi",
    "category": "ulang-tahun",
    "description": "Mint segar penuh meses warna-warni."
  },
  {
    "slug": "toga-navy",
    "name": "Toga Navy",
    "category": "wisuda",
    "description": "Navy klasik dengan konfeti emas & toga."
  },
  {
    "slug": "wisuda-ceria",
    "name": "Wisuda Ceria",
    "category": "wisuda",
    "description": "Kuning cerah penuh konfeti untuk wisuda TK–SMA."
  },
  {
    "slug": "wisuda-maroon",
    "name": "Wisuda Maroon",
    "category": "wisuda",
    "description": "Merah marun anggun dengan kilau emas."
  },
  {
    "slug": "korporat-biru",
    "name": "Korporat Biru",
    "category": "corporate",
    "description": "Biru bersih profesional untuk acara kantor."
  },
  {
    "slug": "korporat-gelap",
    "name": "Korporat Gelap",
    "category": "corporate",
    "description": "Arang gelap dengan aksen toska."
  },
  {
    "slug": "korporat-hijau",
    "name": "Korporat Hijau",
    "category": "corporate",
    "description": "Putih segar dengan lingkaran hijau emerald."
  },
  {
    "slug": "club-laser",
    "name": "Club Laser",
    "category": "pesta",
    "description": "Sinar laser hijau-magenta ala klub malam."
  },
  {
    "slug": "glitter-ungu",
    "name": "Glitter Ungu",
    "category": "pesta",
    "description": "Ungu berkilau dengan bokeh glitter."
  },
  {
    "slug": "neon-party",
    "name": "Neon Party",
    "category": "pesta",
    "description": "Garis neon pink-toska di ruang gelap."
  },
  {
    "slug": "awan-permen",
    "name": "Awan Permen",
    "category": "imut",
    "description": "Langit gulali pink-lila dengan pelangi & awan tersenyum."
  },
  {
    "slug": "kawaii-pink",
    "name": "Kawaii Pink",
    "category": "imut",
    "description": "Pink manis penuh karakter imut: awan, hati, bintang, kelinci & beruang."
  },
  {
    "slug": "diner-50",
    "name": "Diner 50-an",
    "category": "retro",
    "description": "Lantai kotak-kotak, merah ceri & toska."
  },
  {
    "slug": "disco-70",
    "name": "Disco 70",
    "category": "retro",
    "description": "Sinar matahari 70-an oranye-cokelat."
  },
  {
    "slug": "retro",
    "name": "Retro",
    "category": "retro",
    "description": "Nuansa 70–80an: warna hangat, huruf bulat, motif garis."
  },
  {
    "slug": "vaporwave",
    "name": "Vaporwave",
    "category": "retro",
    "description": "Matahari neon & grid 80-an."
  },
  {
    "slug": "koboi",
    "name": "Koboi",
    "category": "koboi",
    "description": "Gaya wild west: kulit, kayu, poster buronan."
  },
  {
    "slug": "rodeo-denim",
    "name": "Rodeo Denim",
    "category": "koboi",
    "description": "Denim biru, aksen merah bandana."
  },
  {
    "slug": "saloon-kayu",
    "name": "Saloon Kayu",
    "category": "koboi",
    "description": "Dinding kayu saloon dengan papan WANTED."
  },
  {
    "slug": "senja-gurun",
    "name": "Senja Gurun",
    "category": "koboi",
    "description": "Matahari terbenam di padang gurun."
  },
  {
    "slug": "koran",
    "name": "Koran",
    "category": "koran",
    "description": "Hitam putih ala surat kabar, judul besar."
  },
  {
    "slug": "koran-jadul",
    "name": "Koran Jadul",
    "category": "koran",
    "description": "Kertas sepia tua, huruf klasik."
  },
  {
    "slug": "majalah-mode",
    "name": "Majalah Mode",
    "category": "koran",
    "description": "Sampul majalah fesyen: judul raksasa & coral cerah."
  },
  {
    "slug": "tabloid-merah",
    "name": "Tabloid Merah",
    "category": "koran",
    "description": "Tabloid gosip: merah, titik halftone, judul heboh."
  },
  {
    "slug": "ketupat-hijau",
    "name": "Ketupat Hijau",
    "category": "lebaran",
    "description": "Hijau zamrud, motif geometris & ketupat."
  },
  {
    "slug": "lebaran-pastel",
    "name": "Lebaran Pastel",
    "category": "lebaran",
    "description": "Mint & peach lembut dengan pola geometris."
  },
  {
    "slug": "lentera-malam",
    "name": "Lentera Malam",
    "category": "lebaran",
    "description": "Malam takbiran: lentera, bulan sabit, bintang."
  },
  {
    "slug": "champagne-emas",
    "name": "Champagne Emas",
    "category": "natal-tahun-baru",
    "description": "Hitam elegan dengan bokeh emas."
  },
  {
    "slug": "kembang-api",
    "name": "Kembang Api",
    "category": "natal-tahun-baru",
    "description": "Langit malam penuh kembang api tahun baru."
  },
  {
    "slug": "natal-salju",
    "name": "Natal Salju",
    "category": "natal-tahun-baru",
    "description": "Merah Natal dengan salju turun."
  }
];

export const showcaseTemplates: ShowcaseTemplate[] = [
  {
    "id": "01a14749-3531-78be-aac3-9bc2f17f8da9",
    "name": "Konfeti Ceria",
    "format": "4R",
    "photos": 4,
    "category": "umum"
  },
  {
    "id": "01a14749-308c-75ef-b47d-53dfeac936f3",
    "name": "Pita Warna",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "umum"
  },
  {
    "id": "01a14749-39f4-7320-977d-483fcfbf84e3",
    "name": "Mawar Putih",
    "format": "4R",
    "photos": 1,
    "category": "wedding"
  },
  {
    "id": "01a14749-372c-708c-8538-b544f257e458",
    "name": "Mawar Blush",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "wedding"
  },
  {
    "id": "01a14749-3f38-71ec-9342-5e24827cdfc9",
    "name": "Balon Langit",
    "format": "4R",
    "photos": 4,
    "category": "ulang-tahun"
  },
  {
    "id": "01a14749-3b94-7708-a84c-f9baa5654951",
    "name": "Balon Warna",
    "format": "Strip 2×6",
    "photos": 3,
    "category": "ulang-tahun"
  },
  {
    "id": "01a14749-569f-7d1b-9f9a-80b877ef7d86",
    "name": "Wisuda Navy",
    "format": "4R",
    "photos": 4,
    "category": "wisuda"
  },
  {
    "id": "01a14749-52bc-737e-afc8-482f7306aa60",
    "name": "Lempar Toga",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "wisuda"
  },
  {
    "id": "01a14749-511a-7de6-84e4-f89cddaba431",
    "name": "Gradasi Ungu",
    "format": "4R",
    "photos": 4,
    "category": "corporate"
  },
  {
    "id": "01a14749-4e13-7065-adb1-8627579e1013",
    "name": "Biru Profesional",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "corporate"
  },
  {
    "id": "01a14749-67ff-7ad5-98d7-c2ea3b358b64",
    "name": "Bokeh Emas",
    "format": "4R",
    "photos": 1,
    "category": "pesta"
  },
  {
    "id": "01a14749-63c1-7055-96f6-1f5953c319ae",
    "name": "Bokeh Warna",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "pesta"
  },
  {
    "id": "01a14749-6cd6-7795-977f-311a00786117",
    "name": "Langit Pink",
    "format": "4R",
    "photos": 4,
    "category": "imut"
  },
  {
    "id": "01a14749-69bd-71ec-8926-0aa25a0f78d9",
    "name": "Awan Pink",
    "format": "Strip 2×6",
    "photos": 3,
    "category": "imut"
  },
  {
    "id": "01a14749-4373-74c6-9bd8-9ebb40ba6867",
    "name": "Bunga Oranye",
    "format": "4R",
    "photos": 4,
    "category": "retro"
  },
  {
    "id": "01a14749-4039-721e-945a-e38544e5f2cb",
    "name": "Wallpaper 70-an",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "retro"
  },
  {
    "id": "01a14749-4843-734f-a9dd-8cdbc4db33e5",
    "name": "Bukit Pasir",
    "format": "4R",
    "photos": 1,
    "category": "koboi"
  },
  {
    "id": "01a14749-44df-75bc-98fa-92fd1f168a06",
    "name": "Senja Gurun",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "koboi"
  },
  {
    "id": "01a14749-4cac-748f-b95b-639befcf8b51",
    "name": "Halaman Depan",
    "format": "4R",
    "photos": 1,
    "category": "koran"
  },
  {
    "id": "01a14749-4999-7445-9927-4d06145dfdab",
    "name": "Koran Tua",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "koran"
  },
  {
    "id": "01a14749-5bf5-7032-a7c7-2d299bd9e3c2",
    "name": "Malam Takbiran",
    "format": "4R",
    "photos": 4,
    "category": "lebaran"
  },
  {
    "id": "01a14749-5833-7ed4-824b-b65c31746cdc",
    "name": "Bulan Senja",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "lebaran"
  },
  {
    "id": "01a14749-623a-7c77-997b-e1889b2c45ba",
    "name": "Lampu Natal",
    "format": "4R",
    "photos": 4,
    "category": "natal-tahun-baru"
  },
  {
    "id": "01a14749-5e07-794a-8c30-9606a7c0c91d",
    "name": "Ornamen Merah",
    "format": "Strip 2×6",
    "photos": 4,
    "category": "natal-tahun-baru"
  }
];
