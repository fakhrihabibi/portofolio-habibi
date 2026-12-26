# Product Requirements Document (PRD) — portofolio-habibi

- **Product Name:** `portofolio-habibi`
- **Owner:** Fakhri Muhammad Habibi
- **Visual Direction:** Professional × Technical
- **Professional Focus:** Network Infrastructure, Cybersecurity (NOC/SOC), Web Development, Information Systems
- **Agents:** Antigravity IDE (Primary), Codex (Secondary / Independent Reviewer)
- **Technical Constraints:** Defined in [docs/architecture.md](architecture.md), [docs/design-system.md](design-system.md), and [docs/security-policy.md](security-policy.md) (not duplicated here).

---

## 1. Product Vision
Menyediakan platform portofolio teknis statis yang cepat, aman, dan mudah diakses untuk mempresentasikan kapabilitas rekayasa **Fakhri Muhammad Habibi** di bidang Network Infrastructure, Cybersecurity (NOC/SOC), Web Development, dan Information Systems secara terstruktur dan berbasis bukti.

## 2. Product Objectives
- **OBJ-01:** Menyajikan profil profesional, pengalaman, pendidikan, sertifikasi, dan proyek unggulan dalam format yang mudah dipindai oleh perekrut teknis dan *engineering leads*.
- **OBJ-02:** Mendemonstrasikan kedalaman teknis melalui 2 studi kasus rekayasa (*SIPINTAR* dan *PANJIR*) serta kompetensi Network Infrastructure & Cybersecurity (NOC/SOC) melalui pengalaman, sertifikasi, dan keahlian terverifikasi tanpa klaim yang tidak terverifikasi.
- **OBJ-03:** Memenuhi standar performa, aksesibilitas, dan keamanan situs statis modern sejak rilis MVP.

## 3. Target Audience
1. **HR & Technical Recruiters:** Mencari ringkasan keahlian, pengalaman, dan akses cepat ke resume/kontak.
2. **Network & Infrastructure Engineers:** Mengevaluasi pemahaman infrastruktur jaringan, deployment server, dan operasional sistem.
3. **Cybersecurity Teams (NOC/SOC):** Meninjau kompetensi keamanan aplikasi, arsitektur peran, serta pengalaman dan sertifikasi keamanan yang terverifikasi.
4. **Software Development Teams:** Mengevaluasi arsitektur aplikasi web, desain basis data, integrasi API/GIS, dan pengujian otomatis.

## 4. User Needs
- Memahami fokus keahlian utama dalam < 10 detik di halaman utama.
- Membaca studi kasus proyek dengan konteks masalah, pendekatan teknis, dan hasil yang jelas dan jujur.
- Mengakses informasi kontak dan resume tanpa hambatan di perangkat mobile maupun desktop.
- Menjelajahi situs dengan nyaman dalam mode terang/gelap serta navigasi keyboard.

## 5. User Stories
- **US-001:** Sebagai *engineering lead*, saya ingin melihat daftar proyek unggulan dan membuka studi kasus terstruktur agar dapat menilai kedalaman teknis kandidat.
- **US-002:** Sebagai *recruiter*, saya ingin melihat ringkasan pengalaman, pendidikan, sertifikasi, serta tautan resume dan kontak yang jelas agar dapat menindaklanjuti proses rekrutmen.
- **US-003:** Sebagai pengguna *keyboard-only* atau *screen reader*, saya ingin menavigasi seluruh halaman dan mengganti tema terang/gelap dengan fokus visual yang jelas dan struktur semantik yang benar.
- **US-004:** Sebagai tim keamanan siber atau infrastruktur, saya ingin meninjau pertimbangan keamanan aplikasi, arsitektur deployment, serta riwayat keahlian dan sertifikasi kandidat secara jujur tanpa paparan data sensitif.

