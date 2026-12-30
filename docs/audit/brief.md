# Codebase Intelligence Brief: My-Portfolio (Kelpinn Portfolio)

> **Generated**: 2026-12-15 | **Auditor**: Antigravity (Codebase Audit) | **Branch**: `branch2` | **HEAD Commit**: `838face` (+ 3 uncommitted modified files)

---

## 1. Identitas Project (Project Identity)

| Field | Nilai Aktual |
|---|---|
| **Tujuan** | Aplikasi web portofolio personal satu halaman (*Single-Page Portfolio*) bertema **Futuristic Dark-Red** untuk menampilkan profil, keahlian (16 item), proyek unggulan (8 item), dan sertifikasi (8 item) milik Kelpinn. |
| **Tech Stack** | Next.js `^16.2.12` (App Router), React `19.2.4`, TypeScript `^5` (`strict: true`), Tailwind CSS `^4` (`@tailwindcss/postcss`), Framer Motion `^12.43.0`, Lucide React `^1.27.0`. |
| **Package Manager** | `npm` (`package-lock.json` lockfileVersion 3). |
| **Entry Points** | `app/layout.tsx` (Root Layout, Font `Inter`, `lang="id"`) dan `app/page.tsx` (Home Page Composer). |
| **Build & Run** | Dev: `npm run dev` \| Prod Build: `npm run build` \| Start: `npm run start` |
| **Lint & Typecheck** | Lint: `npm run lint` (ESLint 9 + `eslint-config-next`) \| Typecheck (read-only): `npx tsc --noEmit --incremental false` |

---

## 2. Peta Arsitektur (Architecture Map)

```text
app/                         → Next.js 16 App Router (layout.tsx, page.tsx, globals.css, favicon.ico)
components/layout/           → Navigasi utama sticky/responsive (Navbar.tsx)
components/sections/hero/    → Hero section (HeroSection.tsx — kerangka HTML dasar tanpa styling)
components/sections/abouts/  → About section (AboutSection.tsx — 0 bytes / belum dibuat)
components/sections/skills/  → Skills section (SkillsSection.tsx — 0 bytes / belum dibuat)
components/sections/projects/→ Projects section (ProjectsSection.tsx — 0 bytes / belum dibuat)
components/sections/certificates/ → Certificates section (CertificatesSection.tsx — 0 bytes / belum dibuat)
components/cards/            → Reusable cards (ProjectCard.tsx & CertificateCard.tsx — uncommitted di working tree)
components/decorations/      → Layer efek visual (DotGrid, GlowLayer, Hexagon, NoiseLayer, ParticleBackground — SEMUA 0 bytes)
data/                        → Single source of truth konten statis TypeScript (navigation, hero, about, skills, projects, certificates)
public/images/               → Aset gambar produksi (12 PNG di skills/, 1 JPG di projects/, profile/ & certificates/ kosong)
specs/                       → Kontrak spesifikasi desain YAML (01-MASTER-SPEC, 02-DESIGN-TOKENS, sections/01..05) & references/*.png
docs/audit/                  → Output laporan audit & intelligence brief ini
```

### Daftar Abaikan (Skip List — Jangan Dibaca/Diedit)

- `node_modules/`, `.next/`, `.git/`, `tsconfig.tsbuildinfo` — hasil build/instalasi & internal Git.
- **`MyPortofolio/`** — **PENTING**: hasil *nested `git clone`* dari branch `main` lama (commit `bc6ac56`) yang berada di dalam root folder. Jangan mengimpor atau mengedit file di dalamnya.
- `struktur.md` (1,21 MB) & `project-structure.txt` (2,41 MB) — dump `tree` teks besar yang memuat ribuan baris `node_modules`/`.next`.
- `login_screen.dart` — file kode Flutter/Dart asing yang tidak sengaja ter-commit pada `838face`.
- `hs_err_pid*.log` & `replay_pid*.log` — file log crash JVM/Java yang tidak berkaitan dengan kode Next.js.

---

## 3. Indeks File Kritis (Critical Files Index)

