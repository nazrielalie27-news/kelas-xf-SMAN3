/* ===== KONFIGURASI FIREBASE ===== */
const firebaseConfig = {
  apiKey: "AIzaSyCudMqwpVlM-Vir4LQwoQEONfFO3-keYWM",
  authDomain: "kelas-xf-sman3.firebaseapp.com",
  projectId: "kelas-xf-sman3",
  storageBucket: "kelas-xf-sman3.firebasestorage.app",
  messagingSenderId: "291510760242",
  appId: "1:291510760242:web:d0e6b3b84dafb2aaad5d2b"
};

let fsDb = null;
try {
  if (typeof firebase !== "undefined") {
    firebase.initializeApp(firebaseConfig);
    fsDb = firebase.firestore();
  }
} catch (e) {
  console.warn("Firebase belum aktif:", e);
}

/* ===== SAKLAR MODE MAINTENANCE (Cadangan Manual) ===== */
const MAINTENANCE_MODE = false;
const MAINTENANCE_PESAN = "Website sedang diperbarui (fitur & data kelas). Silakan kembali beberapa saat lagi!";

/* ============================================================
   APP.JS — KELAS X F SMAN 3 KOTA SUKABUMI
   ============================================================ */

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const LABEL_STATUS = {
  hadir: "Hadir",
  sakit: "Sakit",
  izin: "Izin",
  alpa: "Alpa",
  dispensasi: "Dispensasi",
  belum: "Belum masuk jam"
};

const TOTAL_MURID = 45;
const DAFTAR_MURID = [
  "Abdurazzaq Amran Zabran",
  "Balqis Naila",
  "Balqis Shafira",
  "Diana",
  "Dzaky",
  "Evan",
  "Fadhil Putra Ghandra",
  "Falisha",
  "Fhaney Rasyqa Margareyta",
  "Fitri Amaliah Wardana",
  "Ghazi Akbar",
  "Habibie",
  "Jeremiah",
  "Keysha Aldeandra Budiman",
  "Khansa Fathia",
  "Khanza Humaira Prawira",
  "M. Farrel Rinaldi",
  "M. Fitra Ramadhan",
  "M. Ghaizan Fajar Adien",
  "M. Ijmal Maulana",
  "M. Nazril Ali",
  "M. Nicky Al Vhaley",
  "Maisyah Nursyafa Salma D",
  "Maura",
  "Muthiaravanza Putri S",
  "Nayla Abigail Cantika S",
  "Pitri Oktari",
  "Puput Puspitasari",
  "Raihan Ahmad Fauzi",
  "Rais",
  "Rasya",
  "Rayhan Byantara",
  "Rayhanum Ayatul Khuzma",
  "Rianti Puspita Sari",
  "Sadra",
  "Sasabila",
  "Shazfa",
  "Shidiq Gammawan",
  "Syaqira Rajasa N",
  "Valene",
  "Veloxa",
  "Washifa Hazirah Mutiara",
  "Zaidan Firas Sulthani",
  "Zydna"
];

/* ===== DATA JADWAL PELAJARAN (SENIN - JUMAT) ===== */
const JADWAL = {
  1: [
    ["07.15 - 09.20", "PJOK", "Pak Arvin Pratama Apendi, S.Pd."],
    ["09.50 - 11.10", "PKWU", "Pak Ujang Badrudin, S.Pd."],
    ["11.10 - 11.50", "BK", "Bu Inggita Alhuuri Salam, S.Pd."],
    ["12.30 - 13.50", "Ekonomi", "Pak Budi Sukirman, S.Pd."],
    ["13.50 - 15.10", "Kokulikuler", "-"]
  ],
  2: [
    ["06.30 - 08.00", "PKN", "Pak Roby Firmansyah, S.IP"],
    ["08.00 - 09.30", "Kimia", "Bu Molin Setiawati, S.Si."],
    ["10.15 - 11.45", "Pendidikan Agama Islam", "Bu Enung Kusnayah, Hj. S.Ag., M.Pd."],
    ["12.30 - 13.50", "Sejarah", "Bu Suci Hariang Kencana, S.Pd."],
    ["13.50 - 14.30", "Kokulikuler", "-"]
  ],
  3: [
    ["06.30 - 08.00", "Sosiologi", "Pak Firman Maulana, S.Kom"],
    ["08.00 - 09.30", "Geografi", "Pak Edgar Ismar Pratama, S.Pd."],
    ["10.15 - 11.45", "Biologi", "Bu Inggit Ciptaning Putri, S.Pd."],
    ["12.30 - 14.30", "Kokulikuler", "-"]
  ],
  4: [
    ["06.30 - 08.00", "Fisika", "Bu Ami Hasmi Utamasari, S.Pd., M.Pd."],
    ["08.00 - 09.30", "Matematika", "Bu Yani Mulyani, S.Pd."],
    ["10.15 - 11.45", "Bahasa Inggris", "Pak Anang, S.Pd., M.Pd."],
    ["12.30 - 13.50", "Bahasa Sunda", "Bu Rika Latina Laras, S.Pd."],
    ["13.50 - 14.30", "Kokulikuler", "-"]
  ],
  5: [
    ["07.40 - 09.10", "KKA", "Pak Ujang Purnama Alamsyah, M.Kom"],
    ["09.30 - 11.00", "Bahasa Indonesia", "Bu Susi Herdanti, S.Pd."],
    ["12.40 - 14.00", "Informatika", "Pak Rizaq Nashrul Haq, S.Kom."],
    ["14.00 - 14.40", "Kokulikuler", "-"]
  ]
};