## 6. Functional Requirements (P0 — MVP)
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-001** | **Homepage:** Menampilkan identitas profesional, ringkasan 4 fokus keahlian, proyek unggulan, dan CTA menuju studi kasus serta kontak. | P0 |
| **FR-002** | **About & Experience:** Menampilkan profil singkat dan riwayat pengalaman yang telah terkonfirmasi oleh owner. | P0 |
| **FR-003** | **Education & Certifications:** Menampilkan daftar pendidikan dan sertifikasi yang terverifikasi oleh owner. | P0 |
| **FR-004** | **Project Listing:** Menampilkan daftar proyek terkurasi berbasis Astro Content Collections (skema Zod). | P0 |
| **FR-005** | **Two Engineering Case Studies:** Menyediakan halaman detail untuk `SIPINTAR` dan `PANJIR`. | P0 |
| **FR-006** | **Resume & Contact:** Menyediakan akses ke resume (jika disediakan owner) dan kanal kontak publik yang aman tanpa form backend/database. | P0 |
| **FR-007** | **Responsive Layout:** Tata letak *mobile-first* yang berfungsi konsisten di viewport mobile, tablet, dan desktop. | P0 |
| **FR-008** | **Dark / Light Theme:** Pengalih tema gelap/terang yang persisten secara lokal dan menghormati preferensi sistem. | P0 |
| **FR-009** | **SEO:** Metadata halaman (`title`, `description`, Open Graph, canonical URL, `sitemap.xml`, `robots.txt`) yang valid. | P0 |
| **FR-010** | **Security Headers:** Konfigurasi header keamanan statis (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) sesuai [security-policy.md](security-policy.md). | P0 |
| **FR-011** | **Accessibility:** Navigasi keyboard penuh, landmark semantik, `:focus-visible`, kontras WCAG 2.2 AA, dan dukungan `prefers-reduced-motion` sesuai [design-system.md](design-system.md). | P0 |

## 7. Non-Functional Requirements
| ID | Requirement | Reference |
| :--- | :--- | :--- |
| **NFR-001** | **Performance Budgets:** Memenuhi target acceptance (initial homepage JS ≤ 50 KB gzip, transfer ≤ 500 KB, LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms, Lighthouse ≥ 95). | [architecture.md](architecture.md) |
| **NFR-002** | **Static-Only Architecture:** Tanpa runtime backend, database, atau teknologi yang ditunda (*deferred*). | [architecture.md](architecture.md) |
| **NFR-003** | **Type Safety & Code Quality:** Lolos `tsc --noEmit` (`strict`), ESLint, dan Prettier tanpa error. | [architecture.md](architecture.md) |
| **NFR-004** | **Accessibility Compliance Process:** Lolos pengujian otomatis/E2E serta verifikasi manual keyboard dan kontras. | [design-system.md](design-system.md) |
| **NFR-005** | **Privacy & Responsible Security:** Tidak mempublikasikan kredensial, API key, IP internal, data siswa/transaksi keuangan SIPINTAR, dokumen CV privat, nomor telepon pribadi, atau klaim akurasi/real-time PANJIR tanpa bukti. | [security-policy.md](security-policy.md) |
| **NFR-006** | **Maintainability:** Konten terpisah dalam Markdown + Zod schema sehingga pembaruan konten tidak memerlukan perubahan kode inti. | [architecture.md](architecture.md) |

## 8. Information Architecture
- `/` — Homepage (Hero, Focus Areas, Featured Projects, Experience/Skills Summary, Contact CTA)
- `/about` — About, Experience, Education, and Certifications
- `/projects` — Project Listing
- `/projects/[slug]` — Case Studies (`sipintar`, `panjir`)
- `/contact` (atau section terdedikasi + tautan Resume)

> **Localization:** Bahasa Inggris (*English*) ditetapkan sebagai bahasa publikasi awal, dengan struktur konten yang disiapkan untuk lokalisasi Inggris/Indonesia di fase lanjutan tanpa dependensi library terjemahan tambahan.

## 9. Content Requirements
- **Source-of-Truth Rule:** Dilarang mengarang pencapaian pribadi, metrik proyek, atau pengalaman teknis. Informasi yang belum dikonfirmasi owner ditandai `[Pending Owner Confirmation]` dan **tidak boleh dipublikasikan** sebelum disetujui owner.
- **Data yang Memerlukan Konfirmasi Owner Sebelum Publikasi:**
  - Detail kronologis pengalaman kerja/organisasi `[Pending Owner Confirmation]`.
  - Daftar institusi pendidikan, tahun, dan nomor/judul sertifikasi resmi `[Pending Owner Confirmation]`.
  - Deskripsi teknis, arsitektur, peran spesifik, dan hasil terverifikasi untuk `SIPINTAR` dan `PANJIR` `[Pending Owner Confirmation]`.
  - File resume dan kanal kontak publik resmi `[Pending Owner Confirmation]`.

## 10. Feature Prioritization
- **P0 — MVP:** `FR-001` s.d. `FR-011` (Homepage, About & experience, Education & certifications, Project listing, Two engineering case studies, Resume & contact, Responsive layout, Dark/light theme, SEO, Security headers, Accessibility).
- **P1 — Enhancement:** Interactive SVG competency network, English/Indonesian localization, Project filtering, Lightweight motion.
- **P2 — Future:** Technical blog, Lab showcase, Advanced animations, Command palette.
- **P3 — Out of MVP:** Three.js and 3D visualization, Admin dashboard, Authentication, Database, Dynamic CMS.

