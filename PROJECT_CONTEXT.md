# PROJECT CONTEXT: My-Portfolio (Kelpinn Portfolio)

> **Status Dokumen**: Terverifikasi & Disinkronkan pada Phase 0 (Cleanup Workspace & Planning Lock)  
> **Branch & Commit Acuan**: `branch2` @ `838face`  
> **Tujuan**: Menjadi rujukan kondisi teknis aktual, hierarki Sumber Kebenaran (SSOT), arsitektur, dan status progres pengembangan portofolio Next.js.

---

## 1. Identitas & Sifat Project

- **Nama Project**: `my-portfolio` (Judul Spesifikasi: `Kelpinn Portfolio`)
- **Sifat Aplikasi**: **Portofolio publik statis (Single Page Portfolio)**. Aplikasi ini **murni publik dan TIDAK membutuhkan fitur login, registrasi, atau autentikasi apa pun**.
- **Lokasi Root**: `d:\PERKULIAHAN\portofolio\ProjectNext.js\Next.JS\My-Portfolio`
- **Framework & Runtime**: Next.js `^16.2.12` (App Router) dengan React `19.2.4` / React DOM `19.2.4`
- **Bahasa**: TypeScript `^5` (`@types/node ^20`, `@types/react ^19`, `@types/react-dom ^19`)
- **Package Manager**: `npm` (`package-lock.json` terdeteksi)
- **Styling**: Tailwind CSS `^4` (`@tailwindcss/postcss ^4`, `postcss.config.mjs`, `app/globals.css`)
- **Animasi & Icon**: Framer Motion `^12.43.0`, Lucide React `^1.27.0`
- **Font**: Inter (`next/font/google` dengan variabel `--font-inter`)
- **Scripts `package.json`**:
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `eslint`

---

## 2. Hierarki Sumber Kebenaran (SSOT — Dikunci)

1. **Visual, Warna, Tipografi, & Layout**:
   - `specs/references/*.png` (validasi komposisi statis)
   - `specs/sections/01-HERO.yaml` s.d. `05-CERTIFICATES.yaml` (kontrak detail per section)
   - `specs/02-DESIGN-TOKENS.yaml` (token fallback global + override per section)
2. **Kontrak Data & Ketersediaan Aset Aktual**:
   - `data/*.ts` dan `public/images/`
   - Aset `image: null` → tampilkan **fallback visual dark-red** (tanpa mengarang aset palsu).
   - URL `null` → render sebagai **`<button disabled aria-disabled="true">`** (tanpa tautan palsu `<a>`).
3. **Path Fisik Komponen**:
   - **PERTAHANKAN** path aktual yang sudah ada di disk:
     - `components/layout/Navbar.tsx` (meski `specs/` menulis `components/ui/Navbar.tsx`)
     - `components/sections/abouts/AboutSection.tsx` (meski `specs/` menulis `components/sections/about/AboutSection.tsx`)

---

## 3. Tumpukan Teknologi (Technology Stack)

| Kategori           | Teknologi / Library         | Versi / Keterangan |
| ------------------ | --------------------------- | ------------------ |
| Core Framework     | Next.js (App Router)        | `^16.2.12`         |
| UI Library         | React                       | `19.2.4`           |
| Language           | TypeScript                  | `^5`               |
| Styling            | Tailwind CSS                | `^4`               |
| Motion / Animation | Framer Motion               | `^12.43.0`         |
| Iconography        | Lucide React                | `^1.27.0`          |
| Font Optimization  | `next/font/google`          | Inter Variable     |
| Linter             | ESLint + eslint-config-next | `^9` / `^16.2.12`  |

---

## 4. Arsitektur Project

- **Pola Arsitektur**: Single Page Portfolio berbasis Next.js App Router.
- **Strategi Rendering**: React Server Components (RSC) untuk `app/layout.tsx` dan `app/page.tsx`; Client Components (`"use client"`) hanya untuk komponen yang membutuhkan state, event handler, animasi interaktif, atau browser API.
- **Strategi Data**: Static Local TypeScript Data Modules (`data/*.ts`) tanpa dependensi CMS, database, atau autentikasi.
- **Design Tokens & Theme**: Tema **Futuristic Dark-Red** dengan palet warna, tipografi, radius, efek glow, dan override per section yang sepenuhnya merujuk ke **`specs/02-DESIGN-TOKENS.yaml`** (fallback global: page `#020202`, surface `#080808`, card `#0B0B0B`, red primary `#EF2B2B`, red dark `#7F1015`, red bright `#FF2D2D`; dengan override spesifik tiap section di `section_overrides`).

---

## 5. Struktur Folder Aktual (Pasca Phase 0 Cleanup)

