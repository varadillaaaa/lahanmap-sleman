const SLEMAN_WILAYAH = {
  Mlati: ["Sinduadi", "Sendangadi", "Tlogoadi", "Tirtoadi", "Sumberadi"],
  Depok: ["Condongcatur", "Caturtunggal", "Maguwoharjo"],
  Sleman: ["Tridadi", "Triharjo", "Caturharjo", "Pandowoharjo", "Trimulyo"],
  Gamping: ["Ambarketawang", "Banyuraden", "Nogotirto", "Trihanggo", "Balecatur"],
  Ngaglik: ["Sariharjo", "Sinduharjo", "Minomartani", "Sukoharjo", "Donoharjo"],
  Kalasan: ["Tirtomartani", "Purwomartani", "Selomartani", "Tamanmartani"],
  Seyegan: ["Margokaton", "Margoluwih", "Margodadi", "Margoagung"]
};

const INITIAL_TANAH_DATA = [
  {
    id: "LHN-001",
    judul: "Tanah Strategis di Sinduadi Mlati",
    kecamatan: "Mlati",
    desa: "Sinduadi",
    lokasi: "Jl. Kabupaten Km 7, Sinduadi, Mlati, Sleman",
    harga: 1250000000,
    luasM2: 500,
    sertifikat: "SHM",
    aksesJalan: "Aspal Lebar (Mobil Simpangan)",
    statusKetersediaan: "Tersedia",
    statusModerasi: "Disetujui",
    koordinat: [-7.7435, 110.3582],
    foto: "foto-tanah/lhn-001-mlati.jpg",
    deskripsi: "Tanah pekarangan strategis dengan akses jalan aspal lebar, kontur datar siap bangun, dekat Ring Road Utara dan pusat pendidikan.",
    pemilikId: "USR-001",
    pemilikNama: "Budi Santoso",
    pemilikWhatsapp: "6281234567890",
    pemilikEmail: "budi.santoso@lahanmap.id",
    fasilitas: [
      { ikon: "🛣️", nama: "Jalan Utama", jarak: "1,2 km (±3 mnt)", radiusMeter: 1200 },
      { ikon: "🛒", nama: "Pusat Perbelanjaan", jarak: "2,5 km (±6 mnt)", radiusMeter: 2500 },
      { ikon: "🏫", nama: "Sekolah", jarak: "1,8 km (±5 mnt)", radiusMeter: 1800 },
      { ikon: "🏥", nama: "Rumah Sakit", jarak: "3,0 km (±7 mnt)", radiusMeter: 3000 }
    ]
  },
  {
    id: "LHN-002",
    judul: "Tanah Produktif di Condongcatur Depok",
    kecamatan: "Depok",
    desa: "Condongcatur",
    lokasi: "Jl. Anggajaya, Condongcatur, Depok, Sleman",
    harga: 980000000,
    luasM2: 420,
    sertifikat: "SHM",
    aksesJalan: "Aspal Lebar (Mobil Simpangan)",
    statusKetersediaan: "Tersedia",
    statusModerasi: "Disetujui",
    koordinat: [-7.7568, 110.4021],
    foto: "foto-tanah/lhn-002-depok.jpg",
    deskripsi: "Lokasi hidup di Depok, sangat potensial untuk hunian keluarga, rumah kos eksklusif, maupun investasi properti.",
    pemilikId: "USR-001",
    pemilikNama: "Budi Santoso",
    pemilikWhatsapp: "6281234567890",
    pemilikEmail: "budi.santoso@lahanmap.id",
    fasilitas: [
      { ikon: "🛣️", nama: "Jalan Utama", jarak: "0,8 km (±2 mnt)", radiusMeter: 800 },
      { ikon: "🛒", nama: "Pusat Perbelanjaan", jarak: "1,9 km (±5 mnt)", radiusMeter: 1900 },
      { ikon: "🏫", nama: "Sekolah", jarak: "1,1 km (±3 mnt)", radiusMeter: 1100 },
      { ikon: "🏥", nama: "Rumah Sakit", jarak: "2,4 km (±6 mnt)", radiusMeter: 2400 }
    ]
  },
  {
    id: "LHN-003",
    judul: "Tanah Luas Pinggir Jalur Utama Sleman",
    kecamatan: "Sleman",
    desa: "Tridadi",
    lokasi: "Jl. Magelang Km 11, Tridadi, Sleman",
    harga: 2100000000,
    luasM2: 950,
    sertifikat: "SHM",
    aksesJalan: "Jalan Raya Utama",
    statusKetersediaan: "Tersedia",
    statusModerasi: "Disetujui",
    koordinat: [-7.7164, 110.3545],
    foto: "foto-tanah/lhn-003-sleman.jpg",
    deskripsi: "Bidang tanah luas di pusat Kabupaten Sleman dengan muka lebar dan akses langsung jalan raya utama.",
    pemilikId: "USR-002",
    pemilikNama: "Siti Rahmawati",
    pemilikWhatsapp: "6281398765432",
    pemilikEmail: "siti.rahma@lahanmap.id",
    fasilitas: [
      { ikon: "🛣️", nama: "Jalan Utama", jarak: "0,5 km (±1 mnt)", radiusMeter: 500 },
      { ikon: "🛒", nama: "Pusat Perbelanjaan", jarak: "2,2 km (±6 mnt)", radiusMeter: 2200 },
      { ikon: "🏫", nama: "Sekolah", jarak: "1,4 km (±4 mnt)", radiusMeter: 1400 },
      { ikon: "🏥", nama: "Rumah Sakit", jarak: "2,1 km (±5 mnt)", radiusMeter: 2100 }
    ]
  },
  {
    id: "LHN-004",
    judul: "Kavling Siap Bangun di Sariharjo Ngaglik",
    kecamatan: "Ngaglik",
    desa: "Sariharjo",
    lokasi: "Jl. Palagan Tentara Pelajar Km 8, Sariharjo, Ngaglik",
    harga: 1480000000,
    luasM2: 600,
    sertifikat: "SHGB",
    aksesJalan: "Cor Blok / Paving (Masuk Mobil)",
    statusKetersediaan: "Tersedia",
    statusModerasi: "Menunggu Review",
    koordinat: [-7.7418, 110.3865],
    foto: "foto-tanah/lhn-004-ngaglik.jpg",
    deskripsi: "Kavling asri di koridor utara Sleman, bebas banjir, lingkungan tenang dan nyaman untuk tempat tinggal.",
    pemilikId: "USR-002",
    pemilikNama: "Siti Rahmawati",
    pemilikWhatsapp: "6281398765432",
    pemilikEmail: "siti.rahma@lahanmap.id",
    fasilitas: [
      { ikon: "🛣️", nama: "Jalan Utama", jarak: "1,0 km (±3 mnt)", radiusMeter: 1000 },
      { ikon: "🛒", nama: "Pusat Perbelanjaan", jarak: "2,0 km (±5 mnt)", radiusMeter: 2000 },
      { ikon: "🏫", nama: "Sekolah", jarak: "1,3 km (±4 mnt)", radiusMeter: 1300 },
      { ikon: "🏥", nama: "Rumah Sakit", jarak: "2,6 km (±7 mnt)", radiusMeter: 2600 }
    ]
  }
];

