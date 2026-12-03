const MapController = {
  maps: {
    utama: null,
    cari: null,
    analisis: null,
    picker: null
  },
  layers: {
    utamaTanah: null,
    utamaJalan: null,
    utamaMall: null,
    utamaSekolah: null,
    utamaRS: null,
    utamaFasum: null,
    cari: null,
    analisis: null
  },
  pickerMarker: null,
  baseTiles: {
    peta: () =>
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap"
      }),
    satelit: () =>
      L.tileLayer(
        "[https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/){z}/{y}/{x}",
        { attribution: "&copy; Esri" }
      )
  },

  initAll(onPickLocation) {
    // 1. Peta Tanah Utama
    this.maps.utama = L.map("mapPetaTanah").setView([-7.745, 110.368], 12);
    this.baseTiles.peta().addTo(this.maps.utama);
    this.layers.utamaJalan = L.layerGroup().addTo(this.maps.utama);
    this.layers.utamaMall = L.layerGroup().addTo(this.maps.utama);
    this.layers.utamaSekolah = L.layerGroup().addTo(this.maps.utama);
    this.layers.utamaRS = L.layerGroup().addTo(this.maps.utama);
    this.layers.utamaFasum = L.layerGroup().addTo(this.maps.utama);
    this.layers.utamaTanah = L.layerGroup().addTo(this.maps.utama);

    this.renderFasilitasDanJalanUtama();

    // 2. Peta Pencarian
    this.maps.cari = L.map("mapCariTanah").setView([-7.745, 110.368], 12);
    this.baseTiles.peta().addTo(this.maps.cari);
    this.layers.cari = L.layerGroup().addTo(this.maps.cari);

    // 3. Peta Analisis Lokasi
    this.maps.analisis = L.map("mapAnalisisLokasi").setView([-7.7435, 110.3582], 14);
    this.baseTiles.peta().addTo(this.maps.analisis);
    this.layers.analisis = L.layerGroup().addTo(this.maps.analisis);

    // 4. Peta Picker Penjual
    this.maps.picker = L.map("mapPickerPenjual").setView([-7.745, 110.375], 12);
    this.baseTiles.peta().addTo(this.maps.picker);
    this.pickerMarker = L.marker([-7.745, 110.375]).addTo(this.maps.picker);

    this.maps.picker.on("click", (e) => {
      const { lat, lng } = e.latlng;
      this.pickerMarker.setLatLng([lat, lng]);
      if (typeof onPickLocation === "function") {
        onPickLocation(lat, lng);
      }
    });
  },

  renderFasilitasDanJalanUtama() {
    // Jalan Utama
    FASILITAS_SLEMAN_MAP.jalanUtama.forEach((jln) => {
      L.polyline(jln.koordinat, { color: "#ea580c", weight: 4, opacity: 0.85 })
        .bindPopup(`<strong>🛣️ ${jln.nama}</strong>`)
        .addTo(this.layers.utamaJalan);
    });

    const addPointGroup = (items, layerGroup, color, labelKategori) => {
      items.forEach((f) => {
        L.circleMarker(f.koordinat, {
          radius: 7,
          color: "#ffffff",
          weight: 2,
          fillColor: color,
          fillOpacity: 0.9
        })
          .bindPopup(`<strong>${f.nama}</strong><br/><small>${labelKategori}</small>`)
          .addTo(layerGroup);
      });
    };

    addPointGroup(FASILITAS_SLEMAN_MAP.pusatPerbelanjaan, this.layers.utamaMall, "#d97706", "Pusat Perbelanjaan");
    addPointGroup(FASILITAS_SLEMAN_MAP.sekolah, this.layers.utamaSekolah, "#2563eb", "Sekolah");
    addPointGroup(FASILITAS_SLEMAN_MAP.rumahSakit, this.layers.utamaRS, "#dc2626", "Rumah Sakit");
    addPointGroup(FASILITAS_SLEMAN_MAP.fasilitasUmum, this.layers.utamaFasum, "#7c3aed", "Fasilitas Umum");
  },

  toggleUtamaLayer(layerKey, visible) {
    const map = this.maps.utama;
    const layer = this.layers[layerKey];
    if (!map || !layer) return;
    if (visible) {
      map.addLayer(layer);
    } else {
      map.removeLayer(layer);
    }
  },

  setTileMode(targetKey, mode) {
    const map = this.maps[targetKey];
    if (!map) return;
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });
    this.baseTiles[mode]().addTo(map);
  },

  refreshSize(targetKey) {
    const map = this.maps[targetKey];
    if (map) {
      setTimeout(() => map.invalidateSize(), 120);
    }
  },

  plotTanahMarkers(targetKey, items) {
    const group = targetKey === "utama" ? this.layers.utamaTanah : this.layers.cari;
    const map = this.maps[targetKey];
    if (!group || !map) return;

    group.clearLayers();
    const bounds = [];

    items.forEach((item) => {
      const marker = L.circleMarker(item.koordinat, {
        radius: 9,
        color: "#ffffff",
        weight: 2,
        fillColor: "#1b6b3a",
        fillOpacity: 0.95
      });

      marker.bindPopup(`
        <strong>${item.judul}</strong><br/>
        <span>${formatRupiah(item.harga)} • ${item.luasM2} m²</span><br/>
        <small>Desa ${item.desa}, Kec. ${item.kecamatan}</small>
      `);

      marker.addTo(group);
      bounds.push(item.koordinat);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
    }
  },

  plotAnalysisRadius(item) {
    const group = this.layers.analisis;
    const map = this.maps.analisis;
    if (!group || !map || !item) return;

    group.clearLayers();
    const radiusMeters = item.fasilitas[0]?.radiusMeter || 1200;

    L.circle(item.koordinat, {
      radius: radiusMeters,
      color: "#1b6b3a",
      weight: 2,
      fillColor: "#2e8b57",
      fillOpacity: 0.14
    }).addTo(group);

    L.circleMarker(item.koordinat, {
      radius: 10,
      color: "#ffffff",
      weight: 2.5,
      fillColor: "#1b6b3a",
      fillOpacity: 1
    })
      .bindPopup(`<strong>${item.judul}</strong><br/>${formatRupiah(item.harga)}`)
      .addTo(group)
      .openPopup();

    map.setView(item.koordinat, 14);
  }
};