```text
My-Portfolio/
├── .git/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                          # Placeholder (hanya Navbar + h1)
├── components/
│   ├── cards/
│   │   ├── CertificateCard.tsx           # Terisi di working tree (3.938 bytes, modified)
│   │   └── ProjectCard.tsx               # Terisi di working tree (4.958 bytes, modified)
│   ├── decorations/
│   │   ├── DotGrid.tsx                   # 0 bytes (kosong)
│   │   ├── GlowLayer.tsx                 # 0 bytes (kosong)
│   │   ├── Hexagon.tsx                   # 0 bytes (kosong)
│   │   ├── NoiseLayer.tsx                # 0 bytes (kosong)
│   │   └── ParticleBackground.tsx        # 0 bytes (kosong)
│   ├── layout/
│   │   └── Navbar.tsx                    # Terisi (3.601 bytes, path fisik dipertahankan)
│   └── sections/
│       ├── abouts/
│       │   └── AboutSection.tsx          # 0 bytes (path fisik dipertahankan)
│       ├── certificates/
│       │   └── CertificatesSection.tsx   # 0 bytes (kosong)
│       ├── hero/
│       │   └── HeroSection.tsx           # Tahap dasar (1.109 bytes, modified; masih ada <header>/<nav> duplikat)
│       ├── projects/
│       │   └── ProjectsSection.tsx       # 0 bytes (kosong)
│       └── skills/
│           └── SkillsSection.tsx         # 0 bytes (kosong)
├── data/
│   ├── about.ts
│   ├── certificates.ts
│   ├── hero.ts
│   ├── navigation.ts
│   ├── projects.ts
│   └── skills.ts
├── docs/
│   └── audit/
│       ├── audit-report.md
│       ├── brief.md
│       └── legacy-audit-prompt.md        # Dipindah dari PROJECT_AUDIT_INSTRUCTIONS.md
├── public/
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg
│   └── images/
│       ├── certificates/                 # Kosong (0 file)
│       ├── profile/                      # Kosong (0 file)
│       ├── projects/                     # 1 file: puskesmas.jpg
│       └── skills/                       # 12 file .png (cocok dengan data/skills.ts)
├── specs/
│   ├── 00-START-HERE.md
│   ├── 01-MASTER-SPEC.yaml
│   ├── 02-DESIGN-TOKENS.yaml
│   ├── VALIDATION-REPORT.md              # Dirapikan dari VALIDATIOIN-REPORT.md
│   ├── references/
│   │   ├── about.png
│   │   ├── certificates.png
│   │   ├── hero.png
│   │   ├── projects.png
│   │   └── skills.png                    # Dirapikan dari Skills.png
│   └── sections/
│       ├── 01-HERO.yaml
│       ├── 02-ABOUT.yaml
│       ├── 03-SKILLS.yaml
│       ├── 04-PROJECTS.yaml
│       └── 05-CERTIFICATES.yaml
├── .gitignore                            # Termasuk pola hs_err_pid*.log & replay_pid*.log
├── AGENTS.md                             # Utuh
├── CLAUDE.md                             # Utuh (@AGENTS.md)
├── DEVELOPMENT_WORKFLOW.md
├── IMAGE_MANIFEST.txt
├── PROJECT_CONTEXT.md
├── PROJECT_PLAN.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

> **Catatan Kebersihan Workspace**:
> - Folder duplikat historis `MyPortofolio/` **sudah tidak ada** di workspace (hanya sempat tercatat pada snapshot lama `struktur.md`).
> - Artefak non-Next.js & dump usang (`login_screen.dart`, `hs_err_pid*.log`, `replay_pid*.log`, `project-structure.txt`, `struktur.md`) serta file/folder kosong tak terpakai (`data/profile.ts`, `prompts/`, `public/coba/`) telah dibersihkan pada Phase 0.

---

## 6. Arsitektur Komponen & Status Aktual

### A. Layout & Core
- **`app/layout.tsx`** [SELESAI]: RootLayout, font `Inter` (`--font-inter`), metadata dasar, `lang="id"`.
- **`app/page.tsx`** [PLACEHOLDER]: Baru me-render `<Navbar />` dan `<main id="top"><h1>Kelpinn Portfolio</h1></main>`.
- **`components/layout/Navbar.tsx`** [IMPLEMENTED — PERLU FINALISASI PHASE 1]: Navigasi desktop + mobile toggle (`useState`, Escape handler) yang membaca `data/navigation.ts`. Path fisik `components/layout/Navbar.tsx` dipertahankan.

### B. Reusable Cards
- **`components/cards/ProjectCard.tsx`** [TERISI DI WORKING TREE — PERLU FINALISASI PHASE 1]: Sudah memiliki implementasi awal (`4.958 bytes`, `modified`). Perlu diselaraskan di Phase 1 (mis. radius `14px` sesuai `02-DESIGN-TOKENS.yaml`/`04-PROJECTS.yaml`, penyesuaian badge, dan memastikan URL `null` memakai `<button disabled aria-disabled="true">`).
- **`components/cards/CertificateCard.tsx`** [TERISI DI WORKING TREE — PERLU FINALISASI PHASE 1]: Sudah memiliki implementasi awal (`3.938 bytes`, `modified`). Perlu diselaraskan di Phase 1 sesuai `05-CERTIFICATES.yaml` & aturan SSOT.

### C. Decorations (`components/decorations/`)
- **`NoiseLayer.tsx`**, **`GlowLayer.tsx`**, **`DotGrid.tsx`**, **`Hexagon.tsx`**, **`ParticleBackground.tsx`**: **Kelima file saat ini berukuran `0 bytes` (kosong)** dan akan diimplementasikan pada Phase 2.

### D. Page Sections (`components/sections/`)
- **`components/sections/hero/HeroSection.tsx`** [TAHAP DASAR — `modified`]: Baru merender markup polos dari `data/hero.ts` dan `data/navigation.ts`, serta masih mengandung `<header>`/`<nav>` duplikat yang harus dihapus pada Phase 3.
- **`components/sections/abouts/AboutSection.tsx`** [`0 bytes`]: Belum terimplementasi. Path fisik `abouts/` dipertahankan.
- **`components/sections/skills/SkillsSection.tsx`** [`0 bytes`]: Belum terimplementasi.
- **`components/sections/projects/ProjectsSection.tsx`** [`0 bytes`]: Belum terimplementasi.
- **`components/sections/certificates/CertificatesSection.tsx`** [`0 bytes`]: Belum terimplementasi.

---

## 7. Arsitektur Data (`data/*.ts`) & Aset (`public/images/`)

- **`data/navigation.ts`**: 4 item (`about`, `skills`, `projects` [label `"Project"`], `certificates`).
- **`data/hero.ts`**: Brand (`"K"`, `"Kelpinn"`), heading (`"WHO"` / `"I AM"`), 3 role (`"Developer?"`, `"Designer?"`, `"Mobile Developer?"`), interval `3000ms`, tombol `"About"` (`#about`).
- **`data/about.ts`**: Section label, heading, subtitle, 3 baris bio, `contact` (`email: null`, `href: null`), `profileImage` (`src: null`, `alt: null`), 3 `socialLinks` (`href: null`), `downloadCv` (`enabled: false`). Folder `public/images/profile/` kosong.
- **`data/skills.ts`**: 4 kategori (`frontend`, `backend`, `tools`, `other`) dan 16 skill item. 12 ikon merujuk ke `/images/skills/*.png` dan **seluruh 12 file `.png` tersedia di `public/images/skills/`** (catatan: `03-SKILLS.yaml` mencantumkan `.svg`, namun SSOT aset aktual mengikuti `data/skills.ts` & `public/images/skills/*.png`).
- **`data/projects.ts`**: 8 project item. Hanya `puskesmas-tandang` yang memiliki gambar (`/images/projects/puskesmas.jpg`, file tersedia di `public/images/projects/puskesmas.jpg`). 7 proyek lain memiliki `image: null`, dan seluruh `caseStudyUrl`/`websiteUrl` bernilai `null`.
- **`data/certificates.ts`**: 8 certificate item. Seluruh 8 item memiliki `image: null` dan `credentialUrl: null`. Folder `public/images/certificates/` kosong.

---

## 8. Status Git Aktual

- **Branch Aktif**: `branch2` (sinkron dengan `origin/branch2`)
- **5 Commit Terakhir**:
  - `838face`: `fghj`
  - `146e472`: `aku nambah ts , layout.tsx, navbar.tsx, page.tsx nya`
  - `12c5013`: `pindahin references ke specs`
  - `cb041e1`: `update layout.tsx doang`
  - `5f6af77`: `mantap nambahkan isi page.tsx awak`
- **Working Tree (Kode Aplikasi)**: `components/cards/CertificateCard.tsx`, `components/cards/ProjectCard.tsx`, dan `components/sections/hero/HeroSection.tsx` berstatus `modified` (tidak disentuh pada Phase 0).

---

## 9. Posisi Pengembangan Saat Ini

```text
[🟢 SELESAI]       Setup Next.js 16, React 19, Tailwind CSS v4, TypeScript, & Font Inter.
[🟢 SELESAI]       Phase 0: Cleanup Workspace & Sinkronisasi Dokumen Perencanaan.
[🟡 WORKING TREE]  Phase 1 Target: ProjectCard.tsx, CertificateCard.tsx, Navbar.tsx (perlu finalisasi).
[🔴 0 BYTES]       Phase 2 Target: NoiseLayer, GlowLayer, DotGrid, Hexagon, ParticleBackground.
[🔴 BELUM SELESAI] Phase 3 Target: HeroSection.tsx (hapus <header>/<nav> duplikat) & AboutSection.tsx (0 bytes).
[🔴 0 BYTES]       Phase 4 Target: SkillsSection.tsx, ProjectsSection.tsx, CertificatesSection.tsx.
[🔴 PLACEHOLDER]   Phase 5 Target: app/page.tsx assembly, Metadata SEO, QA Visual/Responsif, & npm run build.
```