| Path File | Fungsi Utama | Detail Penting (Signature / Konstanta / Catatan) |
|---|---|---|
| `specs/01-MASTER-SPEC.yaml` | Kontrak arsitektur & urutan section global | Menetapkan urutan 5 section (`hero`, `about`, `skills`, `projects`, `certificates`), 4 item navigasi (tanpa Contact), serta hierarki *source of truth*. |
| `specs/02-DESIGN-TOKENS.yaml` | Token desain global & *section overrides* | Fallback global (`#020202`, `#080808`, `#EF2B2B`) + override warna/tipografi/radius/partikel spesifik untuk tiap section. |
| `specs/sections/01-HERO.yaml` s.d. `05-CERTIFICATES.yaml` | Spesifikasi ukuran, layout, animasi, & responsif per section | Kontrak visual utama yang harus diikuti sebelum menulis JSX/Tailwind pada section terkait. |
| `app/globals.css` | CSS global & Tailwind v4 `@import "tailwindcss"` | Mendefinisikan CSS custom properties (`--bg-page: #020202`, `--red-primary: #ef2b2b`, `--container-max-width: 1440px`), `scroll-behavior: smooth`, dan `prefers-reduced-motion`. |
| `app/layout.tsx` | Root Server Component | Memuat Google Font `Inter` (`--font-inter`), `metadata` dasar, dan `<html lang="id">`. |
| `app/page.tsx` | Komposer halaman utama (RSC) | Saat ini masih *placeholder* (hanya me-render `<Navbar />` dan `<main id="top"><h1>Kelpinn Portfolio</h1></main>`). |
| `components/layout/Navbar.tsx` | Client Component (`"use client"`) untuk navigasi | Default export `Navbar()`. Membaca `navigationItems`, mendukung mobile menu (`useState` + tombol `Escape`). Perlu penyesuaian active underline & ukuran desktop sesuai `01-HERO.yaml`. |
| `components/sections/hero/HeroSection.tsx` | Named export `HeroSection()` | Masih kerangka HTML mentah tanpa styling, belum ada rotasi role, dan masih memuat `<header>/<nav>` duplikat. |
| `components/cards/ProjectCard.tsx` | Named export `ProjectCard({ project, caseStudyLabel, websiteLabel })` | **Uncommitted** di working tree. Menangani `image: null`, tetapi masih memiliki deviasi visual dari `04-PROJECTS.yaml` (badge `Featured` ekstra, gambar tanpa padding dalam, ikon tombol salah). |
| `components/cards/CertificateCard.tsx` | Named export `CertificateCard({ certificate, className })` | **Uncommitted** di working tree. Sudah selaras dengan mayoritas `05-CERTIFICATES.yaml` (`aspect-[1.815/1]`, fallback `Award`, badge kategori, `CalendarDays`). |
| `data/navigation.ts` | Data 4 menu navigasi | `export const navigationItems` (`#about`, `#skills`, `#projects` berlabel `"Project"`, `#certificates`). |
| `data/hero.ts` | Data konten Hero | `export const heroData` (brand `K`/`Kelpinn`, heading `WHO`/`I AM`, 3 `roles`, `roleRotationInterval: 3000`, `aboutButton`). |
| `data/about.ts` | Data konten About | `export const aboutData` (3 baris `description`, `profileImage: { src: null, alt: null }`, `contact.href: null`, 3 `socialLinks` dengan `href: null`, `downloadCv.enabled: false`). |
| `data/skills.ts` | Tipe & data 16 keahlian | `export const skillsSectionData`, `export const skills: SkillItem[]` (12 item `type: "image"` menunjuk `/images/skills/*.png`, 4 item `type: "symbol"` untuk kategori `other`). |
| `data/projects.ts` | Tipe & data 8 proyek | `export interface ProjectItem`, `export const projectsSectionData`, `export const projects` (item ke-1 `/images/projects/puskesmas.jpg`, item 2–8 `image: null`, seluruh URL `null`). |
| `data/certificates.ts` | Tipe & data 8 sertifikat | `export interface CertificateItem`, `export const certificatesSectionData` (termasuk `quote`), `export const certificates` (8 item, seluruh `image: null` dan `credentialUrl: null`). |

---

## 4. Siklus Eksekusi & Alur Render (Execution Lifecycle)

Aplikasi berjalan sebagai *Static / Server-Rendered Single-Page Application* pada Next.js 16 App Router tanpa API Routes atau database:

```text
1. Request "/" → app/layout.tsx (Server Component)
   └─ Menginjeksi variabel font `--font-inter`, `globals.css`, dan struktur `<html lang="id"><body>`.
2. Render Halaman → app/page.tsx (Server Component / Page Composer)
   ├─ Saat ini (Aktual): Hanya me-render `<Navbar />` + `<main id="top"><h1>Kelpinn Portfolio</h1></main>`.
   └─ Target Arsitektur:
      ├─ Navbar (Client Component — sticky navigation & mobile drawer)
      └─ main#top
         ├─ HeroSection (#hero)         ← membaca data/hero.ts + ParticleBackground (repulse cursor)
         ├─ AboutSection (#about)       ← membaca data/about.ts + DotGrid, GlowLayer, Hexagon, NoiseLayer
         ├─ SkillsSection (#skills)     ← membaca data/skills.ts + public/images/skills/*.png + dekorasi
         ├─ ProjectsSection (#projects) ← membaca data/projects.ts → memetakan 8x ProjectCard
         └─ CertificatesSection (#certificates) ← membaca data/certificates.ts → memetakan 8x CertificateCard + Quote
```