const FASILITAS_SLEMAN_MAP = {
  jalanUtama: [
    {
      nama: "Jl. Magelang (Jalur Utama Sleman)",
      koordinat: [[-7.762, 110.3622], [-7.7481, 110.3629], [-7.7192, 110.3563], [-7.698, 110.349]]
    },
    {
      nama: "Ring Road Utara Sleman",
      koordinat: [[-7.754, 110.342], [-7.7481, 110.3629], [-7.7565, 110.398], [-7.762, 110.415]]
    }
  ],
  pusatPerbelanjaan: [
    { nama: "Sleman City Hall", koordinat: [-7.7192, 110.3563] },
    { nama: "Jogja City Mall", koordinat: [-7.7532, 110.3621] },
    { nama: "Pakuwon Mall Jogja", koordinat: [-7.7586, 110.3991] }
  ],
  sekolah: [
    { nama: "SMAN 1 Sleman", koordinat: [-7.7089, 110.3531] },
    { nama: "SMAN 1 Depok", koordinat: [-7.7675, 110.4112] },
    { nama: "SMPN 1 Mlati", koordinat: [-7.7372, 110.3578] }
  ],
  rumahSakit: [
    { nama: "RSUD Sleman", koordinat: [-7.7048, 110.3502] },
    { nama: "RS Akademik UGM", koordinat: [-7.7429, 110.3506] },
    { nama: "RS JIH Sleman", koordinat: [-7.7574, 110.4038] }
  ],
  fasilitasUmum: [
    { nama: "Kompleks Pemkab Sleman", koordinat: [-7.7155, 110.3556] },
    { nama: "Terminal Jombor", koordinat: [-7.7481, 110.3629] },
    { nama: "Stadion Maguwoharjo", koordinat: [-7.7506, 110.4192] }
  ]
};

const INITIAL_USERS = [
  {
    id: "ADM-001",
    nama: "Administrator LahanMap",
    whatsapp: "628110000001",
    email: "admin@lahanmap.id",
    password: "admin123",
    role: "admin",
    status: "Aktif"
  },
  {
    id: "USR-001",
    nama: "Budi Santoso",
    whatsapp: "6281234567890",
    email: "budi.santoso@lahanmap.id",
    password: "penjual123",
    role: "penjual",
    status: "Aktif"
  },
  {
    id: "USR-002",
    nama: "Siti Rahmawati",
    whatsapp: "6281398765432",
    email: "siti.rahma@lahanmap.id",
    password: "penjual123",
    role: "penjual",
    status: "Aktif"
  }
];

const INITIAL_ACTIVITIES = [
  {
    waktu: "Hari ini, 09:30",
    tipe: "Konsultasi Pembeli",
    pesan: "Andi Pratama menanyakan ketersediaan 'Tanah Strategis di Sinduadi Mlati'."
  },
  {
    waktu: "Hari ini, 08:15",
    tipe: "Listing Baru",
    pesan: "Siti Rahmawati mengajukan iklan 'Kavling Siap Bangun di Sariharjo Ngaglik' (Menunggu Review)."
  }
];

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}