## 11. Acceptance Criteria (Measurable & Testable)
- **AC-001 (`FR-001`–`FR-005`):** Build statis Astro (`npm run build`) menghasilkan seluruh rute MVP (`/`, `/about`, `/projects`, dan 2 rute studi kasus: `sipintar`, `panjir`) tanpa error validasi skema Zod.
- **AC-002 (`FR-007`):** Playwright memverifikasi tidak ada *horizontal overflow* (`scrollWidth <= innerWidth`) pada viewport `375x812` (mobile) dan `1280x800` (desktop) di seluruh halaman MVP.
- **AC-003 (`FR-008`):** Toggle tema mengubah state tema DOM (`dark`/`light`) dan mempertahankan pilihan setelah *page reload* melalui penyimpanan lokal.
- **AC-004 (`FR-009`):** Setiap halaman HTML hasil build memiliki tag `<title>`, `<meta name="description">`, dan `<link rel="canonical">` yang unik dan tidak kosong.
- **AC-005 (`FR-010`):** Konfigurasi header keamanan memuat CSP tanpa `unsafe-eval`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, dan `X-Frame-Options`/`frame-ancestors`.
- **AC-006 (`FR-011`, `NFR-004`):** Seluruh elemen interaktif dapat dijangkau via `Tab`/`Enter`/`Escape` dengan `:focus-visible` terlihat, animasi non-esensial berhenti saat `prefers-reduced-motion: reduce`, dan checklist verifikasi aksesibilitas manual tercatat lulus.
- **AC-007 (`NFR-001`):** Hasil pengukuran bundle dan Lighthouse setelah build memenuhi budget JS awal ≤ 50 KB gzip, transfer awal ≤ 500 KB, CLS ≤ 0.1, LCP ≤ 2.5 s, dan skor Lighthouse ≥ 95.
- **AC-008 (`NFR-005`):** Tidak ada placeholder `[Pending Owner Confirmation]`, kredensial, IP internal, data siswa/transaksi SIPINTAR, dokumen CV privat, nomor telepon pribadi, atau klaim real-time/akurasi PANJIR tanpa bukti di output build publik.

## 12. Privacy Constraints
- Tidak mengumpulkan data analitik invasif, cookie pelacakan, atau formulir penyimpanan PII tanpa persetujuan eksplisit.
- Aset publik (gambar, PDF resume, diagram) harus bersih dari metadata EXIF sensitif, IP internal, atau informasi privat yang tidak dimaksudkan untuk publik.

## 13. Dependencies and Risks
- **Dependencies:** Ketersediaan materi terverifikasi dari owner untuk 4 proyek, riwayat pengalaman, pendidikan, sertifikasi, dan resume.
- **Risks:**
  1. Keterlambatan rilis jika materi konten owner belum lengkap (mitigasi: blokir publikasi item unconfirmed dengan status draft/pending).
  2. Kebocoran data sensitif (data siswa/keuangan SIPINTAR, endpoint/IP internal, atau data pribadi) serta klaim real-time/akurasi PANJIR tanpa bukti (mitigasi: sanitasi konten ketat, validasi skema, dan approval owner).
  3. Penambahan library pihak ketiga yang melampaui budget 50 KB JS (mitigasi: penegakan `NFR-001` & `NFR-002`).

## 14. Out-of-Scope Features
Fitur pada kategori **P3 — Out of MVP** (Three.js/3D visualization, Admin dashboard, Authentication, Database, Dynamic CMS) serta teknologi *deferred* di [architecture.md](architecture.md) berada di luar cakupan MVP.

## 15. Definition of Done
Sebuah fitur atau halaman dinyatakan *Done* apabila:
1. Memenuhi seluruh *Acceptance Criteria* terkait (`AC-*`).
2. Lolos `tsc --noEmit`, ESLint, Prettier, dan `astro build`.
3. Lolos pengujian Playwright E2E di viewport mobile & desktop serta verifikasi manual aksesibilitas/keamanan.
4. Direview oleh Codex (jika ditugaskan untuk review keamanan/kode) dan disetujui owner.

## 16. MVP Release Criteria
MVP siap dirilis apabila:
1. Seluruh fitur **P0** (`FR-001`–`FR-011`) dan **NFR-001`–`NFR-006`** terverifikasi lulus.
2. Seluruh konten publik telah dikonfirmasi oleh owner (tanpa data fabrikasi atau placeholder `[Pending Owner Confirmation]`).
3. Audit keamanan pre-release (termasuk sanitasi data SIPINTAR/PANJIR, security headers, dan peninjauan temuan `npm audit` berisiko *High*) selesai tanpa temuan *High/Critical* yang tidak termitigasi.
4. Owner memberikan persetujuan eksplisit untuk commit, push, dan deployment ke Vercel.
