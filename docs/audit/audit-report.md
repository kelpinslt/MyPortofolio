# LAPORAN AUDIT MENYELURUH PROJECT: My-Portfolio (Kelpinn Portfolio)

> **Tanggal Audit**: 15 Desember 2026  
> **Peran Auditor**: Senior Software Architect, Senior Next.js Engineer, UI/UX Design Auditor, & Technical Project Analyst  
> **Mode Eksekusi**: *Strictly Read-Only Investigation* (Tidak ada source code, konfigurasi, data, atau Git state lama yang diubah)  
> **Branch & Commit Saat Audit**: `branch2` @ `838face8b4b5f802377a2a38ce07559097ff8c5b`  
> **Ringkasan Temuan**: **16 Temuan Terverifikasi** (`2 CRITICAL`, `5 HIGH`, `5 MEDIUM`, `4 LOW`) di 6 kategori teknis & kesesuaian desain

---

## Daftar Isi

- [A. Ringkasan Eksekutif](#a-ringkasan-eksekutif)
- [B. Struktur Project](#b-struktur-project)
- [C. Evaluasi Pekerjaan Sebelumnya](#c-evaluasi-pekerjaan-sebelumnya)
- [D. Evaluasi PRD dan Dokumentasi Perencanaan](#d-evaluasi-prd-dan-dokumentasi-perencanaan)
- [E. Evaluasi Desain](#e-evaluasi-desain)
- [F. Evaluasi Model dan Komponen](#f-evaluasi-model-dan-komponen)
- [G. Evaluasi Teknis Next.js](#g-evaluasi-teknis-nextjs)
- [H. Daftar Temuan dan Ketidaksesuaian](#h-daftar-temuan-dan-ketidaksesuaian)
- [I. Status Kesiapan Implementasi per Bagian](#i-status-kesiapan-implementasi-per-bagian)
- [J. Rekomendasi Urutan Implementasi](#j-rekomendasi-urutan-implementasi)
- [K. Pertanyaan yang Membutuhkan Keputusan Pemilik Project](#k-pertanyaan-yang-membutuhkan-keputusan-pemilik-project)

---

## A. Ringkasan Eksekutif

Project **`My-Portfolio` (Kelpinn Portfolio)** adalah aplikasi web portofolio personal satu halaman (*Single-Page Portfolio*) berbasis **Next.js 16.2.12 (App Router)**, **React 19.2.4**, **TypeScript 5**, **Tailwind CSS v4**, **Framer Motion 12.43.0**, dan **Lucide React 1.27.0** dengan arah estetika **Futuristic Dark-Red**. Audit menyeluruh terhadap 5 sumber kebenaran—yakni dokumen perencanaan/PRD, spesifikasi desain YAML (`specs/`), 5 gambar referensi visual (`specs/references/*.png`), definisi model data (`data/*.ts`), dan source code aktual—menunjukkan bahwa **fondasi perencanaan spesifikasi visual dan struktur data TypeScript sangat matang**, serta pemeriksaan statis saat ini lulus tanpa error (`tsc --noEmit`: **PASS**, `eslint`: **PASS**). Namun, dari sisi implementasi antarmuka pengguna (UI), project baru berada pada **tahap awal (~25% progres UI)**: halaman utama (`app/page.tsx`) masih berupa *placeholder*, 4 dari 5 komponen section utama serta **seluruh 5 komponen dekorasi** masih berupa file kosong (**0 bytes**), sementara 2 komponen kartu (`ProjectCard.tsx` dan `CertificateCard.tsx`) baru saja dikerjakan di *working tree* dan belum di-*commit*.

Secara keseluruhan, tingkat kesiapan project untuk melanjutkan pengkodean saat ini berstatus **`READY WITH CONDITIONS` (Siap Dilanjutkan dengan Syarat Pembersihan & Penyelarasan Awal)**. Dua temuan kritis (`CRITICAL`) harus diselesaikan atau diputuskan terlebih dahulu sebelum masuk ke pengkodean section utama: **(1) `AUD-001`** adanya duplikasi repositori bersarang `MyPortofolio/` (hasil `git clone` utuh di dalam root project) yang ikut masuk ke cakupan pemindaian `tsconfig.json` dan ESLint, serta **(2) `AUD-002`** kesalahan informasi pada `PROJECT_CONTEXT.md` dan `PROJECT_PLAN.md` yang menyatakan `GlowLayer.tsx`, `Hexagon.tsx`, dan `NoiseLayer.tsx` sudah terisi di disk, padahal kelima file dekorasi faktanya masih **0 bytes** dan akan menyebabkan kegagalan build jika `app/page.tsx` diintegrasikan tanpa membangun ketiganya terlebih dahulu. Selain itu, ditemukan duplikasi navigasi di dalam `HeroSection.tsx` (`AUD-003`), ketidaksesuaian visual `ProjectCard.tsx` terhadap `04-PROJECTS.yaml` & `projects.png` (`AUD-004`), serta kekosongan 16 dari 29 aset gambar produksi (`AUD-006`).

---

## B. Struktur Project

### 1. Identitas & Konfigurasi Teknis

| Komponen Konfigurasi | Nilai / Kondisi Aktual Terverifikasi |
|---|---|
| **Root Directory** | `d:\PERKULIAHAN\portofolio\ProjectNext.js\Next.JS\My-Portfolio` |
| **Framework & Router** | Next.js `^16.2.12` — menggunakan **App Router** (`app/layout.tsx`, `app/page.tsx`) |
| **UI Runtime** | React `19.2.4` & `react-dom` `19.2.4` |
| **Bahasa & Compiler** | TypeScript `^5` (`tsconfig.json`: `target: "ES2017"`, `strict: true`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, path alias `@/*` → `./*`) |
| **Konfigurasi Next.js** | `next.config.ts` — konfigurasi default kosong (`const nextConfig: NextConfig = {}`), tanpa custom image domains eksternal |
| **Package Manager** | `npm` (`package-lock.json` tersedia di root, tidak ada `pnpm-lock.yaml` atau `yarn.lock`) |
| **Styling Engine** | Tailwind CSS `^4` via `@tailwindcss/postcss` `^4` pada `postcss.config.mjs` dan `@import "tailwindcss";` di `app/globals.css` |
| **Animasi & Ikon** | `framer-motion` `^12.43.0` (terpasang, belum diimpor di komponen mana pun) & `lucide-react` `^1.27.0` (digunakan di `Navbar`, `ProjectCard`, `CertificateCard`) |
| **Linter** | ESLint `^9` dengan Flat Config `eslint.config.mjs` (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`) |
| **Testing Script** | **TIDAK DITEMUKAN** (tidak ada Jest, Vitest, Cypress, atau Playwright di `package.json`) |

### 2. Organisasi Direktori & Fungsi Aktual Setiap File Penting

```text
My-Portfolio/
├── .agents/ & .claude/            # Definisi AI skills lokal (codebase-audit, improve, web-design-guidelines)
├── .git/                          # Repositori Git aktif (branch: branch2, remote: origin -> kelpinslt/MyPortofolio.git)
├── .next/                         # Artefak build/dev Turbopack Next.js (diabaikan oleh Git)
├── .vscode/launch.json            # Konfigurasi debugging VS Code
├── app/                           # Direktori utama Next.js App Router
│   ├── favicon.ico                # Favicon standar (25.931 bytes)
│   ├── globals.css                # Import Tailwind v4, CSS variables design tokens fallback, smooth scroll, focus-visible
│   ├── layout.tsx                 # RootLayout (Server Component): Google Font Inter, metadata dasar, <html lang="id">
│   └── page.tsx                   # Halaman "/" (Server Component): placeholder yang baru memuat <Navbar /> dan <h1>
├── components/                    # Komponen UI terstruktur berdasarkan peran
│   ├── cards/
│   │   ├── CertificateCard.tsx    # [3.938 B - Modified/Uncommitted] Reusable card sertifikat + fallback null
│   │   └── ProjectCard.tsx        # [4.958 B - Modified/Uncommitted] Reusable card proyek + fallback null (perlu revisi visual)
│   ├── decorations/
│   │   ├── DotGrid.tsx            # [0 B - Kosong] Rencana: ornamen dot-grid SVG/CSS
│   │   ├── GlowLayer.tsx          # [0 B - Kosong] Rencana: radial ambient red glow
│   │   ├── Hexagon.tsx            # [0 B - Kosong] Rencana: ornamen poligon heksagon
│   │   ├── NoiseLayer.tsx         # [0 B - Kosong] Rencana: tekstur monochrome noise halus
│   │   └── ParticleBackground.tsx # [0 B - Kosong] Rencana: partikel interaktif/ambient
│   ├── layout/
│   │   └── Navbar.tsx             # [3.601 B - Committed] Client component navigasi sticky desktop + hamburger mobile
│   └── sections/
│       ├── abouts/AboutSection.tsx              # [0 B - Kosong] Rencana: Section About (#about)
│       ├── certificates/CertificatesSection.tsx # [0 B - Kosong] Rencana: Section Certificates (#certificates)
│       ├── hero/HeroSection.tsx                 # [1.109 B - Modified] Kerangka HTML Hero (#hero) tanpa class styling
│       ├── projects/ProjectsSection.tsx         # [0 B - Kosong] Rencana: Section Projects (#projects)
│       └── skills/SkillsSection.tsx             # [0 B - Kosong] Rencana: Section Skills (#skills)
├── data/                          # Modul data statis TypeScript (Single Source of Truth konten)
│   ├── about.ts                   # [1.193 B] Konten profil, bio 3 baris, CTA email & 3 link sosial (semua URL null)
│   ├── certificates.ts            # [2.457 B] Header, quote penutup, & 8 item sertifikat (semua image & URL null)
│   ├── hero.ts                    # [351 B] Brand "K"/"Kelpinn", heading "WHO"/"I AM", 3 role & interval 3000ms
│   ├── navigation.ts              # [361 B] 4 item anchor (#about, #skills, #projects, #certificates)
│   ├── profile.ts                 # [0 B - Kosong] File kosong yang tidak direferensikan kode maupun YAML
│   ├── projects.ts                # [3.755 B] Header, label tombol, & 8 item proyek (1 gambar JPG aktif, 7 null)
│   └── skills.ts                  # [4.716 B] Header, 4 kategori, & 16 item skill (12 PNG lokal + 4 symbol key)
├── MyPortofolio/                  # [UNTRACKED ANOMALY] Nested clone lengkap repo Git dari commit lama (bc6ac56)
├── node_modules/                  # Paket dependency npm terinstal
├── prompts/                       # [Folder Kosong] Tidak berisi file apa pun
├── public/                        # Aset statis publik
│   ├── coba/                      # [Folder Kosong]
│   └── images/
│       ├── certificates/          # [Folder Kosong - 0 dari 8 gambar sertifikat]
│       ├── profile/               # [Folder Kosong - 0 dari 1 foto profil]
│       ├── projects/              # Berisi 1 file: puskesmas.jpg (191.627 B; 7 proyek lain belum memiliki gambar)
│       └── skills/                # Berisi 12 file PNG: html, css, javascript, react, nextjs, laravel, php, mysql, figma, git, vscode, pixellab
├── specs/                         # Paket spesifikasi desain & visual reverse-engineering
│   ├── 00-START-HERE.md           # Panduan urutan baca, struktur komponen, & checklist pra-implementasi
│   ├── 01-MASTER-SPEC.yaml        # Spesifikasi master v2.0 (urutan section, navigasi, aturan a11y & performa)
│   ├── 02-DESIGN-TOKENS.yaml      # Fallback token global & section-specific visual overrides
│   ├── VALIDATIOIN-REPORT.md      # Laporan validasi internal paket spesifikasi (nama file mengandung typo "VALIDATIOIN")
│   ├── references/                # 5 gambar referensi desain: hero.png, about.png, Skills.png, projects.png, certificates.png
│   └── sections/                  # Kontrak detail per section: 01-HERO, 02-ABOUT, 03-SKILLS, 04-PROJECTS, 05-CERTIFICATES (.yaml)
├── AGENTS.md & CLAUDE.md          # Instruksi wajib Next.js 16 breaking changes (baca node_modules/next/dist/docs/)
├── DEVELOPMENT_WORKFLOW.md        # [Untracked] SOP pengerjaan per batch, checkpoint, DoD, dan larangan fabrikasi data
├── IMAGE_MANIFEST.txt             # Daftar 13 file gambar aktual yang tersedia di public/images/
├── PROJECT_AUDIT_INSTRUCTIONS.md  # [Untracked] Dokumen prompt audit inventarisasi sebelumnya
├── PROJECT_CONTEXT.md             # [Untracked] Dokumentasi konteks project (sebagian isinya sudah stale/tidak sinkron)
├── PROJECT_PLAN.md                # [Untracked] Roadmap 5 fase implementasi
├── login_screen.dart              # [ANOMALY - Committed di 838face] Kode Flutter/Dart 390 baris yang tidak relevan
├── hs_err_pid*.log & replay_pid*.log # [ANOMALY - Committed di d8b3ce7] 4 file log crash JVM (~506 KB)
└── struktur.md & project-structure.txt # [Untracked] Dump tree direktori berukuran besar (1,21 MB & 2,41 MB)
```

*(Catatan: Direktori standar seperti `hooks/`, `lib/`, `utils/`, `types/`, `styles/`, `config/` **TIDAK DITEMUKAN** karena tipe data ditempatkan terpusat bersama modul `data/*.ts` dan styling global berada di `app/globals.css`.)*

---

## C. Evaluasi Pekerjaan Sebelumnya

### 1. Kondisi Git & Riwayat Commit Aktual

- **Remote Repository**: `origin` → `https://github.com/kelpinslt/MyPortofolio.git`
- **Branch Aktif**: `branch2` (sinkron dengan `origin/branch2`, berada 4 commit di depan `main`).
- **Riwayat Seluruh Commit (9 Commit dari Awal hingga HEAD)**:
  1. `7a578da` (2026-07-23) — *Initialize portfolio project structure*: Inisialisasi Next.js 16, file `specs/`, `data/`, kerangka `HeroSection.tsx`, `puskesmas.jpg`, dan placeholder 0-byte untuk section/card/decorations.
  2. `d8b3ce7` (2026-07-28) — *project struktur*: Menambahkan `.vscode/launch.json` serta tidak sengaja meng-commit 4 file crash log JVM (`hs_err_pid*.log`, `replay_pid*.log`).
  3. `37429ac` (2026-07-29) — *okeh ini saya mengubah Hero.ts*: Memperbarui `data/hero.ts` dan `specs/sections/01-HERO.yaml` untuk mendukung rotasi 3 role.
  4. `bc6ac56` (2026-07-30, **HEAD `main`**) — *sudah mengubah seluruh specs dan menambah gambar di image/skills*: Menambahkan 12 ikon `public/images/skills/*.png`, memperbarui seluruh `specs/` ke v2.0, namun mengosongkan `app/layout.tsx` dan `app/page.tsx`.
  5. `5f6af77` (2026-07-30) — *mantap nambahkan isi page.tsx awak*: Mengisi placeholder dasar `app/page.tsx`.
  6. `cb041e1` (2026-07-30) — *update layout.tsx doang*: Mengisi struktur dasar `app/layout.tsx`.
  7. `12c5013` (2026-07-30) — *pindahin references ke specs*: Memindahkan 5 gambar referensi dari `public/references/` ke `specs/references/`.
  8. `146e472` (2026-08-10) — *aku nambah ts , layout.tsx, navbar.tsx, page.tsx nya*: Mengimplementasikan `Navbar.tsx`, `app/globals.css`, font `Inter` di `app/layout.tsx`, `IMAGE_MANIFEST.txt`, serta menormalisasi path gambar yang belum tersedia di `data/*.ts` menjadi `null` (dan `.png` pada `data/skills.ts`).
  9. `838face` (2026-08-20, **HEAD `branch2`**) — *fghj*: Menambahkan file `login_screen.dart` (390 baris kode Flutter yang tidak berhubungan dengan project Next.js).

- **Perubahan Working Tree yang Belum Di-commit (*Modified*)**:
  1. `components/cards/CertificateCard.tsx` (sebelumnya 0 byte → kini 90 baris / 3.938 bytes).
  2. `components/cards/ProjectCard.tsx` (sebelumnya 0 byte → kini 122 baris / 4.958 bytes).
  3. `components/sections/hero/HeroSection.tsx` (perubahan formatting 1 baris pada tag `<a>` tombol About).

- **Penanda `TODO` / `FIXME`**: Hasil pemindaian pada `app/`, `components/`, dan `data/` menunjukkan **0 penanda `TODO`/`FIXME`/`HACK`**.

### 2. Klasifikasi Objektif Status Pekerjaan

#### 1) Pekerjaan yang Sudah Selesai (Terimplementasi Penuh & Terverifikasi)
- Setup core framework Next.js 16.2.12, React 19.2.4, TypeScript strict, Tailwind CSS v4, dan ESLint 9 (`package.json`, `tsconfig.json`, `postcss.config.mjs`).
- Konfigurasi Root Layout & Font `Inter` (`app/layout.tsx`) serta CSS Variables Global Fallback & Smooth Scroll (`app/globals.css`).
- Struktur data dan kontrak tipe TypeScript pada 6 file data aktif (`data/navigation.ts`, `data/hero.ts`, `data/about.ts`, `data/skills.ts`, `data/projects.ts`, `data/certificates.ts`) beserta penanganan `null` untuk aset/URL yang belum ada.
- Penyediaan 12 aset ikon teknologi PNG pada `public/images/skills/` dan 1 gambar proyek `public/images/projects/puskesmas.jpg`.
- Paket spesifikasi desain YAML & 5 gambar referensi pada `specs/`.

#### 2) Pekerjaan yang Sedang / Sebagian Dikerjakan
- **`components/layout/Navbar.tsx`**: Fungsionalitas navigasi desktop & hamburger mobile + tombol `Escape` sudah berjalan dan terpasang di `app/page.tsx`, tetapi tampilan visual desktop belum memiliki *active red underline indicator* di bawah item `"About"`, warna spesifik `#040000` / border `#520000`, tinggi `91px`, dan gap `100px` sesuai `01-HERO.yaml`.
- **`components/cards/CertificateCard.tsx`** *(uncommitted)*: Implementasi sudah ~90% selaras dengan `05-CERTIFICATES.yaml`; hanya memerlukan dukungan prop `priority` untuk gambar kartu pertama serta penyesuaian minor padding vertikal (`14px` vs `18px`).
- **`components/cards/ProjectCard.tsx`** *(uncommitted)*: Struktur data dan fallback `image: null` sudah berjalan, tetapi memerlukan revisi visual & aksesibilitas karena menyimpang dari `04-PROJECTS.yaml` (menampilkan badge `Featured` tambahan di semua kartu, gambar tanpa padding dalam `9px`, ikon tombol menggunakan `ExternalLink` di kanan alih-alih `BookOpen` & `Globe2` di kiri, dan state `null` memakai `<span>` alih-alih `<button disabled>`).
- **`components/sections/hero/HeroSection.tsx`**: Baru berisi markup HTML dasar tanpa class styling Tailwind, masih menduplikasi `<header>/<nav>`, belum memiliki glow divider, belum memiliki rotasi role 3 detik, dan belum dipasang ke `app/page.tsx`.
- **`app/page.tsx`**: Baru merender `<Navbar />` dan judul placeholder `<h1>Kelpinn Portfolio</h1>`.

#### 3) Pekerjaan yang Belum Dimulai (File 0 Bytes)
- 4 komponen section utama: `AboutSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, `CertificatesSection.tsx`.
- 5 komponen dekorasi visual: `ParticleBackground.tsx`, `DotGrid.tsx`, `GlowLayer.tsx`, `Hexagon.tsx`, `NoiseLayer.tsx`.

#### 4) Pekerjaan / Artefak yang Statusnya Belum Dapat Dipastikan Tanpa Konfirmasi Pemilik
- Tujuan keberadaan folder `MyPortofolio/` (apakah murni kesalahan `git clone` yang boleh dihapus/di-exclude, atau sengaja disimpan sebagai backup lokal).
- Tujuan file `login_screen.dart` pada commit `838face` (apakah salah repositori saat commit atau disiapkan sebagai bahan studi kasus proyek Videnti/Flutter).
- Peruntukan `data/profile.ts` (0 bytes), folder `prompts/`, dan folder `public/coba/`.
- Ketersediaan 16 file gambar asli yang belum ada (1 foto profil, 7 proyek, 8 sertifikat) serta URL email, sosial media, live website, case study, dan kredensial sertifikat.

---

## D. Evaluasi PRD dan Dokumentasi Perencanaan

Project ini tidak menggunakan satu file bernama `PRD.md`, melainkan rangkaian dokumen spesifikasi dan tata kelola yang saling melengkapi:

1. **`specs/00-START-HERE.md`, `specs/01-MASTER-SPEC.yaml`, `specs/02-DESIGN-TOKENS.yaml`, & `specs/sections/01..05.yaml`** *(Berfungsi sebagai Master PRD & Design-to-Code Contract)*:
   - **Functional Requirements**: Menampilkan 5 section berurutan (`#hero`, `#about`, `#skills`, `#projects`, `#certificates`) dengan 4 menu navigasi (`About`, `Skills`, `Project`, `Certificates`, tanpa `Contact`), rotasi 3 role Hero setiap `3000ms`, 3 baris bio + tombol Email & 3 tombol sosial di About (tanpa Download CV), 16 keahlian dalam 4 kartu kategori asimetris di Skills, 8 kartu proyek dengan tombol Case Study & Visit Website di Projects, serta 8 kartu sertifikat + kutipan motivasi di Certificates.
   - **Non-Functional Requirements**: Target kemiripan visual desktop ~95% terhadap gambar referensi, responsif dari `360px` s.d. `1586px` tanpa *horizontal overflow*, patuh `prefers-reduced-motion`, semantik aksesibilitas (`<section aria-labelledby>`, visible keyboard focus, dekorasi `aria-hidden="true"` & `pointer-events: none`, link `null` tidak boleh menjadi anchor aktif), serta batas FPS/jumlah partikel pada layar kecil.
2. **`PROJECT_CONTEXT.md`** *(Single Source of Truth yang dimandatkan workflow, tertanggal 2 September 2026)*:
   - Merangkum identitas dan arsitektur project, **namun banyak informasinya tidak sesuai dengan fakta repositori saat ini** (mencatat branch `main` dengan hash commit fiktif/berbeda `4d48509`, mencatat `GlowLayer`/`Hexagon`/`NoiseLayer` sudah terisi padahal 0 bytes, mencatat `ProjectCard`/`CertificateCard` masih 0 bytes padahal sudah diisi di working tree, serta mencantumkan palet warna `#0A0A0C` / `#FF2E4D` yang berbeda dari `02-DESIGN-TOKENS.yaml`).
3. **`PROJECT_PLAN.md`** *(Roadmap Implementasi 5 Fase, tertanggal 3 September 2026)*:
   - Menyusun urutan kerja yang logis: **Phase 1** (Cards) → **Phase 2** (4 Core Sections) → **Phase 3** (Hero & Decor) → **Phase 4** (Page Assembly) → **Phase 5** (QA, Lint & Build).
   - **Konflik Internal Plan**: Mewarisi asumsi keliru dari `PROJECT_CONTEXT.md` sehingga `GlowLayer`, `Hexagon`, dan `NoiseLayer` tidak dimasukkan ke daftar tugas Phase 3, serta menyederhanakan jumlah kolom grid desktop (`Projects` 2–3 kolom, `Certificates` 2 kolom, `Skills` 4 kolom rata) yang bertentangan dengan spesifikasi 4 kolom dan grid asimetris di `specs/sections/*.yaml`.
4. **`DEVELOPMENT_WORKFLOW.md`** *(Prosedur Operasional Eksekusi, tertanggal 4 September 2026)*:
   - Sangat solid dan disiplin: mewajibkan pengerjaan dalam batch kecil (1–2 file), siklus `AUDIT → SCOPE → IMPLEMENT → CHECK DIFF → VALIDATE → REPORT`, larangan fabrikasi data/URL/aset, larangan menambah dependency tanpa izin, serta larangan operasi Git destruktif.

---

## E. Evaluasi Desain

Seluruh 5 gambar referensi di `specs/references/` telah diperiksa secara visual dan dibandingkan langsung dengan `specs/02-DESIGN-TOKENS.yaml` serta kelima YAML section:

### 1. Hero Section (`specs/references/hero.png` — Sumber `715×462`, Normalisasi Desktop `1440×930`)
- **Layout & Komposisi**: Minimalis asimetris dengan ruang kosong (*negative space*) luas di sisi kanan. Navbar mengambang di bagian atas (`height: 91px`, `radius: 14px`, border merah gelap `#520000`, background `#040000`) berisi inisial serif `"K"` (`40px`, Georgia) + `"Kelpinn"` (`16px`) di kiri, dan 4 item navigasi di kanan dengan indikator garis merah menyala di bawah `"About"`.
- **Tipografi & Hierarki**: Di sisi kiri (`X: 147px, Y: 268px`), teks raksasa `WHO` (`92px`, weight 800, `#BD1219`) bertumpuk di atas `I AM` (`92px`, weight 800, *italic*, `#FFFFFF`), diikuti **Glow Divider** (titik cahaya putih-merah + garis gradasi merah `200px`), lalu garis aksen vertikal merah `2px×16px` di samping teks berjarak lebar `Developer?` (`14px`, `letter-spacing: 6px`, berganti tiap 3 detik ke `Designer?` dan `Mobile Developer?`). Di kanan bawah (`X: 971px, Y: 803px`), terdapat tombol persegi tajam (`radius: 0px`, `#670000`, `189×44px`) bertuliskan `About` dengan panah bawah (`ArrowDown`).
- **Catatan Penting**: Gambar statis `hero.png` masih menampilkan item ke-4 `"Contact"` dan tidak memperlihatkan partikel; namun `01-HERO.yaml` dan `01-MASTER-SPEC.yaml` secara eksplisit menetapkan penggantian `"Contact"` menjadi `"Certificates"` serta mewajibkan **ParticleBackground** interaktif (*mouse repulse*, 120 partikel desktop) di area kanan.

### 2. About Section (`specs/references/about.png` — Sumber `1853×849`, Normalisasi Desktop `1440×660`)
- **Layout & Permukaan**: Latar luar abu-abu arang gelap (`#191A1B`) yang menampung kontainer utama membulat (`radius: 34px`, gradasi `#262626` → `#161616`, border tipis `rgba(255,255,255,0.12)`) dengan aksen garis cahaya merah menyala di tepi bawah-kiri (`#F03337`).
- **Konten Kiri & Foto Kanan**: Kolom kiri menampilkan label `ABOUT ME` (`#E53135`, tanpa garis awalan), judul `Hi, I'm ` (putih) + `Kelpinn` (gradasi merah `#F13B3F` → `#C31E23`, `59px`), subjudul `Building Modern Websites` (`31px`, `#C4C4C4`), 3 baris kalimat bio (`19px`, line-height `36px`), serta baris CTA berisi tombol merah `Email Me` dengan ikon amplop (`182×67px`, `radius: 12px`) dan 3 tombol ikon persegi (`71×67px`, border tipis gelap: Instagram, GitHub, LinkedIn). Kolom kanan menampilkan bingkai foto potret (`434×449px`, `radius: 16px`, border merah menyala `rgba(255,45,45,0.82)`) dengan ornamen titik-titik merah di sisi kiri kontainer, lingkaran dot-grid di belakang foto, segitiga merah di kanan atas foto, dan poligon/heksagon merah transparan yang menumpuk di sudut kanan bawah bingkai foto (disertai efek *3D hover parallax* sesuai YAML).

### 3. Skills Section (`specs/references/Skills.png` — Sumber `499×325`, Normalisasi Desktop `1440×938`)
- **Header & Ornamen**: Kontainer luar hitam pekat (`#040404`, `radius: 38px`, border merah `rgba(255,40,40,0.55)`) dengan header rata tengah: garis merah berujung titik cahaya mengapit `MY SKILLS`, judul `Technologies ` (putih) + `I Work With` (`#FF3131`, `64px`), deskripsi 2 baris, heksagon ganda di sudut kiri-atas & kanan-atas, serta ornamen garis sirkuit bercahaya merah di tepi bawah tengah.
- **Grid Kategori Asimetris (2 Baris × 2 Kolom Tidak Sama Lebar)**:
  - Baris 1: Kartu `</> FRONTEND` (lebih lebar, 5 tile: HTML5, CSS3, JavaScript, React.js, Next.js) dan kartu `BACKEND` (3 tile: Laravel, PHP, MySQL). Setiap tile teknologi menampilkan logo, nama teknologi, dan **titik status merah menyala** di bagian bawah tengah.
  - Baris 2: Kartu `TOOLS & DESIGN` (lebih sempit di kiri, 4 tile: Figma, Git, VS Code, PixelLab dengan titik status merah) dan kartu `OTHER SKILLS` (lebih lebar di kanan, 4 tile tanpa titik status merah, masing-masing berisi ikon outline merah besar, subjudul putih, dan deskripsi 3 baris berbahasa Indonesia: *Responsive Design*, *Performance Optimization*, *Clean Code*, *Problem Solving*).

### 4. Projects Section (`specs/references/projects.png` — Sumber & Target Desktop `1586×992`)
- **Header & Grid**: Kontainer luar hitam (`#050505`, `radius: 30px`, border merah `rgba(185,28,28,0.72)`) dengan dot-grid & grup 3 heksagon di kanan atas. Header rata kiri menampilkan ornamen lingkaran merah + garis pendek + `SELECTED PROJECTS` + garis panjang berujung titik, judul `Featured ` (putih) + `Projects` (`#FF2D2D`, `56px`), dan deskripsi 2 baris berbahasa Indonesia.
- **Kartu Proyek (Grid 4 Kolom × 2 Baris = 8 Kartu)**: Setiap kartu (`334×336px`, `radius: 14px`, padding atas/samping `9px`, gradasi `#0E0D0D` → `#080808`) memuat:
  1. Bingkai gambar dalam membulat (`316×138px`, aspect ratio `2.289:1`, `radius: 9px`), **tanpa badge "Featured" di atas gambar**.
  2. Judul proyek putih 1 baris (`16px`), deskripsi abu-abu 2 baris (`12px`), deretan badge teknologi ber-border merah gelap (`radius: 4px`, `10px`).
  3. Dua tombol berdampingan di bagian bawah: kiri `[ikon BookOpen merah] View Case Study` (teks & border merah `#FF2D2D` / `#C91D1D`, latar merah gelap transparan) dan kanan `[ikon Globe abu-terang] Visit Website` (teks `#D4D4D4`, border abu-abu transparan `rgba(255,255,255,0.22)`).

### 5. Certificates Section (`specs/references/certificates.png` — Sumber & Target Desktop `1586×992`)
- **Header, Grid & Kutipan Bawah**: Kontainer luar (`#050303`, `radius: 31px`, border `rgba(239,32,39,0.78)`) dengan ornamen lingkaran + garis merah berujung titik (tanpa teks label kecil) di atas judul `My ` (putih) + `Certifications` (gradasi merah, `58px`), diikuti deskripsi 2 baris.
- **Grid 4 Kolom × 2 Baris (8 Kartu Sertifikat)**: Setiap kartu (`330×277px`, padding `14px 18px`, `radius: 14px`) memuat bingkai pratinjau dokumen sertifikat (`294×162px`, rasio `1.815:1`, `radius: 10px`), nama organisasi penyelenggara (`17px`, putih `#F1F1F1`), badge kategori ber-border merah (`radius: 5px`, teks `#FF3037`), serta baris tanggal dengan ikon kalender (`CalendarDays`, `15px`).
- **Footer Quote Box**: Di bawah grid rata tengah, terdapat kotak kapsul (`max-width: 620px`, `height: 52px`, `radius: 14px`, border merah redup) berisi ikon lingkaran-plus/kilau merah menyala dan kalimat `"Selalu belajar, berkembang, dan menjadi versi terbaik dari diri sendiri."`

### 6. Spesifikasi Visual yang Membutuhkan Klarifikasi
- **Penempatan Navbar terhadap Section Lain**: Pada `hero.png`, Navbar tampak berada di dalam frame Hero, sedangkan implementasi aktual di `app/page.tsx` dan `Navbar.tsx` menjadikannya `sticky top-3 z-50` melayang di atas seluruh halaman saat di-scroll. Pola `sticky` adalah praktik terbaik untuk Single-Page Portfolio, tetapi perlu dipastikan apakah pemilik project menginginkan `sticky` global (seperti sekarang) atau hanya menempel di puncak Hero.
- **Tampilan Fallback Visual Saat Aset Gambar `null`**: Karena 1 foto profil, 7 gambar proyek, dan 8 gambar sertifikat masih `null`, desain fallback dark-red (seperti kartu berikon `FolderGit2` / `Award` yang dibuat agent sebelumnya) belum memiliki mockup resmi di `specs/references/` dan perlu dipastikan apakah disetujui sebagai tampilan sementara.

---

## F. Evaluasi Model dan Komponen

### 1. Evaluasi Model & Modul Data (`data/*.ts`)

| File Data | Interface / Export Utama | Konsumen Target | Kesesuaian dengan PRD/YAML & Catatan |
|---|---|---|---|
| `data/navigation.ts` | `navigationItems` (`as const`, 4 item) | `Navbar.tsx` | **Sesuai 100%** dengan `01-MASTER-SPEC.yaml` (`About`, `Skills`, `Project` → `#projects`, `Certificates` → `#certificates`). |
| `data/hero.ts` | `heroData` (`as const`) | `HeroSection.tsx` | **Sesuai 100%** dengan `01-HERO.yaml` (`WHO` / `I AM`, 3 role dengan `Mobile Developer?`, interval `3000`). |
| `data/about.ts` | `aboutData` (`as const`) | `AboutSection.tsx` | **Sesuai**, dengan penyesuaian aman `profileImage: { src: null, alt: null }` karena file `.webp` belum tersedia di `public/images/profile/`. |
| `data/skills.ts` | `SkillCategoryId`, `SkillIcon`, `SkillItem`, `SkillCategory`, `skillsSectionData`, `skills` (16 item) | `SkillsSection.tsx` | **Sangat Baik** (discriminated union `image` vs `symbol`). Path menggunakan `.png` sesuai file nyata di `public/images/skills/`, berbeda dari `.svg` di `03-SKILLS.yaml`. |
| `data/projects.ts` | `ProjectItem`, `projectsSectionData`, `projects` (8 item) | `ProjectsSection.tsx`, `ProjectCard.tsx` | **Sesuai & Aman**. `image` dan `imageAlt` bertipe `string \| null` (1 terisi `/images/projects/puskesmas.jpg`, 7 `null`). |
| `data/certificates.ts` | `CertificateItem`, `certificatesSectionData`, `certificates` (8 item) | `CertificatesSection.tsx`, `CertificateCard.tsx` | **Sesuai & Aman**. `image` dan `imageAlt` bertipe `string \| null` (8 item `null`). |
| `data/profile.ts` | *(Kosong / 0 bytes)* | Tidak ada | **Tidak Terpakai** — tidak ada di `01-MASTER-SPEC.yaml` maupun komponen mana pun. |

### 2. Evaluasi Komponen (Reusable vs Section vs Layout vs Decor)

| Kategori | File Komponen | Status Aktual | Analisis Tanggung Jawab, Duplikasi & Konflik |
|---|---|---|---|
| **Layout Global** | `components/layout/Navbar.tsx` | Terimplementasi (95 baris, `"use client"`) | Terhubung ke `app/page.tsx`. Path berbeda dengan YAML (`components/ui/Navbar.tsx`) dan memiliki duplikasi peran dengan `<header>` di `HeroSection.tsx`. |
| **Reusable Card** | `components/cards/ProjectCard.tsx` | Uncommitted di working tree (122 baris) | Belum dipanggil karena `ProjectsSection.tsx` masih kosong. Memiliki 5 ketidaksesuaian visual/a11y terhadap `04-PROJECTS.yaml` (`AUD-004`). |
| **Reusable Card** | `components/cards/CertificateCard.tsx` | Uncommitted di working tree (90 baris) | Belum dipanggil karena `CertificatesSection.tsx` masih kosong. Kualitas kode baik, hanya kurang prop `priority` & penyesuaian kecil padding (`AUD-012`). |
| **Page Section** | `components/sections/hero/HeroSection.tsx` | Kerangka dasar (39 baris, modified) | Belum dipanggil di `app/page.tsx`. Belum memiliki styling, animasi, partikel, maupun rotasi role; memuat `<header>/<nav>` duplikat (`AUD-003`, `AUD-007`). |
| **Page Section** | `components/sections/abouts/AboutSection.tsx` | **0 bytes (Kosong)** | Nama folder memakai bentuk jamak `abouts/` (berbeda dari `about/` di `specs/`). Belum diimplementasikan. |
| **Page Section** | `components/sections/skills/SkillsSection.tsx` | **0 bytes (Kosong)** | Belum diimplementasikan. |
| **Page Section** | `components/sections/projects/ProjectsSection.tsx` | **0 bytes (Kosong)** | Belum diimplementasikan. |
| **Page Section** | `components/sections/certificates/CertificatesSection.tsx` | **0 bytes (Kosong)** | Belum diimplementasikan. |
| **Shared Decor** | `DotGrid.tsx`, `GlowLayer.tsx`, `Hexagon.tsx`, `NoiseLayer.tsx`, `ParticleBackground.tsx` | **Semuanya 0 bytes (Kosong)** | Kelimanya direncanakan sebagai komponen dekorasi *reusable* lintas section dengan `aria-hidden="true"` dan `pointer-events-none`. Belum ada satu pun yang dibuat (`AUD-002`). |

---

## G. Evaluasi Teknis Next.js

### 1. Hasil Pemeriksaan Statis (Read-Only Verification)
- **TypeScript Compiler (`npx tsc --noEmit --incremental false`)**: **LULUS (`EXIT CODE 0`)** tanpa error tipe.
- **ESLint (`npx eslint .`)**: **LULUS (`EXIT CODE 0`)** tanpa warning maupun error.

### 2. Masalah Teknis Nyata yang Ditemukan di Codebase
1. **Cakupan `tsconfig.json` & `eslint.config.mjs` Membaca Nested Clone `MyPortofolio/`** (`tsconfig.json` baris 25–33, `eslint.config.mjs` baris 9–15): Glob `**/*.ts` dan `**/*.tsx` memindai seluruh isi folder `MyPortofolio/` yang merupakan klon repositori terpisah.
2. **Batas Server vs Client Components (`"use client"`)**: Saat ini sudah tepat (`app/layout.tsx`, `app/page.tsx`, `ProjectCard.tsx`, dan `CertificateCard.tsx` adalah Server Components; hanya `Navbar.tsx` yang memakai `"use client"`). Namun ketika `HeroSection.tsx` nanti menambahkan `useEffect`/`setInterval` untuk rotasi role 3 detik dan Framer Motion, `HeroSection.tsx` serta `ParticleBackground.tsx` wajib diberi direktif `"use client"`, sementara `app/page.tsx` harus tetap dipertahankan sebagai **Server Component**.
3. **Aksesibilitas (a11y) Tombol Nonaktif pada `ProjectCard.tsx`** (`components/cards/ProjectCard.tsx` baris 98–100 & 114–116): Elemen `<span>` dengan `cursor-not-allowed` tidak dikenali oleh pembaca layar sebagai kontrol tombol yang sedang nonaktif. Spesifikasi `04-PROJECTS.yaml` baris 3323–3334 mewajibkan `<button type="button" disabled aria-disabled="true" title="...">`.
4. **Pengelolaan `next/image` & Prop `priority` / `sizes`**:
   - Pada `ProjectCard.tsx` (baris 43), atribut `sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"` belum mencerminkan grid 4 kolom desktop (`25vw` pada `≥1280px`).
   - Pada `CertificateCard.tsx` (baris 24–30), belum tersedia dukungan `priority` untuk gambar sertifikat pertama sesuai `05-CERTIFICATES.yaml` baris 3781.
5. **Kebersihan Repositori & `.gitignore`**: File asing `login_screen.dart` dan crash log JVM (`hs_err_pid*.log`, `replay_pid*.log`) sudah terlanjur masuk ke commit Git di `branch2`, serta `.gitignore` belum memfilter `hs_err_pid*.log` dan `replay_pid*.log`.

### 3. Saran Peningkatan Opsional (Non-Blocking)
- Menambahkan metadata OpenGraph, Twitter Card, dan deskripsi berbahasa Indonesia/Inggris yang lebih informatif pada `app/layout.tsx`.
- Menambahkan script `"typecheck": "tsc --noEmit"` pada `package.json` (dengan persetujuan pemilik project) agar validasi tipe konsisten di setiap batch.
- Mengoptimalkan `ParticleBackground.tsx` nanti menggunakan **HTML5 `<canvas>` ringan + `IntersectionObserver` + `document.visibilitychange` + `prefers-reduced-motion`** ketimbang menginstal library tambahan `react-tsparticles` (selaras dengan aturan `01-MASTER-SPEC.yaml` baris 20–22 & larangan tambah dependency di `DEVELOPMENT_WORKFLOW.md` baris 246).

### 4. Kekuatan Arsitektur yang Harus Dipertahankan (Architecture Strengths)
- **Kontrak Data TypeScript yang Ketat & Jujur (`data/*.ts`)**: Penggunaan `as const`, `readonly`, discriminated union `SkillIcon` (`type: "image" | "symbol"`), serta tipe eksplisit `string | null` untuk aset/URL yang belum tersedia mencegah bug runtime pada `next/image` dan menjaga pemisahan bersih antara konten dan presentasi.
- **Fondasi CSS Global & Aksesibilitas di `app/globals.css`**: Sudah mengimplementasikan Tailwind CSS v4 secara bersih, menyediakan `:focus-visible` global berwarna `--red-primary`, `color-scheme: dark`, serta mematikan `scroll-behavior: smooth` secara otomatis pada `@media (prefers-reduced-motion: reduce)`.
- **Kualitas Interaksi Keyboard pada `Navbar.tsx`**: Menu mobile sudah dilengkapi `aria-expanded`, `aria-controls`, label tombol dinamis berbahasa Indonesia, serta event listener penutup otomatis saat pengguna menekan tombol `Escape`.
- **Disiplin Spesifikasi Desain Multi-Level (`specs/`)**: Adanya pemisahan eksplisit antara *global fallback tokens* (`02-DESIGN-TOKENS.yaml`) dan *intentional section overrides* (`sections/01..05.yaml`) mencegah hilangnya karakter visual unik tiap section.

---

## H. Daftar Temuan dan Ketidaksesuaian

### 1. Tabel Ringkasan Master Temuan

| ID Temuan | Prioritas | Kategori | Judul Ringkas Temuan | File / Direktori Utama |
|---|---|---|---|---|
| **AUD-001** | **CRITICAL** | `ARCH` / `MAINT` | Duplikasi repositori bersarang `MyPortofolio/` ikut dipindai TypeScript & ESLint | `MyPortofolio/`, `tsconfig.json`, `eslint.config.mjs` |
| **AUD-002** | **CRITICAL** | `ARCH` | Klaim keliru di dokumen plan bahwa 3 komponen dekorasi sudah terisi (faktanya semua 5 file 0 bytes) | `components/decorations/*.tsx`, `PROJECT_CONTEXT.md`, `PROJECT_PLAN.md` |
| **AUD-003** | **HIGH** | `ARCH` / `UI` | Duplikasi `<header>` & `<nav>` antara `Navbar.tsx` dan `HeroSection.tsx` | `components/sections/hero/HeroSection.tsx`, `components/layout/Navbar.tsx` |
| **AUD-004** | **HIGH** | `UI` / `ROB` | Implementasi uncommitted `ProjectCard.tsx` menyimpang pada 5 aturan `04-PROJECTS.yaml` & `projects.png` | `components/cards/ProjectCard.tsx`, `specs/sections/04-PROJECTS.yaml` |
| **AUD-005** | **HIGH** | `MAINT` | `PROJECT_CONTEXT.md` tidak sinkron dengan branch Git, commit, status file, dan token warna aktual | `PROJECT_CONTEXT.md`, `PROJECT_PLAN.md` |
| **AUD-006** | **HIGH** | `MAINT` / `ASSET` | 16 aset gambar produksi belum tersedia di `public/images/` (1 profil, 7 proyek, 8 sertifikat) | `public/images/{profile,projects,certificates}/`, `data/*.ts` |
| **AUD-007** | **HIGH** | `UI` / `FEAT` | `Navbar.tsx` & `HeroSection.tsx` belum memenuhi spesifikasi visual, indikator aktif, & rotasi role `01-HERO.yaml` | `components/layout/Navbar.tsx`, `components/sections/hero/HeroSection.tsx` |
| **AUD-008** | **MEDIUM** | `ARCH` / `MAINT` | Ketidakkonsistenan path & huruf besar/kecil nama file antara `specs/` dan filesystem aktual | `abouts/`, `layout/Navbar.tsx`, `Skills.png`, `VALIDATIOIN-REPORT.md` |
| **AUD-009** | **MEDIUM** | `MAINT` / `DATA` | Perbedaan path ekstensi aset (`.svg`/`.webp` vs `.png`/`.jpg`/`null`) antara YAML section dan `data/*.ts` | `specs/sections/02..05.yaml`, `data/{about,skills,projects,certificates}.ts` |
| **AUD-010** | **MEDIUM** | `MAINT` | File asing `login_screen.dart`, log crash JVM `hs_err_pid*.log`, dan file dump struktur besar di root project | `login_screen.dart`, `hs_err_pid*.log`, `replay_pid*.log`, `struktur.md` |
| **AUD-011** | **MEDIUM** | `ARCH` / `UI` | Strategi kolom grid responsif di `PROJECT_PLAN.md` bertentangan dengan YAML section & gambar referensi | `PROJECT_PLAN.md`, `specs/sections/{03-SKILLS,04-PROJECTS,05-CERTIFICATES}.yaml` |
| **AUD-012** | **MEDIUM** | `PERF` / `UI` | Penyesuaian minor `CertificateCard.tsx` (dukungan `priority` kartu ke-1 & tinggi padding vertikal) | `components/cards/CertificateCard.tsx`, `specs/sections/05-CERTIFICATES.yaml` |
| **AUD-013** | **LOW** | `MAINT` | File kosong `data/profile.ts` (0 byte) serta folder kosong `prompts/` dan `public/coba/` | `data/profile.ts`, `prompts/`, `public/coba/` |
| **AUD-014** | **LOW** | `PERF` / `MAINT` | Metadata SEO/OpenGraph di `app/layout.tsx` masih minimal dan `README.md` masih boilerplate bawaan | `app/layout.tsx`, `README.md` |
| **AUD-015** | **LOW** | `TEST` | Belum tersedia script `typecheck` maupun kerangka automated test di `package.json` | `package.json` |
| **AUD-016** | **LOW** | `FEAT` / `DATA` | Seluruh URL kontak, sosial media, live website, case study, dan kredensial sertifikat masih `null` | `data/{about,projects,certificates}.ts` |

---

### 2. Rincian Lengkap Setiap Temuan

#### `AUD-001` — Duplikasi Repositori Bersarang (`MyPortofolio/`) yang Masuk Cakupan TypeScript & ESLint
- **Prioritas & Kategori**: `CRITICAL` | `ARCH` / `MAINT`
- **File / Direktori Terdampak**: `MyPortofolio/` (memuat `MyPortofolio/.git`), `tsconfig.json` (baris 25–33), `eslint.config.mjs` (baris 9–15), `.gitignore`.
- **Bukti Konkret**: Pemeriksaan `Test-Path MyPortofolio\.git` menghasilkan `True`. Isi `MyPortofolio/` merupakan klon penuh dari `origin/main` (commit `bc6ac56`, di mana `app/page.tsx` dan `app/layout.tsx` berukuran 0 byte serta `data/*.ts` masih memuat string `.webp` non-null). Di root `tsconfig.json`, pola `"include": ["**/*.ts", "**/*.tsx"]` dengan `"exclude": ["node_modules"]` membuat compiler TypeScript dan ESLint ikut memproses seluruh file di dalam `MyPortofolio/`.
- **Kondisi yang Diharapkan**: Workspace hanya memiliki satu pohon source code aktif sehingga compiler, linter, pencarian file, dan `git add` tidak tercemar oleh duplikat repositori lama.
- **Kondisi Aktual**: Terdapat repositori kedua di dalam subfolder `MyPortofolio/` berstatus *untracked*.
- **Dampak**: Berisiko tinggi memicu *false-positive* build/lint error, salah edit file oleh developer/agent, serta penggelembungan repositori jika tidak sengaja ter-commit.
- **Rekomendasi Langkah Berikutnya**: Konfirmasi kepada pemilik project untuk menghapus/memindahkan folder `MyPortofolio/` keluar dari workspace (atau minimal menambahkannya ke `.gitignore`, `tsconfig.json` `exclude`, dan `eslint.config.mjs` `globalIgnores`).

---

#### `AUD-002` — Konflik Klaim Status File Dekorasi (`GlowLayer`, `Hexagon`, `NoiseLayer`) vs Fisik File 0 Bytes
- **Prioritas & Kategori**: `CRITICAL` | `ARCH`
- **File / Direktori Terdampak**: `components/decorations/DotGrid.tsx` (0 B), `GlowLayer.tsx` (0 B), `Hexagon.tsx` (0 B), `NoiseLayer.tsx` (0 B), `ParticleBackground.tsx` (0 B), `PROJECT_CONTEXT.md` (baris 67–70, 145), `PROJECT_PLAN.md` (baris 25, 69–81, 149–150).
- **Bukti Konkret**: Pemeriksaan ukuran file di filesystem membuktikan kelima file di `components/decorations/` berukuran tepat **0 bytes**. Namun `PROJECT_CONTEXT.md` baris 145 dan `PROJECT_PLAN.md` baris 25 mencatat `GlowLayer.tsx`, `Hexagon.tsx`, dan `NoiseLayer.tsx` *"Ada di disk (memiliki ukuran file)"*, lalu hanya menjadwalkan `DotGrid.tsx` dan `ParticleBackground.tsx` di Phase 3, sementara kode rencana `app/page.tsx` di Phase 4 langsung melakukan `import { GlowLayer }` dan `import { NoiseLayer }`.
- **Kondisi yang Diharapkan**: Seluruh 5 komponen dekorasi terdaftar sebagai belum diimplementasikan (0 bytes) dan dibangun sebelum diimpor oleh section maupun `app/page.tsx`.
- **Kondisi Aktual**: 3 komponen dekorasi (`GlowLayer`, `Hexagon`, `NoiseLayer`) hilang dari daftar urutan kerja di `PROJECT_PLAN.md`.
- **Dampak**: Eksekusi mengikuti `PROJECT_PLAN.md` secara literal akan menyebabkan error kompilasi TypeScript/Next.js pada tahap integrasi Section dan `app/page.tsx`.
- **Rekomendasi Langkah Berikutnya**: Masukkan implementasi kelima komponen dekorasi (`NoiseLayer`, `GlowLayer`, `DotGrid`, `Hexagon`, `ParticleBackground`) ke dalam roadmap sebelum atau bersamaan dengan implementasi section yang memakainya.

---

#### `AUD-003` — Duplikasi Header & Navigasi antara `Navbar.tsx` dan `HeroSection.tsx`
- **Prioritas & Kategori**: `HIGH` | `ARCH` / `UI`
- **File / Direktori Terdampak**: `components/layout/Navbar.tsx` (baris 27–93), `components/sections/hero/HeroSection.tsx` (baris 7–24), `app/page.tsx` (baris 6).
- **Bukti Konkret**: `app/page.tsx` sudah merender `<Navbar />`, sedangkan `HeroSection.tsx` baris 7–24 juga merender `<header>` berisi link brand `K Kelpinn` dan `<nav aria-label="Main navigation">` yang memetakan `navigationItems`.
- **Kondisi yang Diharapkan**: Hanya terdapat satu landmark navigasi utama di halaman (`Navbar.tsx`), sedangkan `HeroSection.tsx` hanya merender elemen konten `#hero` sesuai pembagian tanggung jawab di `01-HERO.yaml` baris 1062–1078.
- **Kondisi Aktual**: Elemen header dan daftar menu navigasi tertulis di dua komponen berbeda.
- **Dampak**: Saat `HeroSection` dipasang ke `app/page.tsx`, akan muncul dua bar navigasi ganda dan landmark `<nav>` duplikat yang merusak tampilan serta aksesibilitas.
- **Rekomendasi Langkah Berikutnya**: Hapus blok `<header>...</header>` internal dari `HeroSection.tsx` saat mengerjakan tahap penyempurnaan Hero, dan pusatkan seluruh navigasi utama pada `components/layout/Navbar.tsx`.

---

#### `AUD-004` — Ketidaksesuaian Visual & Aksesibilitas pada Implementasi `ProjectCard.tsx` (Uncommitted)
- **Prioritas & Kategori**: `HIGH` | `UI` / `ROB`
- **File / Direktori Terdampak**: `components/cards/ProjectCard.tsx` (baris 28–120), `specs/sections/04-PROJECTS.yaml` (baris 2110–2339, 2803–3016, 3321–3338), `specs/references/projects.png`.
- **Bukti Konkret**: Perbandingan baris demi baris antara `ProjectCard.tsx` terhadap `04-PROJECTS.yaml` dan `projects.png` menunjukkan 5 deviasi nyata:
  1. **Badge `"FEATURED"` tidak sesuai desain** (`baris 30–34`): Karena seluruh 8 item di `data/projects.ts` bernilai `featured: true`, badge kapsul `"FEATURED"` muncul menumpuk di kanan atas semua kartu, padahal tidak ada pada `projects.png` maupun `04-PROJECTS.yaml`.
  2. **Frame gambar tanpa padding dalam** (`baris 37`): Gambar menempel langsung ke tepi atas kartu (*full-bleed*), padahal `04-PROJECTS.yaml` (`baris 2112–2118`, `2262–2303`) dan `projects.png` menetapkan padding kartu `9px` dan bingkai gambar dalam `rounded-[9px]`.
  3. **Ikon & warna tombol keliru** (`baris 88–117`): Menggunakan `ExternalLink` di sebelah kanan teks putih untuk Case Study (dan tanpa ikon saat URL `null`), padahal spesifikasi menetapkan ikon `BookOpen` merah (`#FF2D2D`) di **sebelah kiri** teks merah `#FF2D2D` untuk *View Case Study*, serta ikon `Globe2`/`Globe` di **sebelah kiri** teks `#D4D4D4` untuk *Visit Website*.
  4. **Elemen nonaktif kurang aksesibel** (`baris 98–100, 114–116`): Menggunakan `<span>` tanpa ikon dan tanpa `disabled` / `aria-disabled="true"` / `title` tooltip sebagaimana diwajibkan `04-PROJECTS.yaml` baris 3323–3334.
  5. **Radius, background & atribut `sizes` gambar**: Memakai `rounded-[16px]` dan `bg-[#0B0B0B]` (spek: `rounded-[14px]`, linear-gradient `#0E0D0D` → `#080808`), serta `sizes` `33vw` di desktop (spek grid desktop 4 kolom = `25vw`).
- **Kondisi yang Diharapkan**: `ProjectCard.tsx` mematuhi ukuran, padding bingkai gambar, ikon tombol, warna, dan perilaku `disabled` pada `04-PROJECTS.yaml` & `projects.png`.
- **Kondisi Aktual**: File sudah dibuat di working tree namun belum memenuhi kontrak visual dan aksesibilitas Phase 1.
- **Dampak**: Tampilan grid Projects tidak akan mencapai target kemiripan 95% terhadap `projects.png` dan menurunkan aksesibilitas keyboard/screen reader.
- **Rekomendasi Langkah Berikutnya**: Lakukan penyelarasan terfokus pada `ProjectCard.tsx` sebagai langkah penutup Phase 1 sebelum membangun `ProjectsSection.tsx`.

---

#### `AUD-005` — Ketidaksinkronan `PROJECT_CONTEXT.md` terhadap Kondisi Aktual Repositori & Design Tokens
- **Prioritas & Kategori**: `HIGH` | `MAINT`
- **File / Direktori Terdampak**: `PROJECT_CONTEXT.md` (baris 47, 62–70, 88–92, 141–145, 166, 182–189), `PROJECT_PLAN.md` (baris 154, 178).
- **Bukti Konkret**: `PROJECT_CONTEXT.md` memuat data usang/keliru: menyebut branch aktif `main` dengan commit `4d48509`/`9aa87e5`/`2566085` (tidak ada di Git log), menyebut `ProjectCard.tsx` & `CertificateCard.tsx` masih 0 bytes, menyebut 5 file `.svg` bawaan Next.js masih ada di `public/`, serta menetapkan warna `#0A0A0C`, `#121216`, `#FF2E4D`, `#D90429`, `#EF233C` yang kemudian merembes ke contoh kode `app/page.tsx` di `PROJECT_PLAN.md` baris 154 (`bg-[#0A0A0C]`).
- **Kondisi yang Diharapkan**: Dokumen orientasi mencerminkan state repositori dan design tokens dari `specs/02-DESIGN-TOKENS.yaml` (`--bg-page: #020202`, dll.) secara akurat.
- **Kondisi Aktual**: Agent baru yang membaca `PROJECT_CONTEXT.md` tanpa memverifikasi `specs/` akan memakai warna dan asumsi file yang salah.
- **Dampak**: Menyebabkan *design drift* (warna latar ungu-kebiruan `#0A0A0C` & merah pink `#FF2E4D` alih-alih hitam murni `#000000`/`#020202` & merah crimson `#BD1219`/`#EF2B2B`) serta kegagalan import.
- **Rekomendasi Langkah Berikutnya**: Gunakan `docs/audit/brief.md` dan `docs/audit/audit-report.md` sebagai acuan kondisi aktual yang telah terverifikasi, serta gunakan nilai warna dari `specs/02-DESIGN-TOKENS.yaml` dan `specs/sections/*.yaml`.

---

#### `AUD-006` — Kekosongan 16 Aset Gambar Produksi di `public/images/`
- **Prioritas & Kategori**: `HIGH` | `MAINT` / `ASSET`
- **File / Direktori Terdampak**: `public/images/profile/` (0/1 file), `public/images/projects/` (1/8 file: hanya `puskesmas.jpg`), `public/images/certificates/` (0/8 file).
- **Bukti Konkret**: Terverifikasi melalui `IMAGE_MANIFEST.txt` dan pemeriksaan direktori `public/images/`. Hanya 12 ikon di `public/images/skills/*.png` dan 1 gambar `puskesmas.jpg` yang tersedia secara fisik.
- **Kondisi yang Diharapkan**: Tersedia 1 foto profil Kelpinn, 8 gambar proyek, dan 8 gambar sertifikat sesuai pratinjau di `about.png`, `projects.png`, dan `certificates.png`.
- **Kondisi Aktual**: 16 gambar belum tersedia di folder `public/images/` dan ditandai `null` pada `data/*.ts`.
- **Dampak**: Komponen tetap dapat dibangun dengan aman menggunakan *visual fallback*, tetapi tampilan akhir halaman belum dapat menampilkan foto profil, 7 proyek, dan 8 sertifikat asli seperti pada gambar referensi.
- **Rekomendasi Langkah Berikutnya**: Lanjutkan pembangunan komponen dengan fallback visual yang rapi untuk `image: null` (tanpa membuat gambar palsu), sembari pemilik project menyiapkan ke-16 file gambar asli beserta penyesuaian path di `data/*.ts`.

---

#### `AUD-007` — `Navbar.tsx` dan `HeroSection.tsx` Belum Memenuhi Spesifikasi `01-HERO.yaml`
- **Prioritas & Kategori**: `HIGH` | `UI` / `FEAT`
- **File / Direktori Terdampak**: `components/layout/Navbar.tsx` (baris 27–70), `components/sections/hero/HeroSection.tsx` (baris 1–39), `specs/sections/01-HERO.yaml`.
- **Bukti Konkret**:
  - `Navbar.tsx` belum merender garis indikator aktif merah `#BD1219` (`width: 79px`, `height: 2px`, glow `rgba(189,18,25,0.45)`) di bawah item aktif, memakai tinggi dan padding kecil (`py-4 px-6`, `gap-8`), serta warna generik `var(--bg-surface)`.
  - `HeroSection.tsx` belum memiliki satu pun class Tailwind CSS, belum memiliki Glow Divider, belum merotasi array `heroData.roles` setiap `3000ms` dengan `aria-live="polite"`, belum memiliki ikon `ArrowDown` pada tombol `About`, dan belum mengintegrasikan `ParticleBackground`.
- **Kondisi yang Diharapkan**: `Navbar` dan `HeroSection` sesuai ukuran proporsional `Desktop_1440`, warna, tipografi `92px`, interaksi rotasi role, dan responsivitas pada `01-HERO.yaml` & `hero.png`.
- **Kondisi Aktual**: `Navbar` baru selesai secara fungsional dasar, sedangkan `HeroSection` masih berupa kerangka HTML polos.
- **Dampak**: Bagian pertama yang dilihat pengunjung (*above the fold*) belum merepresentasikan desain portofolio sama sekali.
- **Rekomendasi Langkah Berikutnya**: Sempurnakan `HeroSection.tsx` dan selaraskan detail visual `Navbar.tsx` pada Phase 3 sesuai `01-HERO.yaml`.

---

#### `AUD-008` — Ketidakkonsistenan Penamaan Path Folder & File Antara `specs/` dan Filesystem Aktual
- **Prioritas & Kategori**: `MEDIUM` | `ARCH` / `MAINT`
- **File / Direktori Terdampak**:
  1. `components/sections/abouts/AboutSection.tsx` (disk) vs `components/sections/about/AboutSection.tsx` (`specs/`).
  2. `components/layout/Navbar.tsx` (disk) vs `components/ui/Navbar.tsx` (`specs/`).
  3. `specs/references/Skills.png` (disk) vs `specs/references/skills.png` (`specs/00-START-HERE.md` baris 47 & `VALIDATIOIN-REPORT.md` baris 33).
  4. `specs/VALIDATIOIN-REPORT.md` (disk) vs `specs/VALIDATION-REPORT.md` (`specs/00-START-HERE.md` baris 45).
- **Bukti Konkret**: Pemeriksaan langsung filesystem menunjukkan keempat nama file/folder aktual di disk berbeda dari path yang ditulis di dalam dokumen `specs/`.
- **Kondisi yang Diharapkan**: Path di kode, rencana implementasi, dan dokumentasi konsisten serta aman di sistem operasi *case-sensitive* (Linux/Vercel).
- **Kondisi Aktual**: `PROJECT_PLAN.md` mengikuti path aktual di disk (`abouts/AboutSection.tsx`, `layout/Navbar.tsx`), sedangkan `specs/` menggunakan nama lama/berbeda.
- **Dampak**: Jika developer menyalin path import dari `specs/00-START-HERE.md` (`@/components/sections/about/AboutSection` atau `@/components/ui/Navbar`), build akan langsung gagal (`Module not found`).
- **Rekomendasi Langkah Berikutnya**: Pertahankan struktur folder yang sudah ada di disk (`components/layout/Navbar.tsx` dan `components/sections/abouts/AboutSection.tsx`) sebagaimana aturan `DEVELOPMENT_WORKFLOW.md` baris 55 & `PROJECT_PLAN.md`, kecuali pemilik project menginstruksikan rename.

---

#### `AUD-009` — Perbedaan Ekstensi & Kontrak Nullability Aset antara YAML Section dan `data/*.ts`
- **Prioritas & Kategori**: `MEDIUM` | `MAINT` / `DATA`
- **File / Direktori Terdampak**: `specs/sections/02-ABOUT.yaml`, `03-SKILLS.yaml`, `04-PROJECTS.yaml`, `05-CERTIFICATES.yaml` vs `data/{about,skills,projects,certificates}.ts`.
- **Bukti Konkret**: `03-SKILLS.yaml` mencantumkan `/images/skills/*.svg`, sedangkan file nyata di `public/images/skills/` dan `data/skills.ts` adalah `*.png`. `04-PROJECTS.yaml` mencantumkan `puskesmas-tandang.webp` dan tipe `image: string`, sedangkan file nyata dan `data/projects.ts` adalah `puskesmas.jpg` dengan tipe `image: string | null`.
- **Kondisi yang Diharapkan**: `01-MASTER-SPEC.yaml` baris 153 menyatakan bila path aset produksi berbeda dari rencana, baik file `data/*.ts` maupun YAML terkait diperbarui bersamaan.
- **Kondisi Aktual**: Commit `146e472` sudah memperbarui `data/*.ts` mengikuti aset nyata di `public/images/`, tetapi belum memperbarui teks path di file YAML.
- **Dampak**: Developer yang menyalin path/interface dari YAML alih-alih mengimpor dari `data/*.ts` akan mengalami *broken image* (404) atau konflik tipe `string | null`.
- **Rekomendasi Langkah Berikutnya**: Saat mengimplementasikan komponen TSX, selalu gunakan data dan tipe yang diekspor dari **`data/*.ts`** sebagai sumber kebenaran path aset dan kontrak `null`.

---

#### `AUD-010` — File Kode Asing (`login_screen.dart`), Log Crash JVM, dan Dump Pohon Direktori Besar di Root Project
- **Prioritas & Kategori**: `MEDIUM` | `MAINT`
- **File / Direktori Terdampak**: `login_screen.dart` (14 KB, ter-commit di `838face`), `hs_err_pid73260.log` (39 KB), `hs_err_pid75424.log` (40 KB), `replay_pid73260.log` (191 KB), `replay_pid75424.log` (234 KB), `struktur.md` (1,21 MB, untracked), `project-structure.txt` (2,41 MB, untracked).
- **Bukti Konkret**: `git show --stat 838face` menunjukkan commit terakhir di `branch2` hanya berisi penambahan `login_screen.dart` dengan pesan `"fghj"`. Empat file `.log` merupakan dump crash HotSpot JVM yang masuk sejak commit `d8b3ce7`.
- **Kondisi yang Diharapkan**: Root repositori bersih dari kode bahasa lain yang tidak terkait, crash dump, maupun teks dump berukuran megabyte.
- **Kondisi Aktual**: Ketujuh file berada di root directory.
- **Dampak**: Mengotori riwayat Git, memperbesar ukuran repositori, dan membingungkan tools analisis kode otomatis.
- **Rekomendasi Langkah Berikutnya**: Minta konfirmasi pemilik project sebelum membersihkan file-file tersebut dan tambahkan `hs_err_pid*.log` serta `replay_pid*.log` ke `.gitignore`.

---

#### `AUD-011` — Konflik Jumlah Kolom Grid Responsif antara `PROJECT_PLAN.md` dan Spesifikasi Section YAML
- **Prioritas & Kategori**: `MEDIUM` | `ARCH` / `UI`
- **File / Direktori Terdampak**: `PROJECT_PLAN.md` (baris 191–194) vs `specs/sections/03-SKILLS.yaml` (baris 411–417, 890–1005), `04-PROJECTS.yaml` (baris 2027–2036), `05-CERTIFICATES.yaml` (baris 3962–4050).
- **Bukti Konkret**: `PROJECT_PLAN.md` menulis `ProjectsSection` memakai 2–3 kolom desktop, `CertificatesSection` memakai 2 kolom desktop, dan `SkillsSection` memakai `grid-cols-4` desktop. Sebaliknya, gambar referensi (`projects.png`, `certificates.png`, `Skills.png`) dan ketiga YAML section secara tegas mewajibkan **4 kolom desktop (`≥1280px`), 3 kolom laptop (`1024–1279px`), 2 kolom tablet (`768–1023px`), dan 1 kolom mobile (`<768px`)** untuk Projects & Certificates, serta **grid 2×2 kategori asimetris (`1.35fr 1fr`)** untuk Skills.
- **Kondisi yang Diharapkan**: Implementasi mengikuti spesifikasi section YAML dan gambar referensi yang telah disetujui.
- **Kondisi Aktual**: Ringkasan strategi responsif di `PROJECT_PLAN.md` tidak akurat.
- **Dampak**: Mengikuti angka kolom di `PROJECT_PLAN.md` akan membuat tata letak desktop meleset jauh dari gambar referensi desain.
- **Rekomendasi Langkah Berikutnya**: Gunakan aturan breakpoint dan kolom dari `specs/sections/03-SKILLS.yaml`, `04-PROJECTS.yaml`, dan `05-CERTIFICATES.yaml` sebagai acuan wajib.

---

#### `AUD-012` — Penyesuaian Minor pada `CertificateCard.tsx` (Prop `priority` & Padding Vertikal)
- **Prioritas & Kategori**: `MEDIUM` | `PERF` / `UI`
- **File / Direktori Terdampak**: `components/cards/CertificateCard.tsx` (baris 5–8, 19, 24–30), `specs/sections/05-CERTIFICATES.yaml` (baris 2000–2005, 3781, 4213).
- **Bukti Konkret**: `CertificateCardProps` belum menyediakan prop `priority?: boolean` untuk diteruskan ke `<Image priority={priority} />` pada kartu pertama sebagaimana aturan `05-CERTIFICATES.yaml` baris 3781 & 4213, serta memakai `sm:p-4.5` (`18px` semua sisi) alih-alih `px-[18px] pt-[14px] pb-[13px]`.
- **Kondisi yang Diharapkan**: Kartu pertama memuat gambar dengan prioritas tinggi dan dimensi padding sesuai ukuran master `330×277px`.
- **Kondisi Aktual**: Seluruh gambar di `CertificateCard` dimuat dengan default lazy loading dan padding vertikal sedikit lebih tinggi (`18px`).
- **Dampak**: Dampak rendah–menengah terhadap LCP bagian bawah dan kepresisian tinggi kartu terhadap referensi `277px`.
- **Rekomendasi Langkah Berikutnya**: Tambahkan prop opsional `priority?: boolean` dan sesuaikan padding vertikal saat mengintegrasikan `CertificateCard` ke `CertificatesSection.tsx`.

---

#### `AUD-013` — File Kosong `data/profile.ts` dan Folder Kosong (`prompts/`, `public/coba/`)
- **Prioritas & Kategori**: `LOW` | `MAINT`
- **File / Direktori Terdampak**: `data/profile.ts` (0 B), `prompts/`, `public/coba/`.
- **Bukti Konkret**: `data/profile.ts` berukuran 0 byte dan seluruh data profil sudah tercakup lengkap di `data/about.ts` serta `data/hero.ts`. Folder `prompts/` dan `public/coba/` tidak memiliki isi.
- **Kondisi yang Diharapkan**: Tidak ada modul data kosong yang membingungkan pemetaan `data/*.ts`.
- **Kondisi Aktual**: File kosong tetap ada sejak inisialisasi repo (`7a578da`).
- **Dampak**: Tidak memengaruhi build (`tsc` mengizinkan file kosong dengan `isolatedModules` hanya jika tidak diimpor, atau mengabaikannya bila tidak terpakai), namun mengurangi kerapian struktur data.
- **Rekomendasi Langkah Berikutnya**: Biarkan tidak diimpor selama implementasi UI; bersihkan pada tahap perapian akhir bila disetujui pemilik project.

---

#### `AUD-014` — Metadata SEO Dasar di `app/layout.tsx` & `README.md` Boilerplate Default
- **Prioritas & Kategori**: `LOW` | `PERF` / `MAINT`
- **File / Direktori Terdampak**: `app/layout.tsx` (baris 12–15), `README.md` (baris 1–36).
- **Bukti Konkret**: `metadata` di `app/layout.tsx` hanya berisi `title` dan `description` satu kalimat tanpa `openGraph` / `keywords` / `authors`, sedangkan `README.md` masih boilerplate `create-next-app` yang menyebut font `Geist`.
- **Kondisi yang Diharapkan**: Metadata portofolio siap dibagikan di media sosial/rekruter dan dokumentasi `README.md` menjelaskan project `Kelpinn Portfolio`.
- **Kondisi Aktual**: Masih konfigurasi awal.
- **Dampak**: Pratinjau tautan (*link preview*) portofolio kurang optimal saat dibagikan.
- **Rekomendasi Langkah Berikutnya**: Lengkapi metadata SEO pada Phase 5 (Polishing & Build QA) setelah seluruh section selesai.

---

#### `AUD-015` — Ketiadaan Script `typecheck` dan Automated Test di `package.json`
- **Prioritas & Kategori**: `LOW` | `TEST`
- **File / Direktori Terdampak**: `package.json` (baris 5–10).
- **Bukti Konkret**: Hanya terdapat script `dev`, `build`, `start`, dan `lint`.
- **Kondisi yang Diharapkan**: Kemudahan verifikasi tipe cepat tanpa memicu build penuh di setiap batch pengembangan.
- **Kondisi Aktual**: Developer harus menjalankan `npx tsc --noEmit` secara manual.
- **Dampak**: Risiko perubahan tipe terlewat sebelum checkpoint `npm run build`.
- **Rekomendasi Langkah Berikutnya**: Tetap jalankan `npx tsc --noEmit --incremental false` dan `npm run lint` secara disiplin pada setiap batch sesuai `DEVELOPMENT_WORKFLOW.md`.

---

#### `AUD-016` — Nilai URL Eksternal & Kontak pada `data/*.ts` Masih `null`
- **Prioritas & Kategori**: `LOW` | `FEAT` / `DATA`
- **File / Direktori Terdampak**: `data/about.ts`, `data/projects.ts`, `data/certificates.ts`.
- **Bukti Konkret**: `contact.email`, `contact.href`, ketiga `socialLinks[*].href`, seluruh 8 pasang `caseStudyUrl` & `websiteUrl`, serta seluruh 8 `credentialUrl` bernilai `null`.
- **Kondisi yang Diharapkan**: Tombol menampilkan state `disabled` yang sopan selama `null`, dan otomatis aktif begitu pemilik project mengisi URL asli.
- **Kondisi Aktual**: Data `null` sengaja dipertahankan untuk mematuhi aturan anti-fabrikasi.
- **Dampak**: Pengunjung belum dapat mengklik tombol kontak, sosial media, maupun tautan proyek/sertifikat hingga URL asli disuplai.
- **Rekomendasi Langkah Berikutnya**: Pertahankan nilai `null` selama pembangunan UI; pastikan semua komponen merender fallback `disabled` yang aksesibel, lalu isi URL asli ketika diberikan oleh pemilik project.

---

### 3. Matriks Prioritas Penanganan (Priority Matrix)

| Jendela Eksekusi | Daftar ID Temuan & Fokus Tindakan |
|---|---|
| **Segera (Pra-Implementasi / Gate Awal)** | `AUD-001` (isolasi/bersihkan `MyPortofolio/`), `AUD-005` & `AUD-011` (jadikan `specs/` & `docs/audit/` sebagai acuan menggantikan asumsi usang di `PROJECT_CONTEXT.md`), `AUD-010` (keputusan atas `login_screen.dart` & crash logs). |
| **Jangka Pendek (Batch Implementasi Phase 1–3)** | `AUD-004` (revisi `ProjectCard.tsx`), `AUD-012` (penyempurnaan minor `CertificateCard.tsx`), `AUD-002` (bangun 5 komponen `components/decorations/*.tsx`), `AUD-003` & `AUD-007` (hapus nav duplikat, selesaikan `HeroSection.tsx` & `Navbar.tsx`), `AUD-008` & `AUD-009` (gunakan path disk & export `data/*.ts`). |
| **Jangka Menengah (Phase 4–5 & Pra-Rilis Produksi)** | `AUD-006` (integrasi 16 aset gambar asli dari pemilik project), `AUD-016` (pengisian URL kontak/sosial/proyek/sertifikat asli), `AUD-013`, `AUD-014`, `AUD-015` (perapian file kosong, SEO metadata, README, & QA akhir). |

---

## I. Status Kesiapan Implementasi per Bagian

| Bagian / Modul | Status Kesiapan | Keterangan & Syarat Objektif |
|---|---|---|
| **Konfigurasi Core Next.js 16 & Tailwind v4** | `READY WITH CONDITIONS` | Runtime, font `Inter`, `globals.css`, `tsc`, dan `eslint` berjalan mulus; perlu mengecualikan/membersihkan folder bersarang `MyPortofolio/` (`AUD-001`). |
| **Modul Data TypeScript (`data/*.ts`)** | `READY` | 6 modul data aktif memiliki tipe kuat, urutan item terkunci sesuai spesifikasi, dan nilai `null` yang jujur untuk aset/URL yang belum ada. |
| **Aset Gambar (`public/images/`)** | `READY WITH CONDITIONS` | 12 ikon Skills siap 100%; 1 gambar Project siap; 1 foto profil, 7 gambar proyek, dan 8 gambar sertifikat belum tersedia (`AUD-006`) sehingga UI wajib merender visual fallback sementara. |
| **Navbar (`components/layout/Navbar.tsx`)** | `READY WITH CONDITIONS` | Navigasi & mobile drawer sudah berfungsi; perlu penambahan *active red underline indicator* dan penyelarasan ukuran/warna desktop sesuai `01-HERO.yaml` (`AUD-007`). |
| **Reusable Cards (`ProjectCard` & `CertificateCard`)** | `READY WITH CONDITIONS` | Sudah ada di working tree (uncommitted); `ProjectCard.tsx` wajib direvisi terlebih dahulu agar sesuai `04-PROJECTS.yaml` & `projects.png` (`AUD-004`), dan `CertificateCard.tsx` ditambah dukungan `priority` (`AUD-012`). |
| **Layer Dekorasi (`components/decorations/*.tsx`)** | `NOT READY` | Kelima file (`DotGrid`, `GlowLayer`, `Hexagon`, `NoiseLayer`, `ParticleBackground`) masih **0 bytes** (`AUD-002`) dan harus dibangun sebelum diimpor oleh section. |
| **Hero Section (`HeroSection.tsx`)** | `NOT READY` | Masih kerangka HTML tanpa styling, belum memiliki rotasi role/glow divider/partikel, dan masih menduplikasi `<header>/<nav>` (`AUD-003`, `AUD-007`). |
| **About Section (`AboutSection.tsx`)** | `NOT READY` | File masih **0 bytes** dan bergantung pada komponen dekorasi (`NoiseLayer`, `GlowLayer`, `DotGrid`, `Hexagon`) serta fallback untuk `profileImage.src: null`. |
| **Skills Section (`SkillsSection.tsx`)** | `NOT READY` | File masih **0 bytes**; spesifikasi YAML (`03-SKILLS.yaml`), data (`data/skills.ts`), dan seluruh 12 ikon PNG sudah siap 100% untuk diimplementasikan setelah dekorasi tersedia. |
| **Projects Section (`ProjectsSection.tsx`)** | `NOT READY` | File masih **0 bytes**; bergantung pada revisi `ProjectCard.tsx` dan komponen dekorasi. |
| **Certificates Section (`CertificatesSection.tsx`)** | `NOT READY` | File masih **0 bytes**; bergantung pada `CertificateCard.tsx` dan komponen dekorasi. |
| **Integrasi Halaman Utama (`app/page.tsx`)** | `NOT READY` | Masih placeholder; baru dapat dirakit pada Phase 4 setelah seluruh 5 section dan layer dekorasi tervalidasi. |
| **Artefak Root (`MyPortofolio/`, `login_screen.dart`)** | `NEEDS CLARIFICATION` | Membutuhkan keputusan pemilik project sebelum dihapus, dipindahkan, atau diabaikan di konfigurasi (`AUD-001`, `AUD-010`). |

---

## J. Rekomendasi Urutan Implementasi

Berdasarkan ketergantungan antar-modul (*dependency graph*), kontrak `specs/`, prosedur batch di `DEVELOPMENT_WORKFLOW.md`, dan kondisi kode aktual di `branch2`, berikut adalah urutan tahapan implementasi yang paling aman dan bebas blokir:

1. **Tahap 0 — Higienitas Workspace & Konfirmasi Awal *(Pra-Implementasi)***
   - Selesaikan keputusan atas folder duplikat `MyPortofolio/` (`AUD-001`) dan artefak non-Next.js (`login_screen.dart`, `hs_err_pid*.log` — `AUD-010`) agar `tsc`, `eslint`, dan `git status` bersih dari gangguan eksternal.
2. **Tahap 1 — Penyelesaian & Penyelarasan Reusable Cards *(Penuntasan Phase 1)***
   - **Batch 1A**: Revisi `components/cards/ProjectCard.tsx` agar patuh pada `04-PROJECTS.yaml` & `projects.png` (hapus badge `Featured` overlay, terapkan padding kartu `9px` & frame gambar `rounded-[9px]`, pasang ikon `BookOpen` & `Globe2` di kiri tombol, gunakan `<button disabled aria-disabled="true">` saat URL `null`, perbaiki atribut `sizes`).
   - **Batch 1B**: Sempurnakan `components/cards/CertificateCard.tsx` (tambahkan prop opsional `priority?: boolean` dan sesuaikan padding vertikal `14px`).
   - *Checkpoint*: `npx tsc --noEmit --incremental false` & `npm run lint` PASS.
3. **Tahap 2 — Pembangunan 5 Komponen Dekorasi Dasar *(Prasyarat Visual Section)***
   -*Catatan Arsitektural*: Membangun dekorasi ringan lebih awal mencegah kegagalan import saat membangun section di Phase 2 (`AUD-002`).
   - **Batch 2A**: Implementasikan `NoiseLayer.tsx`, `GlowLayer.tsx`, `DotGrid.tsx`, dan `Hexagon.tsx` berbasis CSS/SVG murni (`aria-hidden="true"`, `pointer-events-none`).
   - **Batch 2B**: Implementasikan `ParticleBackground.tsx` (`"use client"`) berbasis HTML5 `<canvas>` ringan yang mendukung konfigurasi per-section (jumlah partikel, mode repulse untuk Hero vs non-interaktif untuk section lain, pause di luar viewport, dan `prefers-reduced-motion`).
   - *Checkpoint*: `tsc` & `npm run lint` PASS.
4. **Tahap 3 — Implementasi Hero Section & Penyelarasan Navbar**
   - **Batch 3A**: Selaraskan `components/layout/Navbar.tsx` dengan `01-HERO.yaml` (warna `#040000`, border `#520000`, tinggi & gap desktop, Georgia serif `"K"`, serta *active red underline indicator*).
   - **Batch 3B**: Implementasikan `components/sections/hero/HeroSection.tsx` (hapus `<header>/<nav>` duplikat, bangun tipografi `WHO / I AM`, Glow Divider, rotasi 3 role `3000ms` dengan `aria-live="polite"`, tombol `About` + `ArrowDown`, dan integrasi `ParticleBackground`).
5. **Tahap 4 — Implementasi 4 Core Content Sections *(Satu Section per Batch)***
   - **Batch 4A**: `components/sections/abouts/AboutSection.tsx` sesuai `02-ABOUT.yaml` & `about.png` (termasuk fallback elegan untuk `profileImage.src: null`, tombol `disabled` untuk Email/Social `null`, tanpa Download CV, dan efek hover parallax yang menghormati reduced motion).
   - **Batch 4B**: `components/sections/skills/SkillsSection.tsx` sesuai `03-SKILLS.yaml` & `Skills.png` (grid kategori 2×2 asimetris `1.35fr 1fr`, 12 tile gambar PNG dengan titik status merah, 4 tile Other Skills berikon simbol merah + deskripsi Indonesia, dan ornamen sirkuit bawah).
   - **Batch 4C**: `components/sections/projects/ProjectsSection.tsx` sesuai `04-PROJECTS.yaml` & `projects.png` (grid `4 → 3 → 2 → 1` kolom yang merender 8 `ProjectCard`).
   - **Batch 4D**: `components/sections/certificates/CertificatesSection.tsx` sesuai `05-CERTIFICATES.yaml` & `certificates.png` (grid `4 → 3 → 2 → 1` kolom yang merender 8 `CertificateCard` dengan `priority` pada item ke-1, serta kotak kutipan motivasi di bagian bawah).
6. **Tahap 5 — Perakitan `app/page.tsx` *(Page Assembly)***
   - Rangkai `Navbar` dan kelima section (`#hero`, `#about`, `#skills`, `#projects`, `#certificates`) di `app/page.tsx` dengan tetap menjaga `app/page.tsx` sebagai **Server Component** dan menggunakan token latar belakang yang benar (`#020202` / per-section override).
7. **Tahap 6 — Visual QA, Responsiveness, Accessibility & Production Build**
   - Uji seluruh 8 target viewport (`360px` s.d. `1586px`), keyboard focus, `prefers-reduced-motion`, kesesuaian dengan `specs/references/*.png`, perbarui metadata SEO di `app/layout.tsx`, lalu jalankan `npm run lint` dan `npm run build` hingga lulus 100%.

---

## K. Pertanyaan yang Membutuhkan Keputusan Pemilik Project

Sebelum implementasi atau perubahan kode apa pun dimulai, mohon keputusan/konfirmasi Anda terhadap 6 poin berikut:

1. **Penanganan Folder Duplikat `MyPortofolio/` (`AUD-001`)**:  
   Apakah folder `MyPortofolio/` (klon bersarang dari branch `main` lama) boleh dihapus dari project, atau Anda ingin tetap menyimpannya di disk namun di-exclude dari `.gitignore`, `tsconfig.json`, dan `eslint.config.mjs`?
2. **Penanganan File Non-Next.js di Root (`AUD-010`)**:  
   Apakah file `login_screen.dart` (kode Flutter pada commit `838face`), 4 file crash log JVM (`hs_err_pid*.log`, `replay_pid*.log`), serta file dump teks besar (`struktur.md`, `project-structure.txt`) boleh dibersihkan/diabaikan, atau ada yang masih ingin dipertahankan?
3. **Konvensi Path Folder Komponen (`AUD-008`)**:  
   Apakah kita tetap mempertahankan path fisik yang sudah ada saat ini (`components/layout/Navbar.tsx` dan `components/sections/abouts/AboutSection.tsx` sebagaimana tertulis di `PROJECT_PLAN.md`), atau Anda ingin menyesuaikannya dengan teks di `specs/` (`components/ui/Navbar.tsx` dan `components/sections/about/AboutSection.tsx`)?
4. **Perilaku Posisi `Navbar` Saat Scroll**:  
   Apakah `Navbar` tetap dipertahankan sebagai **sticky floating header** di sepanjang halaman (seperti implementasi `Navbar.tsx` saat ini, termasuk peningkatan *active section indicator* saat scroll), atau hanya statis di bagian atas `HeroSection`?
5. **Ketersediaan Aset Gambar & URL Asli (`AUD-006`, `AUD-016`)**:  
   Apakah Anda akan menyuplai 1 foto profil, 7 screenshot proyek, 8 gambar sertifikat, serta alamat email & URL sosial/proyek dalam waktu dekat, atau implementasi UI sebaiknya diselesaikan penuh terlebih dahulu menggunakan *dark-red fallback placeholder* dan tombol *disabled* yang aman?
6. **Persetujuan Memulai Tahap Eksekusi**:  
   Apakah Anda menyetujui urutan implementasi pada **Bagian J** (dimulai dari pembersihan/isolasi workspace dan revisi Phase 1 `ProjectCard.tsx` & `CertificateCard.tsx` mengikuti aturan batch di `DEVELOPMENT_WORKFLOW.md`)?
