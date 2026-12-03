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
const AppController = {
  tanahList: [...INITIAL_TANAH_DATA],
  users: [...INITIAL_USERS],
  activities: [...INITIAL_ACTIVITIES],
  currentUser: null,
  selectedAnalysisId: INITIAL_TANAH_DATA[0].id,

  init() {
    this.isiDropdownWilayah();

    if (typeof L !== "undefined") {
      MapController.initAll((lat, lng) => {
        const latInput = document.getElementById("addLat");
        const lngInput = document.getElementById("addLng");
        if (latInput) latInput.value = lat.toFixed(5);
        if (lngInput) lngInput.value = lng.toFixed(5);
      });
    }

    this.bindEvents();
    this.refreshSemuaTampilan();
  },

  getApprovedTanah() {
    return this.tanahList.filter((t) => t.statusModerasi === "Disetujui");
  },

  refreshSemuaTampilan() {
    const approved = this.getApprovedTanah();
    const statTotal = document.getElementById("statTotalLahan");
    if (statTotal) statTotal.textContent = approved.length;

    UIRender.renderRekomendasi(approved);
    this.terapkanFilterCari();
    this.terapkanFilterPeta();
    this.perbaruiAnalisis(this.selectedAnalysisId);
    this.isiDropdownKonsultasi();
    this.updateNavbarAuth();

    if (this.currentUser?.role === "penjual") this.renderDashboardPenjual();
    if (this.currentUser?.role === "admin") this.renderDashboardAdmin();
  },

  isiDropdownWilayah() {
    const kecamatanNames = Object.keys(SLEMAN_WILAYAH);

    const filterKec = document.getElementById("filterKecamatan");
    const filterDesa = document.getElementById("filterDesa");
    if (filterKec && filterDesa) {
      kecamatanNames.forEach((kec) => filterKec.add(new Option(kec, kec)));
      filterKec.addEventListener("change", () => {
        filterDesa.innerHTML = `<option value="">Semua Desa</option>`;
        (SLEMAN_WILAYAH[filterKec.value] || []).forEach((d) => filterDesa.add(new Option(d, d)));
      });
    }

    const petaKec = document.getElementById("petaKecamatan");
    if (petaKec) {
      kecamatanNames.forEach((kec) => petaKec.add(new Option(kec, kec)));
    }

    const addKec = document.getElementById("addKecamatan");
    const addDesa = document.getElementById("addDesa");
    if (addKec && addDesa) {
      kecamatanNames.forEach((kec) => addKec.add(new Option(kec, kec)));
      const updateAddDesa = () => {
        addDesa.innerHTML = "";
        (SLEMAN_WILAYAH[addKec.value] || []).forEach((d) => addDesa.add(new Option(d, d)));
      };
      addKec.addEventListener("change", updateAddDesa);
      updateAddDesa();
    }
  },

  navigasiKe(pageName) {
    document.querySelectorAll(".page").forEach((sec) => sec.classList.remove("active"));
    const targetSec = document.getElementById(`page-${pageName}`);
    if (targetSec) targetSec.classList.add("active");

    document.querySelectorAll(".nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    const navLinks = document.getElementById("navLinks");
    if (navLinks) navLinks.classList.remove("open");

    if (typeof L !== "undefined") {
      if (pageName === "cari-tanah") MapController.refreshSize("cari");
      if (pageName === "peta-tanah") MapController.refreshSize("utama");
      if (pageName === "analisis-lokasi") MapController.refreshSize("analisis");
      if (pageName === "dashboard-penjual") MapController.refreshSize("picker");
    }

    if (pageName === "dashboard-penjual") this.renderDashboardPenjual();
    if (pageName === "dashboard-admin") this.renderDashboardAdmin();

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  terapkanFilterCari() {
    const kec = document.getElementById("filterKecamatan")?.value || "";
    const desa = document.getElementById("filterDesa")?.value || "";
    const hargaMin = Number(document.getElementById("filterHargaMin")?.value || 0);
    const hargaMax = Number(document.getElementById("filterHargaMax")?.value || 0);
    const luasMin = Number(document.getElementById("filterLuasMin")?.value || 0);
    const sert = document.getElementById("filterSertifikat")?.value || "";
    const akses = document.getElementById("filterAksesJalan")?.value || "";
    const keyword = (document.getElementById("filterLokasiKeyword")?.value || "").trim().toLowerCase();
    const sortBy = document.getElementById("sortTanah")?.value || "terbaru";

    let hasil = this.getApprovedTanah().filter((item) => {
      return (
        (!kec || item.kecamatan === kec) &&
        (!desa || item.desa === desa) &&
        (!hargaMin || item.harga >= hargaMin) &&
        (!hargaMax || item.harga <= hargaMax) &&
        item.luasM2 >= luasMin &&
        (!sert || item.sertifikat === sert) &&
        (!akses || item.aksesJalan === akses) &&
        (!keyword ||
          item.judul.toLowerCase().includes(keyword) ||
          item.lokasi.toLowerCase().includes(keyword) ||
          item.desa.toLowerCase().includes(keyword) ||
          item.kecamatan.toLowerCase().includes(keyword))
      );
    });

    if (sortBy === "harga-asc") hasil.sort((a, b) => a.harga - b.harga);
    if (sortBy === "harga-desc") hasil.sort((a, b) => b.harga - a.harga);
    if (sortBy === "luas-desc") hasil.sort((a, b) => b.luasM2 - a.luasM2);

    UIRender.renderHasilCari(hasil);
    if (typeof L !== "undefined") MapController.plotTanahMarkers("cari", hasil);
  },

  terapkanFilterPeta() {
    const kec = document.getElementById("petaKecamatan")?.value || "";
    const sert = document.getElementById("petaSertifikat")?.value || "";

    const hasil = this.getApprovedTanah().filter(
      (item) => (!kec || item.kecamatan === kec) && (!sert || item.sertifikat === sert)
    );

    const infoEl = document.getElementById("petaTotalInfo");
    if (infoEl) infoEl.textContent = `Menampilkan ${hasil.length} titik tanah dijual di Sleman`;
    if (typeof L !== "undefined") MapController.plotTanahMarkers("utama", hasil);
  },

  bukaDetailTanah(id) {
    const item = this.tanahList.find((d) => d.id === id);
    if (!item) return;
    UIRender.renderDetailTanahPage(item);
    this.navigasiKe("detail-tanah");
  },

  perbaruiAnalisis(id) {
    const approved = this.getApprovedTanah();
    const item = approved.find((d) => d.id === id) || approved[0];
    if (!item) return;
    this.selectedAnalysisId = item.id;
    UIRender.renderAnalisisOptions(approved, item.id);
    UIRender.renderAnalisisDetail(item);
    if (typeof L !== "undefined") MapController.plotAnalysisRadius(item);
  },

  bukaAnalisisTanah(id) {
    this.perbaruiAnalisis(id);
    this.navigasiKe("analisis-lokasi");
  },

  isiDropdownKonsultasi() {
    const selectEl = document.getElementById("konsultasiPilihTanah");
    if (!selectEl) return;
    const approved = this.getApprovedTanah();
    selectEl.innerHTML = "";
    approved.forEach((item) => {
      selectEl.add(new Option(`${item.judul} (${item.kecamatan})`, item.id));
    });
    if (approved.length > 0) this.updatePanelKonsultasi(approved[0].id);
  },

  updatePanelKonsultasi(id, topik = "ketersediaan") {
    const item = this.tanahList.find((d) => d.id === id);
    if (!item) return;

    const box = document.getElementById("konsultasiOwnerBox");
    if (box) {
      box.innerHTML = `
        <strong>${item.pemilikNama}</strong> (Pemilik)<br/>
        <span class="land-meta">Listing: ${item.judul} — ${formatRupiah(item.harga)}</span><br/>
        <span class="land-meta">Status: <strong>${item.statusKetersediaan}</strong> • WhatsApp: +${item.pemilikWhatsapp}</span>
      `;
    }

    const pesanMap = {
      ketersediaan: `Halo ${item.pemilikNama}, saya ingin menanyakan status ketersediaan "${item.judul}" di LahanMap.`,
      informasi: `Halo ${item.pemilikNama}, saya ingin meminta informasi tambahan mengenai "${item.judul}" (${item.lokasi}).`,
      survei: `Halo ${item.pemilikNama}, saya tertarik menjadwalkan survei lokasi untuk "${item.judul}".`
    };

    const waBtn = document.getElementById("btnDirectWhatsApp");
    if (waBtn) {
      waBtn.href = `https://wa.me/${item.pemilikWhatsapp}?text=${encodeURIComponent(
        pesanMap[topik] || pesanMap.ketersediaan
      )}`;
    }
  },

  bukaKonsultasiTanah(id) {
    const selectEl = document.getElementById("konsultasiPilihTanah");
    if (selectEl) selectEl.value = id;
    this.updatePanelKonsultasi(id);
    this.navigasiKe("kontak-konsultasi");
  },

  updateNavbarAuth() {
    const area = document.getElementById("navAuthArea");
    if (!area) return;

    if (!this.currentUser) {
      area.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" data-page="auth-login">Login</button>
        <button type="button" class="btn btn-primary btn-sm" data-page="auth-register">Daftar Penjual</button>
      `;
      return;
    }

    const dashPage = this.currentUser.role === "admin" ? "dashboard-admin" : "dashboard-penjual";
    const dashLabel = this.currentUser.role === "admin" ? "Dashboard Admin" : "Dashboard Penjual";

    area.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" data-page="${dashPage}">${dashLabel}</button>
      <button type="button" class="btn btn-outline btn-sm" id="navBtnLogout">Logout</button>
    `;

    document.getElementById("navBtnLogout")?.addEventListener("click", () => {
      this.currentUser = null;
      this.updateNavbarAuth();
      this.navigasiKe("beranda");
    });
  },

  renderDashboardPenjual() {
    if (!this.currentUser) return;
    document.getElementById("sellerWelcomeTitle").textContent = `Halo, ${this.currentUser.nama}!`;

    const myLands = this.tanahList.filter((t) => t.pemilikId === this.currentUser.id);
    document.getElementById("sellerStatTotal").textContent = myLands.length;
    document.getElementById("sellerStatApproved").textContent = myLands.filter((t) => t.statusModerasi === "Disetujui").length;
    document.getElementById("sellerStatPending").textContent = myLands.filter((t) => t.statusModerasi === "Menunggu Review").length;

    const tbody = document.getElementById("sellerListingTableBody");
    tbody.innerHTML = myLands
      .map((item) => {
        const badgeClass =
          item.statusModerasi === "Disetujui"
            ? "badge-green"
            : item.statusModerasi === "Ditolak"
            ? "badge-red"
            : "badge-amber";

        return `
          <tr>
            <td><strong>${item.judul}</strong><br/><small>${item.desa}, ${item.kecamatan} (${item.sertifikat})</small></td>
            <td>${formatRupiah(item.harga)}<br/><small>${item.luasM2} m²</small></td>
            <td><span class="badge ${badgeClass}">${item.statusModerasi}</span></td>
            <td>${item.statusKetersediaan}</td>
            <td class="action-stack">
              <button type="button" class="btn btn-outline btn-sm" data-toggle-avail="${item.id}">
                Ubah (${item.statusKetersediaan === "Tersedia" ? "Terjual" : "Tersedia"})
              </button>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-toggle-avail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = this.tanahList.find((t) => t.id === btn.dataset.toggleAvail);
        if (target) {
          target.statusKetersediaan = target.statusKetersediaan === "Tersedia" ? "Terjual" : "Tersedia";
          this.refreshSemuaTampilan();
        }
      });
    });
  },

  renderDashboardAdmin() {
    const sellers = this.users.filter((u) => u.role === "penjual");
    document.getElementById("adminStatListing").textContent = this.tanahList.length;
    document.getElementById("adminStatPending").textContent = this.tanahList.filter((t) => t.statusModerasi === "Menunggu Review").length;
    document.getElementById("adminStatSellers").textContent = sellers.length;
    document.getElementById("adminStatLogs").textContent = this.activities.length;

    const listingBody = document.getElementById("adminListingTableBody");
    listingBody.innerHTML = this.tanahList
      .map((item) => {
        const badgeClass =
          item.statusModerasi === "Disetujui"
            ? "badge-green"
            : item.statusModerasi === "Ditolak"
            ? "badge-red"
            : "badge-amber";

        return `
          <tr>
            <td><strong>${item.id}</strong> — ${item.judul}</td>
            <td>Desa ${item.desa}, ${item.kecamatan}<br/><small>Sertifikat: ${item.sertifikat}</small></td>
            <td>${formatRupiah(item.harga)}<br/><small>${item.luasM2} m²</small></td>
            <td>${item.pemilikNama}</td>
            <td><span class="badge ${badgeClass}">${item.statusModerasi}</span></td>
            <td class="action-stack">
              <button type="button" class="btn btn-primary btn-sm" data-approve-id="${item.id}">Setujui</button>
              <button type="button" class="btn btn-danger btn-sm" data-reject-id="${item.id}">Tolak</button>
            </td>
          </tr>
        `;
      })
      .join("");

    listingBody.querySelectorAll("[data-approve-id]").forEach((btn) => {
      btn.addListener("click", () => {
        const item = this.tanahList.find((t) => t.id === btn.dataset.approveId);
        if (item) {
          item.statusModerasi = "Disetujui";
          this.activities.unshift({
            waktu: "Baru saja",
            tipe: "Moderasi Admin",
            pesan: `Admin menyetujui iklan "${item.judul}".`
          });
          this.refreshSemuaTampilan();
        }
      });
    });

    listingBody.querySelectorAll("[data-reject-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = this.tanahList.find((t) => t.id === btn.dataset.rejectId);
        if (item) {
          item.statusModerasi = "Ditolak";
          this.activities.unshift({
            waktu: "Baru saja",
            tipe: "Moderasi Admin",
            pesan: `Admin menolak iklan "${item.judul}".`
          });
          this.refreshSemuaTampilan();
        }
      });
    });

    const sellerBody = document.getElementById("adminSellerTableBody");
    sellerBody.innerHTML = sellers
      .map(
        (u) => `
        <tr>
          <td><strong>${u.nama}</strong></td>
          <td>${u.email}<br/><small>+${u.whatsapp}</small></td>
          <td><span class="badge ${u.status === "Aktif" ? "badge-green" : "badge-red"}">${u.status}</span></td>
          <td>
            <button type="button" class="btn btn-outline btn-sm" data-toggle-user="${u.id}">
              ${u.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
            </button>
          </td>
        </tr>
      `
      )
      .join("");

    sellerBody.querySelectorAll("[data-toggle-user]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const u = this.users.find((x) => x.id === btn.dataset.toggleUser);
        if (u) {
          u.status = u.status === "Aktif" ? "Nonaktif" : "Aktif";
          this.renderDashboardAdmin();
        }
      });
    });

    document.getElementById("adminActivityList").innerHTML = this.activities
      .map(
        (act) => `
        <div class="activity-item">
          <strong>[${act.tipe}]</strong> <span class="muted">(${act.waktu})</span><br/>
          <span>${act.pesan}</span>
        </div>
      `
      )
      .join("");
  },

  bindEvents() {
    // Delegasi klik global untuk seluruh elemen [data-page]
    document.addEventListener("click", (e) => {
      const pageTrigger = e.target.closest("[data-page]");
      if (pageTrigger) {
        e.preventDefault();
        this.navigasiKe(pageTrigger.dataset.page);
      }
    });

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("navLinks")?.classList.toggle("open");
    });

    document.getElementById("heroSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const kw = document.getElementById("heroSearchInput")?.value || "";
      const targetKw = document.getElementById("filterLokasiKeyword");
      if (targetKw) targetKw.value = kw;
      this.terapkanFilterCari();
      this.navigasiKe("cari-tanah");
    });

    document.querySelectorAll("#quickDistricts .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const kec = chip.dataset.kecamatan;
        const filterKec = document.getElementById("filterKecamatan");
        if (filterKec) {
          filterKec.value = kec;
          filterKec.dispatchEvent(new Event("change"));
        }
        this.terapkanFilterCari();
        this.navigasiKe("cari-tanah");
      });
    });

    const goPasangIklan = () => {
      if (this.currentUser?.role === "penjual") {
        this.navigasiKe("dashboard-penjual");
      } else {
        this.navigasiKe("auth-register");
      }
    };
    document.getElementById("btnHeroPasangIklan")?.addEventListener("click", goPasangIklan);
    document.getElementById("btnBannerPasangIklan")?.addEventListener("click", goPasangIklan);

    document.getElementById("btnTerapkanCari")?.addEventListener("click", () => this.terapkanFilterCari());
    document.getElementById("sortTanah")?.addEventListener("change", () => this.terapkanFilterCari());
    document.getElementById("btnResetCari")?.addEventListener("click", () => {
      [
        "filterKecamatan",
        "filterDesa",
        "filterHargaMin",
        "filterHargaMax",
        "filterLuasMin",
        "filterSertifikat",
        "filterAksesJalan",
        "filterLokasiKeyword"
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      this.terapkanFilterCari();
    });

    document.getElementById("btnTerapkanPeta")?.addEventListener("click", () => this.terapkanFilterPeta());
    const layerCheckMap = {
      chkLayerTanah: "utamaTanah",
      chkLayerJalan: "utamaJalan",
      chkLayerMall: "utamaMall",
      chkLayerSekolah: "utamaSekolah",
      chkLayerRS: "utamaRS",
      chkLayerFasum: "utamaFasum"
    };
    Object.entries(layerCheckMap).forEach(([chkId, layerKey]) => {
      document.getElementById(chkId)?.addEventListener("change", (e) => {
        if (typeof L !== "undefined") MapController.toggleUtamaLayer(layerKey, e.target.checked);
      });
    });

    document.querySelectorAll(".layer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.targetMap;
        const layer = btn.dataset.layer;
        document
          .querySelectorAll(`.layer-btn[data-target-map="${target}"]`)
          .forEach((b) => b.classList.toggle("active", b === btn));
        if (typeof L !== "undefined") MapController.setTileMode(target, layer);
      });
    });

    document.getElementById("pilihTanahAnalisis")?.addEventListener("change", (e) => {
      this.perbaruiAnalisis(e.target.value);
    });

    document.getElementById("konsultasiPilihTanah")?.addEventListener("change", (e) => {
      this.updatePanelKonsultasi(e.target.value);
    });
    document.querySelectorAll("[data-wa-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = document.getElementById("konsultasiPilihTanah")?.value;
        if (id) this.updatePanelKonsultasi(id, btn.dataset.waTopic);
      });
    });
    document.getElementById("formKonsultasiInternal")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("konsultasiNama").value;
      const jenis = document.getElementById("konsultasiJenis").value;
      const tanahId = document.getElementById("konsultasiPilihTanah").value;
      const tanah = this.tanahList.find((t) => t.id === tanahId);

      this.activities.unshift({
        waktu: "Baru saja",
        tipe: "Pertanyaan Internal",
        pesan: `${nama} (${jenis}) pada listing "${tanah?.judul || "-"}".`
      });

      const fb = document.getElementById("konsultasiFeedback");
      fb.style.display = "block";
      fb.textContent = "Pertanyaan Anda berhasil dikirim! Tim LahanMap dan pemilik tanah akan segera menindaklanjuti.";
      e.target.reset();
    });

    document.getElementById("formLogin")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pass = document.getElementById("loginPassword").value;
      const user = this.users.find((u) => u.email.toLowerCase() === email && u.password === pass);

      if (!user) {
        alert("Email atau password tidak sesuai.");
        return;
      }
      if (user.status !== "Aktif") {
        alert("Akun Anda sedang dinonaktifkan oleh administrator.");
        return;
      }

      this.currentUser = user;
      this.updateNavbarAuth();
      this.navigasiKe(user.role === "admin" ? "dashboard-admin" : "dashboard-penjual");
    });

    document.getElementById("btnQuickLoginSeller")?.addEventListener("click", () => {
      this.currentUser = this.users.find((u) => u.role === "penjual");
      this.updateNavbarAuth();
      this.navigasiKe("dashboard-penjual");
    });

    document.getElementById("btnQuickLoginAdmin")?.addEventListener("click", () => {
      this.currentUser = this.users.find((u) => u.role === "admin");
      this.updateNavbarAuth();
      this.navigasiKe("dashboard-admin");
    });

    document.getElementById("formRegisterPenjual")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("regNama").value.trim();
      let wa = document.getElementById("regWhatsapp").value.trim().replace(/\D/g, "");
      if (wa.startsWith("0")) wa = "62" + wa.slice(1);
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value;

      const newUser = {
        id: "USR-" + String(this.users.length + 1).padStart(3, "0"),
        nama,
        whatsapp: wa,
        email,
        password,
        role: "penjual",
        status: "Aktif"
      };

      this.users.push(newUser);
      this.currentUser = newUser;
      this.activities.unshift({
        waktu: "Baru saja",
        tipe: "Pendaftaran Penjual",
        pesan: `${nama} mendaftar sebagai penjual baru.`
      });

      e.target.reset();
      this.updateNavbarAuth();
      this.navigasiKe("dashboard-penjual");
    });

    let uploadedPhotoDataUrl = "";
    document.getElementById("addFotoFile")?.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        uploadedPhotoDataUrl = ev.target.result;
        document.getElementById("addFotoPreviewBox").innerHTML = `
          <div>Pratinjau Foto Tanah:</div>
          <img src="${uploadedPhotoDataUrl}" alt="Pratinjau Foto" />
        `;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("formTambahTanah")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!this.currentUser || this.currentUser.role !== "penjual") return;

      const newId = "LHN-" + String(this.tanahList.length + 1).padStart(3, "0");
      const kec = document.getElementById("addKecamatan").value;
      const desa = document.getElementById("addDesa").value;
      const lat = parseFloat(document.getElementById("addLat").value) || -7.745;
      const lng = parseFloat(document.getElementById("addLng").value) || 110.375;

      const newTanah = {
        id: newId,
        judul: document.getElementById("addJudul").value.trim(),
        kecamatan: kec,
        desa,
        lokasi: document.getElementById("addLokasi").value.trim(),
        harga: Number(document.getElementById("addHarga").value),
        luasM2: Number(document.getElementById("addLuas").value),
        sertifikat: document.getElementById("addSertifikat").value,
        aksesJalan: document.getElementById("addAkses").value,
        statusKetersediaan: "Tersedia",
        statusModerasi: "Menunggu Review",
        koordinat: [lat, lng],
        foto:
          uploadedPhotoDataUrl ||
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
        deskripsi: document.getElementById("addDeskripsi").value.trim(),
        pemilikId: this.currentUser.id,
        pemilikNama: this.currentUser.nama,
        pemilikWhatsapp: this.currentUser.whatsapp,
        pemilikEmail: this.currentUser.email,
        fasilitas: [
          { ikon: "🛣️", nama: "Jalan Utama", jarak: "1,1 km (±3 mnt)", radiusMeter: 1100 },
          { ikon: "🛒", nama: "Pusat Perbelanjaan", jarak: "2,3 km (±6 mnt)", radiusMeter: 2300 },
          { ikon: "🏫", nama: "Sekolah", jarak: "1,5 km (±4 mnt)", radiusMeter: 1500 },
          { ikon: "🏥", nama: "Rumah Sakit", jarak: "2,8 km (±7 mnt)", radiusMeter: 2800 }
        ]
      };

      this.tanahList.unshift(newTanah);
      this.activities.unshift({
        waktu: "Baru saja",
        tipe: "Iklan Baru",
        pesan: `${this.currentUser.nama} menambahkan listing "${newTanah.judul}" (Menunggu Review Admin).`
      });

      uploadedPhotoDataUrl = "";
      document.getElementById("addFotoPreviewBox").textContent =
        "Belum ada foto dipilih (akan memakai foto default jika kosong)";
      e.target.reset();
      this.refreshSemuaTampilan();
      alert("Iklan tanah berhasil ditambahkan dan sedang menunggu persetujuan Administrator.");
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  AppController.init();
});

window.AppController = AppController;
  return "Rp " + Number(angka).toLocaleString("id-ID");
}