---

## 5. Grafik Dependensi Modul (Dependency Graph)

```text
[Aktual Terhubung ke Halaman]
app/layout.tsx ──► app/globals.css
app/page.tsx   ──► components/layout/Navbar.tsx ──► data/navigation.ts

[Aktual Ada di Disk, Belum Dipasang ke app/page.tsx]
components/sections/hero/HeroSection.tsx ──► data/hero.ts, data/navigation.ts
components/cards/ProjectCard.tsx         ──► data/projects.ts (type ProjectItem), public/images/projects/puskesmas.jpg
components/cards/CertificateCard.tsx     ──► data/certificates.ts (type CertificateItem)

[File 0 Bytes — Belum Terhubung]
components/sections/{abouts/AboutSection, skills/SkillsSection, projects/ProjectsSection, certificates/CertificatesSection}.tsx
components/decorations/{DotGrid, GlowLayer, Hexagon, NoiseLayer, ParticleBackground}.tsx
data/profile.ts (0 bytes — tidak dipakai spesifikasi mana pun)
```

---

## 6. Pola & Konvensi Kode (Patterns & Conventions)

| Aspek | Konvensi Wajib di Project Ini |
|---|---|
| **Hierarki Kebenaran** | 1. Keputusan eksplisit user → 2. `specs/sections/*.yaml` → 3. `specs/references/*.png` → 4. `data/*.ts` → 5. `01-MASTER-SPEC.yaml` → 6. `02-DESIGN-TOKENS.yaml`. |
| **Server vs Client** | Pertahankan `app/layout.tsx` dan `app/page.tsx` sebagai Server Components. Tambahkan `"use client"` hanya pada komponen yang memakai React hooks (`useState`, `useEffect`), event interaktif, Canvas/partikel, atau Framer Motion. |
| **Integritas Data** | Semua teks, daftar item, alt text, dan URL wajib dibaca dari `data/*.ts` menggunakan `.map()`. **Dilarang keras** mengarang URL, email, atau path gambar palsu untuk menggantikan `null`. |
| **Penanganan `null`** | Jika `image === null`, tampilkan fallback visual bertema dark-red tanpa mengubah `data/*.ts`. Jika URL (`href` / `caseStudyUrl` / `websiteUrl` / `credentialUrl`) bernilai `null`, jangan merender `<a href="#">`; render elemen non-link atau `<button disabled aria-disabled="true">`. |
| **Bahasa Konten UI** | Campuran sesuai `data/*.ts` (heading/label/tombol berbahasa Inggris; deskripsi proyek, deskripsi Other Skills, serta deskripsi & kutipan sertifikat berbahasa Indonesia). Jangan menerjemahkan konten yang sudah dikunci di `data/*.ts`. |
| **Ekspor Komponen** | `Navbar.tsx` menggunakan `export default function Navbar()`, sedangkan `HeroSection`, `ProjectCard`, dan `CertificateCard` menggunakan **named export** (`export function ...`). Selalu cek export aktual sebelum mengimpor. |

---

## 7. Ranjau Teknis yang Diketahui (Known Landmines)

1. **Semua 5 File di `components/decorations/` Berukuran 0 Bytes**: `PROJECT_CONTEXT.md` dan `PROJECT_PLAN.md` keliru menulis bahwa `GlowLayer.tsx`, `Hexagon.tsx`, dan `NoiseLayer.tsx` sudah memiliki isi file, lalu langsung mengimpornya di snippet `app/page.tsx` Phase 4. Faktanya kelimanya **0 bytes** dan wajib diimplementasikan terlebih dahulu sebelum diimpor.
2. **Folder Bersarang `MyPortofolio/` Ikut Terpindai TypeScript & ESLint**: `tsconfig.json` memiliki `"include": ["**/*.ts", "**/*.tsx"]` dan hanya mengecualikan `node_modules`. Jika ada perubahan tipe atau error di dalam `MyPortofolio/`, `tsc` dan `eslint` di root project akan ikut gagal.
3. **Duplikasi `<header>` & `<nav>` di `HeroSection.tsx`**: `HeroSection.tsx` baris 7–24 merender brand dan menu navigasi sendiri, padahal `app/page.tsx` sudah merender `<Navbar />`. Menggabungkan keduanya apa adanya akan memunculkan dua navbar.
4. **Perbedaan Path & Casing Antara Dokumen `specs/` dan Filesystem**:
   - Di disk: `components/sections/abouts/AboutSection.tsx` (jamak `abouts`), sedangkan di `specs/`: `about/AboutSection.tsx`.
   - Di disk: `components/layout/Navbar.tsx`, sedangkan di `specs/`: `components/ui/Navbar.tsx`.
   - Di disk: `specs/references/Skills.png` (`S` kapital) dan `specs/VALIDATIOIN-REPORT.md` (typo `VALIDATIOIN`), sedangkan di dokumen tertulis `skills.png` dan `VALIDATION-REPORT.md`.
