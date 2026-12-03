const UIRender = {
  createLandCard(item) {
    const hargaPerM2 = Math.round(item.harga / item.luasM2);
    const card = document.createElement("article");
    card.className = "land-card";

    card.innerHTML = `
      <img src="${item.foto}" alt="${item.judul}" class="land-card-img" />
      <div class="land-card-body">
        <div class="land-card-top">
          <h3 class="land-title">${item.judul}</h3>
          <span class="badge badge-green">${item.statusKetersediaan}</span>
        </div>
        <div class="land-price">${formatRupiah(item.harga)}</div>
        <p class="land-meta">📐 ${item.luasM2} m² (${formatRupiah(hargaPerM2)}/m²)</p>
        <p class="land-meta">📍 Desa ${item.desa}, Kec. ${item.kecamatan} • ${item.sertifikat}</p>
        <p class="land-meta">🛣️ ${item.aksesJalan}</p>
      </div>
      <div class="land-card-actions">
        <button type="button" class="btn btn-primary btn-sm" data-detail-id="${item.id}">Lihat Detail Tanah</button>
        <button type="button" class="btn btn-outline btn-sm" data-analisis-id="${item.id}">Analisis Lokasi</button>
      </div>
    `;

    card.querySelector("[data-detail-id]").addEventListener("click", () => {
      window.AppController.bukaDetailTanah(item.id);
    });

    card.querySelector("[data-analisis-id]").addEventListener("click", () => {
      window.AppController.bukaAnalisisTanah(item.id);
    });

    return card;
  },

  renderRekomendasi(approvedItems) {
    const grid = document.getElementById("rekomendasiGrid");
    grid.innerHTML = "";
    approvedItems.slice(0, 3).forEach((item) => {
      grid.appendChild(this.createLandCard(item));
    });
  },

  renderHasilCari(items) {
    const listEl = document.getElementById("hasilCariList");
    const countEl = document.getElementById("jumlahHasilCari");
    listEl.innerHTML = "";
    countEl.textContent = `${items.length} Tanah Ditemukan`;

    if (items.length === 0) {
      listEl.innerHTML = `<div class="card"><p class="muted">Tidak ada bidang tanah yang cocok dengan kriteria filter Anda.</p></div>`;
      return;
    }

    items.forEach((item) => {
      listEl.appendChild(this.createLandCard(item));
    });
  },

  renderDetailTanahPage(item) {
    const container = document.getElementById("detailTanahContainer");
    if (!item) return;

    const hargaPerM2 = Math.round(item.harga / item.luasM2);
    const waText = encodeURIComponent(
      `Halo ${item.pemilikNama}, saya melihat iklan "${item.judul}" (${item.lokasi}) di LahanMap dan ingin menanyakan informasi lebih lanjut.`
    );

    container.innerHTML = `
      <div class="detail-layout">
        <div class="card">
          <img src="${item.foto}" alt="${item.judul}" class="detail-hero-img" />
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-green">${item.statusKetersediaan}</span>
            <span class="badge badge-amber">Sertifikat ${item.sertifikat}</span>
          </div>
          <h1 style="margin-top:10px; font-size:1.65rem;">${item.judul}</h1>
          <div class="land-price" style="font-size:1.45rem; margin:6px 0;">${formatRupiah(item.harga)}</div>
          <p class="muted">📍 ${item.lokasi} (Desa ${item.desa}, Kec. ${item.kecamatan})</p>

          <div class="detail-spec-grid">
            <div><strong>Luas Tanah:</strong> ${item.luasM2} m²</div>
            <div><strong>Harga per m²:</strong> ${formatRupiah(hargaPerM2)} / m²</div>
            <div><strong>Sertifikat:</strong> ${item.sertifikat}</div>
            <div><strong>Akses Jalan:</strong> ${item.aksesJalan}</div>
            <div><strong>Lokasi:</strong> Desa ${item.desa}, ${item.kecamatan}</div>
            <div><strong>Koordinat:</strong> ${item.koordinat[0].toFixed(4)}, ${item.koordinat[1].toFixed(4)}</div>
          </div>

          <h3>Deskripsi Tanah</h3>
          <p style="margin-top:8px;">${item.deskripsi}</p>
        </div>

        <div class="card">
          <h3>Informasi Pemilik &amp; Kontak</h3>
          <div class="owner-box">
            <strong>${item.pemilikNama}</strong>
            <p class="land-meta">Pemilik / Penjual Terdaftar</p>
            <p class="land-meta" style="margin-top:6px;">📱 WhatsApp: +${item.pemilikWhatsapp}</p>
            <p class="land-meta">✉️ Email: ${item.pemilikEmail}</p>
          </div>

          <a href="[https://wa.me/$](https://wa.me/$){item.pemilikWhatsapp}?text=${waText}" target="_blank" rel="noopener" class="btn btn-primary btn-full">
            💬 Hubungi Pemilik via WhatsApp
          </a>
          <button type="button" class="btn btn-outline btn-full" id="detailBtnKonsultasi">
            📝 Tanya Ketersediaan / Konsultasi
          </button>
          <button type="button" class="btn btn-outline btn-full" id="detailBtnAnalisis">
            📍 Lihat Analisis Lokasi
          </button>
        </div>
      </div>
    `;

    document.getElementById("detailBtnKonsultasi").addEventListener("click", () => {
      window.AppController.bukaKonsultasiTanah(item.id);
    });

    document.getElementById("detailBtnAnalisis").addEventListener("click", () => {
      window.AppController.bukaAnalisisTanah(item.id);
    });
  },

  renderAnalisisOptions(items, selectedId) {
    const selectEl = document.getElementById("pilihTanahAnalisis");
    selectEl.innerHTML = "";
    items.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = `${item.judul} — Kec. ${item.kecamatan}`;
      if (item.id === selectedId) opt.selected = true;
      selectEl.appendChild(opt);
    });
  },

  renderAnalisisDetail(item) {
    const selectedCard = document.getElementById("analisisSelectedCard");
    const fasilitasList = document.getElementById("analisisFasilitasList");
    const aksesList = document.getElementById("analisisAksesList");
    const radiusLabel = document.getElementById("analisisRadiusLabel");
    const coordText = document.getElementById("analisisKoordinatText");

    selectedCard.innerHTML = `
      <span class="badge badge-green">Desa ${item.desa}, Kec. ${item.kecamatan}</span>
      <h3 style="margin-top:8px;">${item.judul}</h3>
      <div class="land-price">${formatRupiah(item.harga)}</div>
      <p class="land-meta">📐 ${item.luasM2} m² • Sertifikat ${item.sertifikat} • ${item.aksesJalan}</p>
    `;

    fasilitasList.innerHTML = item.fasilitas
      .map(
        (f) => `
        <li class="facility-item">
          <span class="facility-name"><span>${f.ikon}</span><span>${f.nama}</span></span>
          <span class="facility-dist">${f.jarak}</span>
        </li>
      `
      )
      .join("");

    aksesList.innerHTML = `
      <li>Akses jalan: <strong>${item.aksesJalan}</strong></li>
      <li>Jarak ke jalan utama hanya <strong>${item.fasilitas[0].jarak}</strong></li>
      <li>Dekat fasilitas pendidikan, kesehatan, dan pusat perbelanjaan di Sleman</li>
    `;

    radiusLabel.textContent = `Radius ${item.fasilitas[0].jarak} ke Jalan Utama`;
    coordText.textContent = `Titik Koordinat Lahan: ${item.koordinat[0].toFixed(5)}, ${item.koordinat[1].toFixed(5)} (Kabupaten Sleman)`;
  }
};