/* ===== DATA STRUKTUR & PJ MAPEL ===== */
const STRUKTUR = [
  {
    divisi: "Wali Kelas",
    orang: [
      { nama: "Ibu Inggit Ciptaning Putri, S.Pd.", jabatan: "Wali Kelas X F & Guru Biologi", foto: "assets/Ibu-Inggit.jpg" }
    ]
  },
  {
    divisi: "Pengurus Inti",
    orang: [
      { nama: "Khanza Humaira Prawira", jabatan: "Ketua Kelas", foto: "assets/Khanza.jpg" },
      { nama: "Raihan Ahmad Fauzi", jabatan: "Wakil Ketua", foto: "assets/Raihan.jpg" },
      { nama: "Fadhil Putra Ghandra", jabatan: "Sekretaris 1", foto: "assets/Fadhil.png" },
      { nama: "Rayhanum Ayatul Khuzma", jabatan: "Sekretaris 2", foto: "assets/Rayhanum.jpg" },
      { nama: "Puput Puspitasari", jabatan: "Bendahara 1", foto: "assets/Puput.jpg" },
      { nama: "Maisyah Nursyafa Salma D", jabatan: "Bendahara 2", foto: "assets/Maisyah.jpg" }
    ]
  },
  {
    divisi: "Koordinator Divisi",
    orang: [
      { nama: "Fitri Amaliah & Abdurazzaq", jabatan: "Divisi Kebersihan", foto: "assets/Kebersihan.jpg" },
      { nama: "Pitri Oktari & M. Ghaizan", jabatan: "Divisi Keamanan & Ketertiban", foto: "assets/Keamanan.jpg" },
      { nama: "Washifa Hazirah & Muthiaravanza", jabatan: "Divisi Acara & Dokumentasi", foto: "assets/Dokumentasi.jpg" },
      { nama: "M. Farrel Rinaldi & Shidiq Gammawan", jabatan: "Divisi Peralatan", foto: "assets/Perlengkapan.jpg" },
      { nama: "Zaidan Firas & Fhaney Rasyqa", jabatan: "Divisi Olahraga", foto: "assets/Olahraga.jpg" },
      { nama: "M. Nazril Ali & Rianti Puspita", jabatan: "Divisi Hubungan Masyarakat", foto: "assets/Humas.jpg" },
      { nama: "Keysha Aldeandra & M. Ijmal", jabatan: "Divisi Keagamaan", foto: "assets/Keagamaan.jpg" },
      { nama: "Nayla Abigail & Syaqira Rajasa", jabatan: "Divisi Kesehatan", foto: "assets/Kesehatan.jpg" },
      { nama: "M. Fitra & M. Nicky Al Vhaley", jabatan: "Divisi Kesenian", foto: "assets/Kesenian.jpg" }
    ]
  },
  {
    divisi: "PJ Mata Pelajaran",
    orang: [
      { nama: "Keysha & Ijmal", jabatan: "PJ PAI", foto: "assets/Keagamaan.jpg" },
      { nama: "Evan", jabatan: "PJ PPKn", foto: "assets/PKN.jpg" },
      { nama: "Sasabila", jabatan: "PJ B. Indonesia", foto: "assets/Indonesia.jpg" },
      { nama: "Rayhan Byantara & Jeremiah", jabatan: "PJ Matematika", foto: "assets/MTK.jpg" },
      { nama: "Balqis Shafira & Rasya", jabatan: "PJ B. Inggris", foto: ["assets/Inggris.jpg", "assets/Inggris2.jpg"] },
      { nama: "Khansa Fathia", jabatan: "PJ Fisika", foto: "assets/Fisika.jpg" },
      { nama: "Dzaky", jabatan: "PJ Kimia", foto: "assets/Kimia.jpg" },
      { nama: "Sadra & Valene", jabatan: "PJ Biologi", foto: "assets/Biologi.jpg" },
      { nama: "Maura", jabatan: "PJ Sejarah", foto: "assets/Sejarah.jpg" },
      { nama: "Falisha & Veloxa", jabatan: "PJ Geografi", foto: "assets/Geografi.jpg" },
      { nama: "Diana & Balqis Naila", jabatan: "PJ Ekonomi", foto: "assets/Ekonomi.jpg" },
      { nama: "Shidiq & Zydna", jabatan: "PJ Sosiologi", foto: "assets/Sosiologi.jpg" },
      { nama: "Rais", jabatan: "PJ Informatika", foto: "assets/Informatika.jpg" },
      { nama: "Zaidan & Fhaney", jabatan: "PJ PJOK", foto: "assets/Olahraga.jpg" },
      { nama: "Habibie", jabatan: "PJ PKWU", foto: "assets/PKWU.jpg" },
      { nama: "Shazfa", jabatan: "PJ B. Sunda", foto: "assets/Sunda.jpg" },
      { nama: "Ghazi Akbar", jabatan: "PJ KKA", foto: "assets/KKA.jpg" }
    ]
  }
];

