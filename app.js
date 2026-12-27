<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kelas X F — SMAN 3 Kota Sukabumi</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Header -->
  <header class="topbar">
    <div class="brand f1" onclick="goToPage('beranda')">KELAS.X F</div>
    <div class="top-actions">
      <button id="btnRefresh" class="icon-btn" title="Refresh">↻</button>
      <button id="btnMusik" class="icon-btn" title="Musik Latar">🔇</button>
      <button id="btnMenu" class="icon-btn menu-btn" aria-expanded="false" title="Menu">☰</button>
    </div>
  </header>

  <!-- Drawer Menu -->
  <div id="drawerOverlay" class="drawer-overlay"></div>
  <aside id="drawer" class="drawer">
    <div class="drawer-account-panel">
      <div id="drawerUserBadge" class="drawer-user-header">Belum login</div>
      <div id="drawerAccountActions" class="drawer-account-actions">
        <button id="btnDrawerLogin" type="button" class="btn-primary full">Masuk</button>
        <div id="drawerLoggedActions" class="drawer-logged-row" style="display:none;">
          <button id="btnDrawerGantiPass" type="button" class="btn-outline">Ganti Sandi</button>
          <button id="btnDrawerLogout" type="button" class="btn-logout-mini">Keluar</button>
        </div>
        <form id="formDrawerGantiPass" class="drawer-pass-form" style="display:none;">
          <input id="gpPassLama" type="password" placeholder="Kata sandi lama" required />
          <input id="gpPassBaru" type="password" placeholder="Kata sandi baru" required />
          <div class="drawer-pass-btns">
            <button type="submit" class="btn-gold">Simpan</button>
            <button id="btnBatalGantiPass" type="button" class="btn-outline">Batal</button>
          </div>
        </form>
      </div>
    </div>
    <nav class="drawer-nav" aria-label="Menu navigasi">
      <a href="#" data-nav="beranda" class="active">Beranda</a>
      <a href="#" data-nav="guru">Presensi Guru</a>
      <a href="#" data-nav="murid">Presensi Murid</a>
      <a href="#" data-nav="jadwal">Jadwal Pelajaran</a>
      <a href="#" data-nav="prestasi">Prestasi Kelas</a>
      <a href="#" data-nav="struktur">Struktur Kelas</a>
      <a href="#" data-nav="galeri">Galeri</a>
      <a href="#" data-nav="lapor">Lapor Presensi</a>
    </nav>
  </aside>

  <!-- Konten Utama -->
  <main class="container">
    <!-- Beranda -->
    <section id="sec-beranda" class="page active">
      <div id="sapaanBeranda" class="sapaan-box">Halo, Selamat Malam, Tamu!</div>
      <div class="hero">
        <span class="pill">• SMA NEGERI 3 KOTA SUKABUMI</span>
        <h1>Pantau Kehadiran &amp; Prestasi Kelas Kita</h1>
        <p id="tglHariIni" class="muted"></p>
        <div class="hero-actions">
          <button class="btn-gold" data-goto="lapor">ISI LAPORAN</button>
          <button class="btn-outline" data-goto="prestasi">LIHAT PRESTASI</button>
        </div>
      </div>
      <div id="ringkasanGrid" class="stats-grid"></div>
    </section>

    <!-- Presensi Guru -->
    <section id="sec-guru" class="page">
      <h2 class="sec-title f1">Presensi Guru</h2>
      <p id="guruSub" class="sec-sub"></p>
      <div class="table-wrap card">
        <table>
          <thead><tr><th>Jam</th><th>Mata Pelajaran</th><th>Guru</th><th>Status</th></tr></thead>
          <tbody id="guruBody"></tbody>
        </table>
      </div>
    </section>

    <!-- Presensi Murid -->
    <section id="sec-murid" class="page">
      <h2 class="sec-title f1">Presensi Murid</h2>
      <p id="muridSub" class="sec-sub"></p>
      <div id="muridStats" class="m-stats-grid"></div>
      <div class="progress-wrap"><div id="muridBar" class="progress-bar"></div></div>
      <div id="muridAbsen" class="card"></div>
    </section>

    <!-- Jadwal -->
    <section id="sec-jadwal" class="page">
      <h2 class="sec-title f1">Jadwal Pelajaran</h2>
      <div id="jadwalTabs" class="tabs"></div>
      <div class="table-wrap card">
        <table>
          <thead><tr><th>Jam</th><th>Mata Pelajaran</th><th>Guru</th><th>Status</th></tr></thead>
          <tbody id="jadwalBody"></tbody>
        </table>
      </div>
    </section>

    <!-- Prestasi -->
    <section id="sec-prestasi" class="page">
      <h2 class="sec-title f1">Prestasi Kelas</h2>
      <div id="prestasiStats" class="stats-grid"></div>
      <div class="filters">
        <div id="filterLingkup" class="chip-group">
          <button class="chip active" data-val="semua">Semua</button>
          <button class="chip" data-val="Dalam Sekolah">Dalam Sekolah</button>
          <button class="chip" data-val="Luar Sekolah">Luar Sekolah</button>
        </div>
        <div id="filterPeserta" class="chip-group">
          <button class="chip active" data-val="semua">Semua</button>
          <button class="chip" data-val="Individu">Individu</button>
          <button class="chip" data-val="Kelas/Kelompok">Kelas/Kelompok</button>
        </div>
      </div>
      <div id="boxTambahPrestasi" class="card" style="display:none; margin-bottom:16px;">
        <h3>Tambah Prestasi (Admin)</h3>
        <form id="formPrestasi" class="form-grid">
          <input id="pJudul" placeholder="Judul Prestasi" required />
          <input id="pPeraih" placeholder="Peraih" required />
          <input id="pJuara" placeholder="Juara (mis. Juara 1)" required />
          <select id="pLingkup"><option>Dalam Sekolah</option><option>Luar Sekolah</option></select>
          <select id="pPeserta"><option>Kelas/Kelompok</option><option>Individu</option></select>
          <input id="pTgl" type="date" required />
          <button type="submit" class="btn-gold">Simpan Prestasi</button>
        </form>
      </div>
      <div id="prestasiGrid" class="prestasi-grid"></div>
    </section>

    <!-- Struktur -->
    <section id="sec-struktur" class="page">
      <h2 class="sec-title f1">Struktur Kelas</h2>
      <input id="searchStruktur" class="search-input" placeholder="Cari nama, jabatan, atau mapel..." />
      <div id="strukturBox"></div>
    </section>

    <!-- Galeri -->
    <section id="sec-galeri" class="page">
      <h2 class="sec-title f1">Galeri &amp; Info Kelas</h2>
      <figure class="card galeri-fig">
        <img src="assets/Foto-Bersama.jpg" alt="Foto Bersama Kelas X F" />
        <div class="galeri-placeholder" style="display:none;">Foto belum tersedia</div>
      </figure>
      <p class="slogan f1">#WERACEASONE</p>
    </section>

    <!-- Lapor Presensi -->
    <section id="sec-lapor" class="page">
      <h2 class="sec-title f1">Lapor Presensi Web</h2>
      <p class="sec-sub">Pengganti Google Form dengan sistem sekali login &amp; anti-ganda otomatis.</p>

      <div id="authBox" class="card auth-card">
        <div class="auth-tabs">
          <button id="tabLogin" class="auth-tab active">Masuk</button>
          <button id="tabDaftar" class="auth-tab">Buat Akun</button>
        </div>
        <form id="formAuth" class="form-stack">
          <input id="authUser" placeholder="Username" required />
          <input id="authPass" type="password" placeholder="Kata Sandi" required />
          <button id="btnAuthSubmit" type="submit" class="btn-gold full">Masuk</button>
        </form>
        <p class="muted small" style="margin-top:10px; text-align:center;">Masuk menggunakan akun yang terdaftar.</p>
      </div>

      <div id="laporArea" style="display:none;">
        <div class="card user-bar">
          <div>Login sebagai <b id="lblUserAktif"></b> (<span id="lblRoleBadge"></span>)</div>
          <button id="btnLogout" class="btn-outline">Keluar</button>
        </div>

        <div class="lapor-grid">
          <div class="card">
            <h3>Lapor Kehadiran Guru</h3>
            <form id="formLaporGuru" class="form-stack">
              <select id="lgMapel" required></select>
              <select id="lgStatus">
                <option value="hadir">Hadir</option>
                <option value="sakit">Sakit</option>
                <option value="izin">Izin</option>
                <option value="alpa">Alpa</option>
              </select>
              <button type="submit" class="btn-gold">Simpan Laporan Guru</button>
            </form>
          </div>
          <div class="card">
            <h3>Lapor Ketidakhadiran Murid</h3>
            <form id="formLaporMurid" class="form-stack">
              <input id="lmNama" list="daftarMuridList" placeholder="Nama Murid" required />
              <datalist id="daftarMuridList"></datalist>
              <select id="lmStatus">
                <option value="sakit">Sakit</option>
                <option value="izin">Izin</option>
                <option value="alpa">Alpa</option>
                <option value="dispensasi">Dispensasi</option>
              </select>
              <input id="lmKet" placeholder="Keterangan (opsional)" />
              <button type="submit" class="btn-gold">Simpan Laporan Murid</button>
            </form>
          </div>
        </div>

        <div id="statusHariBox" class="card" style="display:none; margin-top:16px;">
          <h3>Pengaturan Admin</h3>
          <form id="formStatusHari" class="form-grid" style="margin-bottom:14px;">
            <select id="shMode">
              <option value="normal">Normal</option>
              <option value="libur">Libur Khusus</option>
              <option value="pjj">Mode PJJ</option>
              <option value="pulang_cepat">Pulang Cepat</option>
            </select>
            <input id="shKet" placeholder="Keterangan status hari" />
            <button type="submit" class="btn-gold">Simpan Status Hari</button>
          </form>
          <form id="formMaintSetting" class="form-grid" style="margin-bottom:14px;">
            <select id="msMode">
              <option value="off">Maintenance OFF</option>
              <option value="on">Maintenance ON</option>
            </select>
            <input id="msPesan" placeholder="Pesan maintenance" />
            <button type="submit" class="btn-primary">Simpan Maintenance</button>
          </form>
          <div class="backup-actions">
            <button id="btnBackupJSON" type="button" class="btn-outline">Backup JSON</button>
            <button id="btnBackupCSV" type="button" class="btn-outline">Backup CSV (Excel)</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Follow on Social Media (Muncul di Tiap Halaman / Slide) -->
  <section id="socialMediaBar" class="social-bar" aria-label="Follow on social media">
    <div class="social-heading f1">FOLLOW ON SOCIAL MEDIA</div>
    <div class="social-links">
      <a class="social-btn ig" href="https://www.instagram.com/forzaverse_?utm_source=qr&amp;vrfl=ZmZpMjNldnU3cjY=" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/>
        </svg>
        <span>Instagram</span>
      </a>
      <a class="social-btn tt" href="https://www.tiktok.com/@x.6fantasticlass" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M16.5 3c.5 2 1.8 3.3 3.8 3.7v3.1c-1.4 0-2.7-.4-3.8-1.1V15a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 1.9 2.7V3h3.1Z"/>
        </svg>
        <span>TikTok</span>
      </a>
      <a class="social-btn yt" href="https://www.youtube.com/@X-ForzaVerse" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
          <polygon points="10,8.8 16,12 10,15.2" fill="currentColor"/>
        </svg>
        <span>YouTube</span>
      </a>
      <a class="social-btn wa" href="https://www.whatsapp.com/channel/0029Vb9QIPiHgZWVJEgcJX1p" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Channel">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" stroke-width="2" d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-3.9A8 8 0 1 1 20 11.5Z"/>
          <path fill="currentColor" d="M9.4 7.8c.2-.4.5-.4.8-.4h.6c.2 0 .5.1.6.4l.9 2.1c.1.2.1.5-.1.7l-.5.6c-.1.2-.2.4 0 .6.3.6.9 1.3 1.6 1.8.8.5 1.4.7 1.7.8.2.1.4 0 .6-.2l.6-.7c.2-.2.4-.2.7-.1l2 1c.2.1.4.3.4.5 0 .4-.2 1.1-.6 1.5-.4.4-1 .6-1.7.6-.8 0-1.9-.3-3.4-1.2-1.5-.9-2.7-2.1-3.4-3.5-.8-1.4-1-2.5-.9-3.3.1-.7.4-1.2.7-1.5Z"/>
        </svg>
        <span>WhatsApp Channel</span>
      </a>
    </div>
  </section>

  <footer>Develop by <b>Divisi Hubungan Masyarakat</b> &middot; Kelas X F SMAN 3 Sukabumi</footer>

  <!-- Mode Maintenance -->
  <div id="maintenanceScreen" class="maint-screen" style="display:none;">
    <div class="card maint-card">
      <h2 class="f1">Sedang Maintenance</h2>
      <p id="maintMsg"></p>
      <div class="maint-actions">
        <button id="btnMaintMusik" class="btn-outline">🔇 Putar Lagu</button>
        <button id="btnToggleMaintLogin" class="btn-gold">Login Admin</button>
      </div>
      <form id="formMaintLogin" class="form-stack" style="display:none; margin-top:12px;">
        <input id="mlUser" placeholder="Username Admin" required />
        <input id="mlPass" type="password" placeholder="Kata Sandi" required />
        <button type="submit" class="btn-gold">Masuk Admin</button>
      </form>
    </div>
  </div>

  <!-- Audio & Toast -->
  <audio id="lagu" preload="none"></audio>
  <audio id="laguMaint" src="musik/maintenance.mp3" loop preload="none"></audio>
  <div id="toast" class="toast"></div>

  <!-- Firebase SDK (Compat Mode agar langsung jalan di HTML/JS) -->
  <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
  <script src="app.js"></script>
</body>
</html>