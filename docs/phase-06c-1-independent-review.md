# Phase 06C.1 — Independent Codex Review

**Tanggal** 26 Desember 2026 · **Objek** Prototipe 06B.6 · **Reviewer** Codex

**Verdict — NOT READY untuk Phase 07.** Tiga temuan P0 masih terbuka. Pertahankan Hybrid 45/40/15 dan dua proyek unggulan, SIPINTAR dan PANJIR. Fokus perbaikan ada pada privasi dan navigasi keyboard.

Laporan ini merekam kondisi saat review. Nomor baris mengacu pada snapshot lokal sebelum remediasi. Belum ada commit yang dapat dijadikan referensi. Review berlangsung tanpa mengubah source, mengakses aplikasi live, memasang paket, atau melakukan deployment. Laporan ini dibuat setelah review atas permintaan owner.

## P0 — Penghambat Phase 07

### P0-01 · Tinggi — Identitas dan informasi operasional pada screenshot SIPINTAR

**Bukti.** [Homepage baris 142](../prototype/v2/index.html#L142) dan [detail SIPINTAR baris 77](../prototype/v2/projects/sipintar.html#L77), 120, 131, 144, dan 155 memuat screenshot aplikasi. Dashboard menampilkan identitas pengguna. Tinjauan visual skala kecil atas 11 screenshot juga memperlihatkan daftar rekening dan transaksi. Keaslian data belum dipastikan. [Manifest aset](../prototype/assets/manifest.json) masih mencatat persetujuan publikasi sebagai `pending`.

**Dampak.** File asli dapat ikut masuk Git atau disalin ke build saat migrasi. Menutupi bagian gambar lewat CSS tetap memungkinkan pengunjung mengunduh file asli.

**Kriteria penutupan**

- [ ] Koordinasikan penyimpanan sumber sensitif di luar working tree dengan owner, termasuk gambar yang tidak digunakan.
- [ ] Ganti referensi dengan placeholder aman, data sintetis, atau gambar yang sudah disunting permanen.
- [ ] Periksa seluruh gambar pengganti pada resolusi penuh dan catat persetujuan sebelum publikasi.

### P0-02 · Tinggi — Kontak pribadi tersimpan dalam dokumentasi

**Bukti.** [project-state.md baris 12](project-state.md#L12), 20, 25, dan 32 memuat nilai kontak pribadi secara literal. Saat review, branch `main` belum memiliki commit, indeks Git kosong, dan remote `origin` terdaftar. Dokumentasi dan screenshot SIPINTAR termasuk file untracked yang tidak diabaikan Git.

**Dampak.** Kontak dapat ikut masuk commit pertama. Kondisi Git lokal tidak membuktikan ada atau tidaknya publikasi di tempat lain.

**Kriteria penutupan**

- [ ] Ganti nilai kontak dengan keterangan status izin publikasi.
- [ ] Periksa kembali dokumentasi dan daftar file calon commit tanpa mencetak nilai sensitif. Staging tetap wewenang owner.

### P0-03 · Tinggi — Fokus masuk ke panel proyek tertutup

**Bukti.** Pada Chromium 360 px, fokuskan tombol PANJIR saat tertutup lalu tekan Tab. Fokus berpindah ke `.cta-link` dalam panel setinggi **0 px**. [CSS baris 426–442](../prototype/v2/styles.css#L426) menyembunyikan isi secara visual. [JS baris 49–57](../prototype/v2/app.js#L49) mengubah state tanpa mengeluarkan tautan dari urutan fokus. Lihat [markup PANJIR](../prototype/v2/index.html#L180).

**Dampak.** Pengguna keyboard kehilangan indikator fokus dan dapat mengaktifkan tautan yang tidak terlihat.

**Kriteria penutupan**

- [ ] Sinkronkan `aria-expanded` dengan `inert` atau `hidden` saat inisialisasi dan setiap perubahan state.
- [ ] Uji Tab dan Shift+Tab untuk kedua panel sebelum dan sesudah dibuka atau ditutup. Pastikan fokus selalu terlihat.
- [ ] Pertahankan akses ke isi kedua panel tanpa JavaScript dan tambahkan uji regresi.

## P1 — Penghambat rilis publik

| ID dan tingkat | Bukti dan dampak | Tindakan |
| --- | --- | --- |
| 01 · Tinggi | [app.js:3–6](../prototype/v2/app.js#L3) memasang `js-enabled` sebelum membaca storage. Jika akses gagal, inisialisasi kontrol dapat terhenti. | Tangani kegagalan baca dan tulis storage. Aktifkan interaksi setelah handler siap. |
| 02 · Sedang | [index.html:23–63](../prototype/v2/index.html#L23). Pada 360 px tanpa JS, tidak ada tautan navigasi utama yang terlihat. | Sediakan navigasi HTML yang tetap tersedia ketika JS mati. |
| 03 · Sedang | [index.html:79](../prototype/v2/index.html#L79). Kartu identitas terlihat pada portrait. Keterbacaan detailnya belum dipastikan. | Potong permanen bagian kartu atau gunakan foto lain dengan persetujuan owner. |
| 04 · Sedang | [index.html:7–12](../prototype/v2/index.html#L7) memuat Google Fonts eksternal. Tampilan akhir dan ketergantungan jaringan belum diuji. | Setelah izin owner, host WOFF2 berlisensi secara lokal, gunakan font-display swap dan ukur CLS. |
| 05 · Tinggi | [Kebijakan keamanan:38–43](security-policy.md#L38) menetapkan CSP. Konfigurasi header deployment belum ditemukan. Inline style masih ada di homepage baris 120, 158, 211, dan 286. | Pindahkan style ke CSS. Terapkan CSP dan header keamanan, lalu verifikasi respons deployment yang diizinkan. |
| 06 · Tinggi | [content.config.ts:18–30](../src/content.config.ts#L18) memvalidasi data. Halaman produksi belum menerapkan filter publikasi. | Gunakan selector terpusat untuk data published, termasuk item skill, route proyek, metadata, dan sitemap. Uji bahwa draft tidak lolos build publik. |
| 07 · Sedang | [portfolio.ts:23–25](../src/schemas/portfolio.ts#L23) hanya mengecek format tanggal. Nilai kalender yang keliru dapat diterima. | Validasi tanggal kalender, presisi tahun atau bulan, dan urutan periode. |
| 08 · Sedang | [Homepage:154](../prototype/v2/index.html#L154), [resume:323–325](../prototype/v2/index.html#L323), [SIPINTAR:177](../prototype/v2/projects/sipintar.html#L177), [PANJIR:148](../prototype/v2/projects/panjir.html#L148) masih menampilkan catatan internal atau placeholder. | Sembunyikan bagian yang belum siap dari halaman publik. |
| 09 · Sedang | [ESLint:16](../eslint.config.mjs#L16) dan [Prettier:12](../.prettierignore#L12) mengecualikan prototipe. | Migrasikan JS menjadi TypeScript dalam cakupan pemeriksaan produksi. |
| 10 · Sedang | [smoke.spec.ts:3–14](../tests/smoke.spec.ts#L3) hanya memeriksa fondasi Astro. Regresi prototipe dapat terlewat. | Tambahkan pengujian homepage, detail, keyboard, tanpa JS, dan isolasi draft. |
| 11 · Sedang | [Homepage:142](../prototype/v2/index.html#L142) dan baris 196 merujuk dua PNG dengan total sekitar 641 KB. Transfer awal belum diukur. | Optimalkan gambar, gunakan sumber responsif dan lazy loading di bawah fold. |
| 12 · Sedang | [Homepage:168](../prototype/v2/index.html#L168) dan baris 221 menyertakan tautan aplikasi, termasuk halaman login. | Konfirmasi izin tautan demo. Prioritaskan akses ke studi kasus yang aman. |

## Desain dan kemudahan penggunaan bagi recruiter

**Penilaian visual reviewer.** Nama besar, aksen biru, garis pemisah, dan ruang kosong membentuk hierarki editorial yang konsisten. Potret memberi identitas personal, meski latar pameran dan lanyard cukup dominan. Tidak terlihat penggunaan berlebihan efek dekoratif atau metrik palsu. Pertahankan navigasi bab dan dua proyek unggulan.

Pada desktop, ringkasan profesional cukup jauh dari nama. Pertimbangkan satu baris fokus karier di dekat nama agar recruiter cepat memahami arah jaringan, sistem, dan keamanan. Di halaman proyek, utamakan kontribusi pribadi dan batas peran dalam tim. Penilaian ini menggunakan font fallback karena permintaan eksternal diblokir.

## Audit konten terhadap CV sumber

PDF sumber dibaca secara lokal. Data berikut konsisten dengan JSON. Prototipe meringkas organisasi dan sertifikasi sehingga tidak menampilkan seluruh tanggal individual.

| Sumber | Detail yang cocok |
| --- | --- |
| [Pendidikan](../src/data/education.json) | Telkom University, Information Systems, 2023–sekarang, IPK 3.55/4.00 |
| [Pengalaman](../src/data/experience.json) | SISJAR Information Systems Security Lab Assistant sejak Februari 2026, Operating Systems Lab Assistant Agustus–Desember 2025, Junior Network Engineer Intern di Diskominfo Kota Depok Mei–Desember 2023 |
| [Organisasi](../src/data/organizations.json) | EIM Laboratory sejak September 2026, HMSI Juni–Desember 2025, Nihon No Matsuri 16 Januari–Juni 2025 |
| [Sertifikasi dan pelatihan](../src/data/certifications.json) | BNSP Junior Network Engineer, MTCNA, dan SAP01 Fundamentals pada 2023, SAP SCM500 pada 2024 |
| [Profil](../src/data/profile.json) | Bahasa Indonesia sebagai bahasa ibu, bahasa Inggris untuk membaca dan menulis |
| [Kompetensi](../src/data/skills.json) | Cisco, MikroTik, Linux, troubleshooting jaringan, keamanan informasi, BPMN 2.0, SAP GUI, dan alat virtualisasi didukung CV |

CV juga mendukung pengalaman mengajar 30+ mahasiswa per semester. Dokumen sertifikat asli dan status berlaku masing-masing belum diperiksa.

CV mencantumkan dua proyek akademik lain. [SIPINTAR](../src/content/projects/sipintar.md) dan [PANJIR](../src/content/projects/panjir.md) tetap menjadi satu-satunya proyek unggulan sesuai arahan owner. Peran full-stack, status deployed, stack web, kontribusi, dan hasil proyek memerlukan bukti proyek atau konfirmasi owner. Tampilkan NOC/SOC sebagai fokus karier sampai pengalaman operasional langsung dikonfirmasi.

PDF asli memuat kontak pribadi dan harus tetap di luar unduhan publik. Pada foto sumber dan portrait provisional, pemeriksaan biner dasar tidak menemukan penanda EXIF, XMP, atau Photoshop. Pemeriksaan ini tidak mencakup semua format metadata.

## Verifikasi aktual dan batasan

| Pemeriksaan | Hasil |
| --- | --- |
| npm run format:check dan npm run lint | Keduanya exit 0. Prototipe dikecualikan. |
| npm run check | 10 file, 0 error, 0 warning, 0 hint |
| tsc --noEmit | Exit 0 |
| npm run build | Exit 0, satu halaman dalam 4,71 detik |
| npm run test:e2e | Exit 0, satu smoke test Chromium lulus. Assertion 613 ms, total 2,4 menit. |
| node --check prototype/v2/app.js | Sintaks valid. Inspeksi manual tidak menemukan innerHTML, eval, atau eksekusi script dinamis di file ini. |
| Git sebelum dan sesudah review | Status sama, belum ada commit atau file tracked |

Playwright mengeluarkan peringatan konflik NO_COLOR dan FORCE_COLOR. Proses preview tertahan saat teardown dan dihentikan reviewer sebelum runner selesai. npm dijalankan offline dengan telemetry Astro dinonaktifkan.

### Matriks Chromium lokal

Script matriks asli tidak ditemukan di repository. Matriks berikut direkonstruksi secara independen pada tinggi 900 px. Tiap sel mencakup tema terang dan gelap.

| Lebar | Homepage | SIPINTAR | PANJIR |
| --- | --- | --- | --- |
| 360 px | 2/2 | 2/2 | 2/2 |
| 390 px | 2/2 | 2/2 | 2/2 |
| 768 px | 2/2 | 2/2 | 2/2 |
| 1024 px | 2/2 | 2/2 | 2/2 |
| 1440 px | 2/2 | 2/2 | 2/2 |
| 1920 px | 2/2 | 2/2 | 2/2 |

**36/36** tanpa overflow horizontal, gambar rusak, atau error console dan halaman. Pemuatan Syne dan Plus Jakarta Sans serta kesamaan breakpoint dengan matriks asli belum diverifikasi.

### Aksesibilitas

- Menu mobile berhasil dibuka dengan Enter. Tab masuk ke tautan, Escape menutup menu dan mengembalikan fokus ke tombol dengan outline terlihat.
- Fokus panel tertutup gagal pada P0-03. Tanpa JS, kedua panel proyek terbuka tetapi navigasi utama mobile hilang.
- Reduced motion menghasilkan scroll behavior auto. Seluruh animasi belum diperiksa.
- Rasio warna muted terhadap latar sekitar 7,62:1 terang dan 8,18:1 gelap. Aksen terhadap latar sekitar 6,14:1 dan 7,65:1. Sumber [token CSS](../prototype/v2/styles.css#L1). State interaksi dan semua kombinasi belum diuji.
- Pada 360 px, tombol tema sekitar 47–49 × 31 px, menu 59 × 36 px, beberapa tautan setinggi 24 px dan tombol panel 320 × 107 px.
- Screen reader, zoom 200% dan 400%, Firefox, WebKit dan perangkat fisik belum diuji. **Kepatuhan WCAG 2.2 AA belum dapat dinyatakan.**

### Isolasi build, dependensi, dan skill

Output hanya berisi `dist/index.html` dan `dist/_astro/index.BYVckZ3B.css`. Tidak ditemukan PDF, portrait, screenshot atau isi proyek draft. Enam JSON dan dua Markdown proyek masih draft. [Halaman Astro](../src/pages/index.astro) masih berupa foundation sehingga pengujian isolasi harus diulang setelah migrasi.

Hasil npm ls offline menunjukkan [Astro 7.5.3](../package-lock.json#L3095) dan [SVGO 4.1.0](../package-lock.json#L6340) sebagai dependensi transitif Astro. **Advisory sebelumnya masih terbuka untuk verifikasi.** Bukti lokal tidak menyediakan rentang versi terdampak. Audit online belum diizinkan.

Ketujuh skill ditemukan di katalog Codex dan hash lokal cocok dengan [skills-lock.json](skills-lock.json). Daftarnya mencakup portfolio-data, portfolio-stack, antislop, humanizer-indonesia, caveman, frontend-design, dan ui-design. Review menggunakan portfolio-data dan antislop. Caveman memakai installed_integrity_hash. Hash ui-design cocok dengan pengurutan case-insensitive. Commit eksternal tercatat di lockfile dan belum dibandingkan langsung dengan upstream.

## Kesiapan migrasi dan P2

Migrasikan header, hero, daftar proyek, panel proyek, fokus kompetensi, riwayat, galeri, navigasi bab dan footer ke komponen Astro. Gunakan typed content, native TypeScript, dan token CSS untuk warna, tipografi, spacing, fokus, serta motion. Lengkapi metadata SEO, canonical URL, social preview, dan sitemap hanya untuk konten yang disetujui.

**Target [PRD NFR-001](PRD.md#L56) belum diukur untuk portofolio produksi.** JS awal ≤ 50 KB gzip, transfer awal ≤ 500 KB, LCP ≤ 2,5 detik, CLS ≤ 0,1, INP ≤ 200 ms, Lighthouse ≥ 95.

**P2 opsional** meliputi positioning hero yang lebih ringkas, kontrol utama setinggi 44 px, diagram 4:3 terverifikasi, indikator bab aktif yang konsisten, script matriks yang dapat dijalankan ulang, dan aturan sorting hash lintas OS yang eksplisit.

## Keputusan owner yang tertunda

- Foto pengganti atau crop aman, izin publikasi email, dan PDF recruiter yang sudah disanitasi.
- Persetujuan gambar pengganti SIPINTAR, ejaan resmi sekolah, kontribusi, arsitektur, hasil proyek, dan izin tautan live.
- Izin verifikasi advisory online serta pengadaan font lokal berlisensi.

## Prompt remediasi untuk Antigravity

> **Phase 06C.2 — Remediasi terarah.** Pertahankan Hybrid 45/40/15 dan hanya SIPINTAR serta PANJIR. Selesaikan P0-01 sampai P0-03 sebelum Phase 07. Koordinasikan karantina screenshot sensitif dengan owner, gunakan aset aman, hapus nilai kontak dari dokumentasi, dan cegah fokus masuk ke panel tertutup. Pertahankan konten tanpa JS. Perbaiki fallback storage dan navigasi mobile. Uji Tab, Shift+Tab, Escape, reduced motion, tanpa JS, matriks responsif, eksposur Git, isolasi dist, dan seluruh quality gate. Laporkan hasil terukur serta batasan. Jangan memasang paket, mengubah Git, mengakses aplikasi live, atau melakukan publikasi. Berhenti setelah remediasi untuk review ulang independen.