/* ===== HELPER ===== */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = (s) => String(s || "").toLowerCase().trim();
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const formatTanggal = (d) => `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
const badge = (st) => `<span class="badge ${st}">${LABEL_STATUS[st] || st}</span>`;

let toastTimer;
function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
}

/* ===== PENYIMPANAN LOKAL + SINKRONISASI FIRESTORE ===== */
function syncCloud(docId, data) {
  if (!fsDb) return;
  fsDb.collection("kelas_xf").doc(docId).set({ value: data }, { merge: true }).catch((err) => {
    console.warn("Gagal simpan ke Firebase:", err);
  });
}

const DB = {
  getUsers: () => JSON.parse(localStorage.getItem("xf_users") || '[{"user":"GANTI_USERNAME_ADMIN","pass":"GANTI_PASSWORD_ADMIN","role":"admin"}]'),
  saveUsers: (u) => { localStorage.setItem("xf_users", JSON.stringify(u)); syncCloud("users", u); },
  getSession: () => JSON.parse(localStorage.getItem("xf_session") || "null"),
  saveSession: (s) => s ? localStorage.setItem("xf_session", JSON.stringify(s)) : localStorage.removeItem("xf_session"),
  getGuruLogs: () => JSON.parse(localStorage.getItem("xf_guru_logs") || "{}"),
  saveGuruLogs: (d) => { localStorage.setItem("xf_guru_logs", JSON.stringify(d)); syncCloud("guru_logs", d); },
  getMuridLogs: () => JSON.parse(localStorage.getItem("xf_murid_logs") || "{}"),
  saveMuridLogs: (d) => { localStorage.setItem("xf_murid_logs", JSON.stringify(d)); syncCloud("murid_logs", d); },
  getPrestasi: () => JSON.parse(localStorage.getItem("xf_prestasi") || JSON.stringify([
    { id: 1, judul: "Juara 1 Lomba Kebersihan Kelas", peraih: "Seluruh Kelas X F", juara: "Juara 1", lingkup: "Dalam Sekolah", peserta: "Kelas/Kelompok", tgl: "2026-10-12" },
    { id: 2, judul: "Olimpiade Sains Tingkat Kota", peraih: "Perwakilan X F", juara: "Juara 2", lingkup: "Luar Sekolah", peserta: "Individu", tgl: "2026-11-04" }
  ])),
  savePrestasi: (p) => { localStorage.setItem("xf_prestasi", JSON.stringify(p)); syncCloud("prestasi", p); },
  getStatusHari: () => JSON.parse(localStorage.getItem("xf_status_hari") || '{"mode":"normal","ket":""}'),
  saveStatusHari: (s) => { localStorage.setItem("xf_status_hari", JSON.stringify(s)); syncCloud("status_hari", s); },
  getMaint: () => JSON.parse(localStorage.getItem("xf_maint") || '{"active":false,"msg":"Website sedang diperbarui (fitur & data kelas). Silakan kembali beberapa saat lagi!"}'),
  saveMaint: (m) => { localStorage.setItem("xf_maint", JSON.stringify(m)); syncCloud("maint", m); }
};

/* ===== DENGARKAN UPDATE REAL-TIME DARI FIREBASE ===== */
function startFirebaseListeners() {
  if (!fsDb) return;
  fsDb.collection("kelas_xf").onSnapshot((snap) => {
    snap.forEach((doc) => {
      const val = doc.data()?.value;
      if (val === undefined) return;
      if (doc.id === "users") localStorage.setItem("xf_users", JSON.stringify(val));
      if (doc.id === "guru_logs") localStorage.setItem("xf_guru_logs", JSON.stringify(val));
      if (doc.id === "murid_logs") localStorage.setItem("xf_murid_logs", JSON.stringify(val));
      if (doc.id === "prestasi") localStorage.setItem("xf_prestasi", JSON.stringify(val));
      if (doc.id === "status_hari") localStorage.setItem("xf_status_hari", JSON.stringify(val));
      if (doc.id === "maint") localStorage.setItem("xf_maint", JSON.stringify(val));
    });
    renderPresensi();
    renderPrestasi();
    applyMaintenanceUI();
  }, (err) => {
    console.warn("Firebase listener error:", err);
  });
}

/* ===== SAPAAN OTOMATIS DI ATAS BERANDA ===== */
function updateSapaan() {
  const el = $("sapaanBeranda");
  if (!el) return;
  const jam = new Date().getHours();
  let waktu = "Malam";
  if (jam >= 4 && jam < 11) waktu = "Pagi";
  else if (jam >= 11 && jam < 15) waktu = "Siang";
  else if (jam >= 15 && jam < 18) waktu = "Sore";

  const s = DB.getSession();
  const nama = s ? s.user : "Tamu";
  el.textContent = `Halo, Selamat ${waktu}, ${nama}!`;
}

/* ===== NAVIGASI & DRAWER GARIS TIGA ===== */
const btnMenu = $("btnMenu");
const drawer = $("drawer");
const overlay = $("drawerOverlay");

function toggleDrawer(force) {
  const isOpen = force !== undefined ? force : !drawer.classList.contains("show");
  drawer.classList.toggle("show", isOpen);
  overlay.classList.toggle("show", isOpen);
  btnMenu.classList.toggle("open", isOpen);
  btnMenu.setAttribute("aria-expanded", String(isOpen));
}

btnMenu.addEventListener("click", () => toggleDrawer());
overlay.addEventListener("click", () => toggleDrawer(false));

function goToPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === `sec-${pageId}`));
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === pageId));
  toggleDrawer(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (pageId === "struktur") {
    requestAnimationFrame(() => observeStrukturReveal());
  }
}

document.querySelectorAll("[data-nav]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goToPage(a.dataset.nav); }));
document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => goToPage(b.dataset.goto)));

/* ===== RENDER BERANDA & PRESENSI ===== */
function renderPresensi() {
  const now = new Date();
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;
  const stHari = DB.getStatusHari();
  const isLibur = isWeekend || stHari.mode === "libur";
  const isPjj = !isLibur && stHari.mode === "pjj";
  const isPulangCepat = !isLibur && stHari.mode === "pulang_cepat";
  const ketInfo = stHari.ket || (
    isWeekend ? "Akhir Pekan" :
    stHari.mode === "libur" ? "Libur Khusus" :
    stHari.mode === "pjj" ? "Pembelajaran Jarak Jauh" :
    stHari.mode === "pulang_cepat" ? "Pulang Cepat / Setengah Hari" : ""
  );

  let labelHari = formatTanggal(now);
  if (isLibur && !isWeekend) labelHari += ` • Libur (${ketInfo})`;
  else if (isPjj) labelHari += ` • Mode PJJ (${ketInfo})`;
  else if (isPulangCepat) labelHari += ` • Pulang Cepat (${ketInfo})`;
  $("tglHariIni").textContent = labelHari;

  const key = todayKey();
  const jadwalHari = JADWAL[now.getDay()] || [];
  const guruLogs = DB.getGuruLogs();
  const muridLogs = DB.getMuridLogs();

  // --- PRESENSI GURU ---
  let gHadir = 0;
  const sesiGuru = jadwalHari.filter((x) => x[2] && x[2] !== "-");

  if (isLibur) {
    $("guruSub").textContent = `${formatTanggal(now)} — Hari ini libur (${ketInfo}), tidak ada presensi guru.`;
    $("guruBody").innerHTML = `<tr><td colspan="4" style="text-align:center; padding:28px 16px;">
      <b style="color:var(--gold); font-size:18px; display:block; margin-bottom:4px;">🎉 ${esc(ketInfo)}</b>
      <span style="color:var(--muted);">Tidak ada kegiatan belajar mengajar dan presensi guru hari ini.</span>
    </td></tr>`;
  } else if (jadwalHari.length) {
    $("guruBody").innerHTML = jadwalHari.map((x) => {
      const logKey = `${key}__${norm(x[1])}`;
      const status = guruLogs[logKey]?.status || (x[2] === "-" ? "hadir" : "belum");
      if (x[2] !== "-" && status === "hadir") gHadir++;
      const statusHtml = x[2] === "-" ? `<span class="badge hadir">Kegiatan Kelas</span>` : badge(status);
      const badgeMode = isPjj
        ? ' <span class="badge izin" style="margin-left:4px;">PJJ</span>'
        : isPulangCepat
          ? ' <span class="badge dispensasi" style="margin-left:4px;">Setengah Hari</span>'
          : '';
      return `<tr><td>${esc(x[0])}</td><td>${esc(x[1])}${badgeMode}</td><td>${esc(x[2])}</td><td>${statusHtml}</td></tr>`;
    }).join("");

    let subGuru = `${formatTanggal(now)} — ${gHadir} dari ${sesiGuru.length} guru hadir`;
    if (isPjj) subGuru += ` (Mode PJJ: ${ketInfo})`;
    if (isPulangCepat) subGuru += ` (Pulang Cepat: ${ketInfo})`;
    $("guruSub").textContent = subGuru;
  } else {
    $("guruBody").innerHTML = `<tr><td colspan="4">Tidak ada jadwal pelajaran hari ini.</td></tr>`;
    $("guruSub").textContent = `${formatTanggal(now)} — Tidak ada jadwal`;
  }

  // --- PRESENSI MURID ---
  const absenHari = Object.values(muridLogs).filter((m) => m.tgl === key);
  const hit = { sakit: 0, izin: 0, alpa: 0 };
  const tidakHadir = [];
  const dispen = [];
  absenHari.forEach((m) => {
    if (m.status === "dispensasi") dispen.push(m);
    else if (hit[m.status] !== undefined) { hit[m.status]++; tidakHadir.push(m); }
  });

  const mHadir = Math.max(0, TOTAL_MURID - tidakHadir.length);

  if (isLibur) {
    $("muridSub").textContent = `${formatTanggal(now)} — Hari ini libur (${ketInfo}), tidak ada presensi murid.`;
    $("muridStats").innerHTML = "";
    $("muridBar").style.width = "0%";
    $("muridAbsen").innerHTML = `<div style="text-align:center; padding:24px 12px;">
      <b style="color:var(--gold); font-size:18px; display:block; margin-bottom:4px;">🎉 ${esc(ketInfo)}</b>
      <span style="color:var(--muted);">Tidak ada presensi murid hari ini.</span>
    </div>`;
  } else {
    let subMurid = `${formatTanggal(now)} — ${mHadir} dari ${TOTAL_MURID} murid hadir`;
    if (isPjj) subMurid += ` (Mode PJJ)`;
    if (isPulangCepat) subMurid += ` (Pulang Cepat: ${ketInfo})`;
    $("muridSub").textContent = subMurid;

    $("muridStats").innerHTML = [["hadir", mHadir], ["sakit", hit.sakit], ["izin", hit.izin], ["alpa", hit.alpa]]
      .map(([k, v]) => `<div class="m-stat ${k}"><b>${v}</b><span>${LABEL_STATUS[k]}</span></div>`).join("");
    $("muridBar").style.width = `${(mHadir / TOTAL_MURID) * 100}%`;

    let html = tidakHadir.length
      ? `<h3>Murid Tidak Hadir</h3><ul>${tidakHadir.map((m) => `<li>${esc(m.nama)} ${badge(m.status)}${m.ket ? ` — ${esc(m.ket)}` : ""}</li>`).join("")}</ul>`
      : `<h3>Semua murid hadir hari ini.</h3>`;
    if (dispen.length) {
      html += `<h3>Murid Dispensasi</h3><ul>${dispen.map((m) => `<li>${esc(m.nama)} ${badge("dispensasi")}${m.ket ? ` — ${esc(m.ket)}` : ""}</li>`).join("")}</ul>`;
    }
    $("muridAbsen").innerHTML = html;
  }

  // --- KARTU RINGKASAN DI BERANDA ---
  const ringkasanItems = [];
  if (!isLibur) {
    ringkasanItems.push([
      "guru",
      isPjj ? "PJJ" : `${gHadir}/${sesiGuru.length}`,
      "Guru Hadir",
      isPjj ? "online" : (isPulangCepat ? "pulang cepat" : "hari ini")
    ]);
    ringkasanItems.push([
      "murid",
      isPjj ? "PJJ" : `${mHadir}/${TOTAL_MURID}`,
      "Murid Hadir",
      isPjj ? "online" : (isPulangCepat ? "pulang cepat" : "hari ini")
    ]);
  } else {
    ringkasanItems.push([
      "guru",
      "Libur",
      "Status Hari",
      ketInfo
    ]);
  }
  ringkasanItems.push(["jadwal", isLibur ? "Libur" : `${jadwalHari.length}`, "Mapel Hari Ini", isPulangCepat ? ketInfo : HARI[now.getDay()]]);
  ringkasanItems.push(["prestasi", `${DB.getPrestasi().length}`, "Prestasi", "kelas X F"]);

  $("ringkasanGrid").innerHTML = ringkasanItems
    .map(([target, n, t, s]) => `<div class="stat-card" onclick="goToPage('${target}')"><b class="f1">${n}</b><span>${t}</span><small>${esc(s)}</small></div>`)
    .join("");
}

/* ===== JADWAL PELAJARAN ===== */
let activeDay = new Date().getDay();
if (activeDay === 0 || activeDay === 6) activeDay = 1;

function isNowInRange(rangeStr) {
  const m = rangeStr.match(/(\d{2})\.(\d{2})\s*-\s*(\d{2})\.(\d{2})/);
  if (!m) return false;
  const now = new Date();
  const cur = now.getHours() * 60 + now.getMinutes();
  return cur >= parseInt(m[1], 10) * 60 + parseInt(m[2], 10) && cur <= parseInt(m[3], 10) * 60 + parseInt(m[4], 10);
}

function renderJadwal(day) {
  activeDay = day;
  $("jadwalTabs").innerHTML = [1, 2, 3, 4, 5].map((d) => `<button class="tab-btn ${d === day ? "active" : ""}" onclick="renderJadwal(${d})">${HARI[d]}</button>`).join("");
  const isToday = new Date().getDay() === day;
  $("jadwalBody").innerHTML = (JADWAL[day] || []).map((r) => `
    <tr>
      <td>${esc(r[0])}</td>
      <td><b>${esc(r[1])}</b></td>
      <td>${esc(r[2])}</td>
      <td>${isToday && isNowInRange(r[0]) ? `<span class="live-dot">Sedang Berlangsung</span>` : `<span class="badge belum">—</span>`}</td>
    </tr>`).join("");
}

/* ===== PRESTASI KELAS ===== */
let fLingkup = "semua", fPeserta = "semua";
function renderPrestasi() {
  const all = DB.getPrestasi();
  $("prestasiStats").innerHTML = [
    ["Total", all.length],
    ["Dalam Sekolah", all.filter((p) => p.lingkup === "Dalam Sekolah").length],
    ["Luar Sekolah", all.filter((p) => p.lingkup === "Luar Sekolah").length]
  ].map(([lbl, n]) => `<div class="stat-card"><b class="f1">${n}</b><span>${lbl}</span></div>`).join("");

  const filtered = all.filter((p) => (fLingkup === "semua" || p.lingkup === fLingkup) && (fPeserta === "semua" || p.peserta === fPeserta));
  const isAdmin = DB.getSession()?.role === "admin";
  $("boxTambahPrestasi").style.display = isAdmin ? "block" : "none";

  $("prestasiGrid").innerHTML = filtered.length ? filtered.map((p) => `
    <div class="p-card">
      <div class="p-badges">
        <span class="badge hadir">${esc(p.juara)}</span>
        <span class="badge izin">${esc(p.lingkup)}</span>
        <span class="badge dispensasi">${esc(p.peserta)}</span>
      </div>
      <h4>${esc(p.judul)}</h4>
      <div class="peraih">🏆 ${esc(p.peraih)}</div>
      <div class="tgl">📅 ${esc(p.tgl)}</div>
      ${isAdmin ? `<button class="btn-del" onclick="hapusPrestasi(${p.id})">Hapus</button>` : ""}
    </div>`).join("") : `<p class="sec-sub">Belum ada prestasi untuk filter ini.</p>`;
}

window.hapusPrestasi = (id) => {
  DB.savePrestasi(DB.getPrestasi().filter((p) => p.id !== id));
  renderPrestasi(); renderPresensi(); showToast("Prestasi dihapus.");
};

document.querySelectorAll("#filterLingkup .chip").forEach((c) => c.addEventListener("click", () => {
  document.querySelectorAll("#filterLingkup .chip").forEach((x) => x.classList.remove("active"));
  c.classList.add("active"); fLingkup = c.dataset.val; renderPrestasi();
}));
document.querySelectorAll("#filterPeserta .chip").forEach((c) => c.addEventListener("click", () => {
  document.querySelectorAll("#filterPeserta .chip").forEach((x) => x.classList.remove("active"));
  c.classList.add("active"); fPeserta = c.dataset.val; renderPrestasi();
}));
$("formPrestasi").addEventListener("submit", (e) => {
  e.preventDefault();
  const list = DB.getPrestasi();
  list.unshift({ id: Date.now(), judul: $("pJudul").value.trim(), peraih: $("pPeraih").value.trim(), juara: $("pJuara").value.trim(), lingkup: $("pLingkup").value, peserta: $("pPeserta").value, tgl: $("pTgl").value });
  DB.savePrestasi(list); e.target.reset(); renderPrestasi(); renderPresensi(); showToast("Prestasi berhasil ditambahkan!");
});

/* ===== LOGIN, GANTI/RESET SANDI & LAPOR PRESENSI ===== */
let authMode = "login";
$("tabLogin").addEventListener("click", () => { authMode = "login"; $("tabLogin").classList.add("active"); $("tabDaftar").classList.remove("active"); $("btnAuthSubmit").textContent = "Masuk"; });
$("tabDaftar").addEventListener("click", () => { authMode = "daftar"; $("tabDaftar").classList.add("active"); $("tabLogin").classList.remove("active"); $("btnAuthSubmit").textContent = "Buat Akun"; });

function resetDrawerPassForm() {
  const form = $("formDrawerGantiPass");
  if (form) {
    form.style.display = "none";
    form.reset();
  }
}

function updateAuthUI() {
  const s = DB.getSession();
  $("authBox").style.display = s ? "none" : "block";
  $("laporArea").style.display = s ? "block" : "none";

  const isAdmin = Boolean(s && s.role === "admin");
  const isMember = Boolean(s && (s.role === "member" || s.role === "user"));
  const canAccessLaporan = isAdmin || isMember;

  if (s) {
    $("lblUserAktif").textContent = s.user;
    $("lblRoleBadge").textContent = isAdmin ? "Admin" : "Member";
    $("drawerUserBadge").textContent = `👤 Login: ${s.user}`;
  } else {
    $("drawerUserBadge").textContent = "Belum login";
    resetDrawerPassForm();
  }

  if ($("btnDrawerLogin")) $("btnDrawerLogin").style.display = s ? "none" : "block";
  if ($("drawerLoggedActions")) $("drawerLoggedActions").style.display = s ? "grid" : "none";

  if ($("panelLaporanPresensi")) {
    $("panelLaporanPresensi").style.display = canAccessLaporan ? "flex" : "none";
  }

  if ($("statusHariBox")) {
    $("statusHariBox").style.display = isAdmin ? "block" : "none";
    const st = DB.getStatusHari();
    $("shMode").value = st.mode || "normal";
    $("shKet").value = st.ket || "";
    if ($("msMode") && $("msPesan")) {
      const mt = DB.getMaint();
      $("msMode").value = mt.active ? "on" : "off";
      $("msPesan").value = mt.msg || "";
    }
  }

  updateSapaan();
  renderPrestasi();
}

function doLogout() {
  DB.saveSession(null);
  sessionStorage.removeItem("xf_maint_bypass");
  resetDrawerPassForm();
  updateAuthUI();
  applyMaintenanceUI();
  toggleDrawer(false);
  showToast("Berhasil keluar.");
}

$("btnDrawerLogin")?.addEventListener("click", () => goToPage("lapor"));
$("btnDrawerLogout")?.addEventListener("click", doLogout);
$("btnLogout")?.addEventListener("click", doLogout);

$("btnDrawerGantiPass")?.addEventListener("click", () => {
  const form = $("formDrawerGantiPass");
  if (!form) return;
  const isHidden = form.style.display === "none";
  form.style.display = isHidden ? "flex" : "none";
  if (isHidden) $("gpPassLama")?.focus();
});

$("btnBatalGantiPass")?.addEventListener("click", resetDrawerPassForm);

$("formDrawerGantiPass")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const session = DB.getSession();
  if (!session) return showToast("Silakan login terlebih dahulu.");

  const lama = $("gpPassLama").value.trim();
  const baru = $("gpPassBaru").value.trim();
  if (!baru) return showToast("Kata sandi baru tidak boleh kosong.");

  const users = DB.getUsers();
  const idx = users.findIndex((x) => norm(x.user) === norm(session.user));
  if (idx === -1) return showToast("Akun tidak ditemukan.");

  const currentPass = users[idx].pass;
  if (currentPass && lama !== currentPass) {
    return showToast("Kata sandi lama tidak sesuai!");
  }

  users[idx] = { ...users[idx], pass: baru };
  DB.saveUsers(users);
  const updatedSession = { ...session, pass: baru };
  DB.saveSession(updatedSession);
  resetDrawerPassForm();
  showToast("Kata sandi berhasil diperbarui & disinkronkan!");
});

$("formAuth").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = $("authUser").value.trim(), p = $("authPass").value.trim();
  const users = DB.getUsers();
  if (authMode === "daftar") {
    if (users.some((x) => norm(x.user) === norm(u))) return showToast("Username sudah terdaftar!");
    const newUser = { user: u, pass: p, role: "member" };
    users.push(newUser); DB.saveUsers(users); DB.saveSession(newUser);
    showToast("Akun Member berhasil dibuat & otomatis login!");
  } else {
    const found = users.find((x) => norm(x.user) === norm(u) && x.pass === p);
    if (!found) return showToast("Username atau kata sandi salah!");
    DB.saveSession(found); showToast(`Selamat datang, ${found.user}!`);
  }
  e.target.reset(); updateAuthUI();
});

function populateMapelDropdown() {
  const seen = new Set();
  const optionsGuru = [];
  Object.values(JADWAL).forEach((hari) => {
    hari.forEach((r) => {
      if (r[2] && r[2] !== "-" && !seen.has(r[1])) {
        seen.add(r[1]);
        optionsGuru.push(`<option value="${esc(r[1])}">${esc(r[1])} — ${esc(r[2])}</option>`);
      }
    });
  });
  $("lgMapel").innerHTML = optionsGuru.join("");

  if ($("daftarMuridList")) {
    $("daftarMuridList").innerHTML = [...DAFTAR_MURID]
      .sort()
      .map((nama) => `<option value="${esc(nama)}"></option>`)
      .join("");
  }
}

$("formLaporGuru").addEventListener("submit", (e) => {
  e.preventDefault();
  const s = DB.getSession();
  if (!s || (s.role !== "member" && s.role !== "user" && s.role !== "admin")) {
    return showToast("Hanya akun Member atau Admin yang dapat mengirim laporan presensi!");
  }
  const mapel = $("lgMapel").value, status = $("lgStatus").value, key = todayKey();
  const logs = DB.getGuruLogs();
  logs[`${key}__${norm(mapel)}`] = { tgl: key, mapel, status, pelapor: s.user, waktu: new Date().toLocaleTimeString("id-ID") };
  DB.saveGuruLogs(logs); renderPresensi(); showToast(`Laporan ${mapel} disimpan & disinkronkan!`);
});

$("formLaporMurid").addEventListener("submit", (e) => {
  e.preventDefault();
  const s = DB.getSession();
  if (!s || (s.role !== "member" && s.role !== "user" && s.role !== "admin")) {
    return showToast("Hanya akun Member atau Admin yang dapat mengirim laporan presensi!");
  }
  const nama = $("lmNama").value.trim(), status = $("lmStatus").value, ket = $("lmKet").value.trim(), key = todayKey();
  const logs = DB.getMuridLogs();
  logs[`${key}__${norm(nama)}`] = { tgl: key, nama, status, ket, pelapor: s.user, waktu: new Date().toLocaleTimeString("id-ID") };
  DB.saveMuridLogs(logs); e.target.reset(); renderPresensi(); showToast(`Laporan ${nama} disimpan & disinkronkan!`);
});

/* ===== BACKUP CSV & JSON ===== */
function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename; a.click(); URL.revokeObjectURL(a.href);
}
$("btnBackupJSON").addEventListener("click", () => {
  downloadFile(JSON.stringify({ tanggalBackup: new Date().toISOString(), guru: DB.getGuruLogs(), murid: DB.getMuridLogs(), prestasi: DB.getPrestasi() }, null, 2), `backup-kelas-xf-${todayKey()}.json`, "application/json");
  showToast("Backup JSON berhasil diunduh!");
});
$("btnBackupCSV").addEventListener("click", () => {
  let csv = "Jenis,Tanggal,Nama/Mapel,Status,Keterangan,Pelapor,Waktu\n";
  Object.values(DB.getGuruLogs()).forEach((g) => csv += `Guru,${g.tgl},"${g.mapel}",${g.status},"",${g.pelapor},${g.waktu}\n`);
  Object.values(DB.getMuridLogs()).forEach((m) => csv += `Murid,${m.tgl},"${m.nama}",${m.status},"${m.ket || ""}",${m.pelapor},${m.waktu}\n`);
  downloadFile(csv, `presensi-kelas-xf-${todayKey()}.csv`, "text/csv;charset=utf-8;");
  showToast("Backup CSV (Excel) berhasil diunduh!");
});

/* ===== STRUKTUR & LIVE SEARCH ===== */
function renderStruktur(query = "") {
  const q = norm(query);
  $("strukturBox").innerHTML = STRUKTUR.map((d) => {
    const orang = d.orang.filter((o) => !q || norm(o.nama).includes(q) || norm(o.jabatan).includes(q) || norm(d.divisi).includes(q));
    if (!orang.length) return "";
    return `
      <h3 class="divisi-title f1">${esc(d.divisi)}</h3>
      <div class="orang-grid">
        ${orang.map((o) => {
          const ini = o.nama.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
          let avatarHtml = "";
          if (Array.isArray(o.foto)) {
            avatarHtml = `<div class="avatar-ganda">${o.foto.map((src) =>
              `<div class="avatar f1"><img src="${esc(src)}" alt="${esc(o.nama)}" onerror="this.parentNode.textContent='${ini}'"></div>`
            ).join("")}</div>`;
          } else if (o.foto) {
            avatarHtml = `<div class="avatar f1"><img src="${esc(o.foto)}" alt="${esc(o.nama)}" onerror="this.parentNode.textContent='${ini}'"></div>`;
          } else {
            avatarHtml = `<div class="avatar f1">${ini}</div>`;
          }
          return `<div class="o-card">${avatarHtml}<b>${esc(o.nama)}</b><span>${esc(o.jabatan)}</span></div>`;
        }).join("")}
      </div>`;
  }).join("") || `<p class="sec-sub">Tidak ditemukan hasil untuk "${esc(query)}".</p>`;
  observeStrukturReveal();
}
$("searchStruktur").addEventListener("input", (e) => renderStruktur(e.target.value));

/* ===== SCROLL REVEAL UNTUK STRUKTUR KELAS ===== */
let strukturObserver = null;
function observeStrukturReveal() {
  const items = document.querySelectorAll("#strukturBox .divisi-title, #strukturBox .o-card");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("show"));
    return;
  }

  if (strukturObserver) strukturObserver.disconnect();
  strukturObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"
  });

  items.forEach((el, idx) => {
    el.classList.add("reveal-scroll");
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    strukturObserver.observe(el);
  });
}

/* ===== REFRESH & MUSIK LATAR ===== */
$("btnRefresh")?.addEventListener("click", () => {
  $("btnRefresh").classList.add("putar");
  setTimeout(() => location.reload(), 250);
});

(function () {
  const PLAYLIST = ["lagu1.mp3", "lagu2.mp3", "lagu3.mp3", "lagu4.mp3", "lagu5.mp3"];
  const lagu = $("lagu"), btn = $("btnMusik");
  if (!lagu || !btn) return;
  let idx = Math.floor(Math.random() * PLAYLIST.length);
  lagu.src = PLAYLIST[idx];
  lagu.volume = 0.4;
  const updateIcon = () => btn.textContent = lagu.paused ? "🔇" : "🔊";
  btn.addEventListener("click", () => {
    if (lagu.paused) lagu.play().then(updateIcon).catch(() => showToast("File lagu1.mp3 - lagu5.mp3 belum termuat di repository."));
    else { lagu.pause(); updateIcon(); }
  });
  lagu.addEventListener("ended", () => {
    idx = (idx + 1) % PLAYLIST.length;
    lagu.src = PLAYLIST[idx];
    lagu.play().catch(() => {});
  });
})();

/* ===== MODE MAINTENANCE + LOGIN ADMIN + SIMPAN SETTING ===== */
function applyMaintenanceUI() {
  const screen = $("maintenanceScreen");
  if (!screen) return;

  const laguMaint = $("laguMaint");
  const btnMusik = $("btnMaintMusik");
  if (laguMaint) laguMaint.volume = 0.4;

  const mt = DB.getMaint();
  const isMaintOn = mt.active || MAINTENANCE_MODE;
  const session = DB.getSession();
  const isAdmin = session && session.role === "admin";
  const bypassed = sessionStorage.getItem("xf_maint_bypass") === "1";

  const updateIcon = () => {
    if (btnMusik && laguMaint) {
      btnMusik.textContent = laguMaint.paused ? "🔇 Putar Lagu" : "🔊 Jeda Lagu";
    }
  };

  if (isMaintOn && !isAdmin && !bypassed) {
    $("maintMsg").textContent = mt.msg || MAINTENANCE_PESAN;
    screen.style.display = "grid";
    document.body.style.overflow = "hidden";
    laguMaint?.play().then(updateIcon).catch(() => updateIcon());
  } else {
    screen.style.display = "none";
    document.body.style.overflow = "";
    laguMaint?.pause();
  }
}

$("btnMaintMusik")?.addEventListener("click", () => {
  const laguMaint = $("laguMaint");
  if (!laguMaint) return;
  if (laguMaint.paused) {
    laguMaint.play()
      .then(() => $("btnMaintMusik").textContent = "🔊 Jeda Lagu")
      .catch(() => showToast("File musik/maintenance.mp3 tidak ditemukan."));
  } else {
    laguMaint.pause();
    $("btnMaintMusik").textContent = "🔇 Putar Lagu";
  }
});

$("btnToggleMaintLogin")?.addEventListener("click", () => {
  const f = $("formMaintLogin");
  if (f) f.style.display = f.style.display === "none" ? "flex" : "none";
});

$("formMaintLogin")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = $("mlUser").value.trim();
  const p = $("mlPass").value.trim();
  const found = DB.getUsers().find((x) => norm(x.user) === norm(u) && x.pass === p && x.role === "admin");
  if (!found) {
    showToast("Akun bukan Admin atau sandi salah!");
    return;
  }
  DB.saveSession(found);
  sessionStorage.setItem("xf_maint_bypass", "1");
  e.target.reset();
  updateAuthUI();
  applyMaintenanceUI();
  showToast("Login Admin berhasil! Kamu bisa mengelola web sekarang.");
});

$("formMaintSetting")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const active = $("msMode").value === "on";
  const msg = $("msPesan").value.trim() || MAINTENANCE_PESAN;
  DB.saveMaint({ active, msg });
  applyMaintenanceUI();
  showToast(active ? "Mode Maintenance DIAKTIFKAN (Real-time)." : "Mode Maintenance DIMATIKAN (Real-time).");
});

/* ===== AUTO-MATIKAN SOUND SAAT KELUAR WEB / TUTUP TAB / LAYAR MATI ===== */
function stopAllAudio() {
  const lagu = $("lagu");
  const btnMusik = $("btnMusik");
  if (lagu && !lagu.paused) {
    lagu.pause();
    if (btnMusik) btnMusik.textContent = "🔇";
  }

  const laguMaint = $("laguMaint");
  const btnMaintMusik = $("btnMaintMusik");
  if (laguMaint && !laguMaint.paused) {
    laguMaint.pause();
    if (btnMaintMusik) btnMaintMusik.textContent = "🔇 Putar Lagu";
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopAllAudio();
});
window.addEventListener("pagehide", stopAllAudio);
window.addEventListener("beforeunload", stopAllAudio);

/* ===== EVENT SIMPAN PENGATURAN STATUS HARI (ADMIN) ===== */
if ($("formStatusHari")) {
  $("formStatusHari").addEventListener("submit", (e) => {
    e.preventDefault();
    const mode = $("shMode").value;
    const ket = $("shKet").value.trim();
    DB.saveStatusHari({ mode, ket });
    renderPresensi();
    showToast(`Status hari diperbarui (Real-time): ${mode.toUpperCase()}`);
  });
}

/* ===== JALANKAN ===== */
populateMapelDropdown();
renderPresensi();
renderJadwal(activeDay);
renderStruktur();
updateAuthUI();
applyMaintenanceUI();
startFirebaseListeners();