5. **Token Warna Usang di `PROJECT_CONTEXT.md` & `PROJECT_PLAN.md`**: Dokumen perencanaan lama menyebut `#0A0A0C`, `#121216`, `#FF2E4D`, sedangkan spesifikasi final yang sah di `specs/02-DESIGN-TOKENS.yaml` dan `app/globals.css` menggunakan `#020202`, `#080808`, `#0B0B0B`, `#EF2B2B`, `#FF2D2D` beserta *section-specific overrides*.
6. **Perubahan Uncommitted di Working Tree**: `CertificateCard.tsx`, `ProjectCard.tsx`, dan `HeroSection.tsx` memiliki perubahan uncommitted di `branch2`. Jangan pernah menjalankan `git checkout -- .`, `git restore .`, atau `git reset --hard`.

---

## 8. Keputusan Arsitektur Aktif (Active Decisions)

| Keputusan | Pilihan Final | Alasan |
|---|---|---|
| **Contact Section** | Ditiadakan (4 menu: `About`, `Skills`, `Project`, `Certificates`) | Gambar `hero.png` menampilkan `Contact`, tetapi paket spesifikasi final menggantinya dengan `Certificates` karena aksi kontak sudah terintegrasi di `AboutSection`. |
| **Variasi Warna Antar-Section** | Dipertahankan (*Intentional Overrides*) | Hero (`#000000` / `#BD1219`), About (`#191A1B` / `#E53135`), Skills (`#040404` / `#FF2D2D`), Projects (`#050505` / `#EF2B2B`), Certificates (`#020202` / `#EF2027`) sengaja tidak diseragamkan paksa agar sesuai masing-masing referensi visual. |
| **Penyimpanan Data** | Modul TypeScript statis (`data/*.ts`) | Menjamin *compile-time type safety* tanpa overhead CMS/database untuk portofolio personal. |
| **Download CV di About** | Dinonaktifkan (`downloadCv.enabled: false`) | Disimpan di `data/about.ts` sebagai catatan historis namun dilarang dirender karena tidak ada pada `about.png`. |

---

## 9. Pekerjaan yang Belum Selesai (What's Missing / Incomplete)

- **Revisi `ProjectCard.tsx`** agar patuh penuh pada `04-PROJECTS.yaml` (hapus overlay badge `Featured`, tambahkan padding frame gambar `9px`, gunakan ikon `BookOpen` & `Globe2` di kiri tombol, gunakan `<button disabled>` saat URL `null`).
- **Implementasi 5 komponen dekorasi** (`DotGrid.tsx`, `GlowLayer.tsx`, `Hexagon.tsx`, `NoiseLayer.tsx`, `ParticleBackground.tsx` — semuanya masih 0 bytes).
- **Implementasi 4 section kosong** (`AboutSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, `CertificatesSection.tsx` — semuanya masih 0 bytes).
- **Redesain & penyelesaian `HeroSection.tsx` + penyelarasan `Navbar.tsx`** (tipografi `WHO / I AM`, glow divider, animasi rotasi role 3 detik, tombol `About ↓`, active underline indicator).
- **Perakitan `app/page.tsx`** untuk merender seluruh 5 section secara berurutan.
- **Penyediaan aset gambar asli** oleh pemilik project (1 foto profil, 7 screenshot proyek, 8 gambar sertifikat) dan URL kontak/sosial/kredensial.

---

## 10. Panduan Mulai Cepat (Quick Start for Next Agent)

1. Baca `docs/audit/audit-report.md` (terutama Bagian H, I, J, dan K) serta pastikan keputusan pemilik project sudah dikonfirmasi.
2. Sebelum menyentuh satu komponen, baca `DEVELOPMENT_WORKFLOW.md`: kerjakan dalam **batch terkontrol** (1–2 file terkait per batch), periksa `git status`, baca YAML section spesifik di `specs/sections/`, dan periksa gambar acuan di `specs/references/`.
3. Jangan menambah package npm baru — seluruh kebutuhan UI, ikon, dan animasi sudah tercakup oleh Next.js 16, Tailwind CSS v4, Framer Motion 12, Lucide React, dan HTML5 Canvas/SVG.
4. Validasi setiap batch dengan `npx tsc --noEmit --incremental false` dan `npm run lint` sebelum melaporkan progres.
