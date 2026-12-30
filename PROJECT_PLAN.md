# PROJECT PLAN: My-Portfolio (Roadmap Implementasi Teknis)

> **Status Dokumen**: Roadmap Terkunci (Disinkronkan pada Phase 0)  
> **Branch & Commit Acuan**: `branch2` @ `838face`  
> **Dasar Perencanaan**: `PROJECT_CONTEXT.md`, `specs/00-START-HERE.md`, `specs/01-MASTER-SPEC.yaml`, `specs/02-DESIGN-TOKENS.yaml`, `specs/sections/01..05.yaml`, `specs/references/*.png`, `data/*.ts`, dan `public/images/`.

---

## 1. Project Objective & Aturan Terkunci

Membangun personal portfolio web application untuk Kelpinn yang **murni publik (tanpa login/autentikasi apa pun)**, responsif (`360px`–`1586px`), aksesibel, berkinerja tinggi, dan menerapkan estetika **Futuristic Dark-Red** berbasis Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, dan Lucide React.

### Hierarki Sumber Kebenaran (SSOT)
1. **Visual, Warna, Tipografi, & Layout**: `specs/references/*.png`, `specs/sections/01..05.yaml`, dan `specs/02-DESIGN-TOKENS.yaml` (override per section selalu menang atas token fallback global).
2. **Kontrak Data & Ketersediaan Aset Aktual**: `data/*.ts` dan `public/images/`.
   - `image: null` → render **fallback visual dark-red** tanpa mengarang file gambar palsu.
   - URL `null` → render sebagai **`<button disabled aria-disabled="true">`** (bukan `<a>` aktif atau tautan palsu).
3. **Path Fisik Komponen**: **PERTAHANKAN** path aktual di disk:
   - `components/layout/Navbar.tsx`
   - `components/sections/abouts/AboutSection.tsx`

---

## 2. Target Final Architecture

```text
app/page.tsx (Server Component / Page Composer)
├── Navbar (components/layout/Navbar.tsx)
├── Visual Decor Layers (NoiseLayer, GlowLayer, ParticleBackground)
└── main (#top)
    ├── HeroSection (#hero)
    ├── AboutSection (#about)         -> components/sections/abouts/AboutSection.tsx
    ├── SkillsSection (#skills)       -> grid kategori 2x2 asimetris (1.35fr 1fr)
    ├── ProjectsSection (#projects)   -> grid 4→3→2→1, render ProjectCard
    └── CertificatesSection (#certificates) -> grid 4→3→2→1 + kutipan max-width 620px, render CertificateCard
```

---

## 3. Roadmap Fase Resmi (Phase 0 – Phase 5)

### Phase 0: Cleanup Workspace & Planning Lock
- **Tujuan**: Membersihkan artefak non-Next.js/dump/folder kosong, merapikan nama file `specs/`, memperbarui `.gitignore`, serta menyinkronkan `PROJECT_CONTEXT.md`, `PROJECT_PLAN.md`, dan `DEVELOPMENT_WORKFLOW.md` dengan kondisi aktual `branch2 @ 838face`.
- **Batasan**: Tidak mengubah source code aplikasi (`app/`, `components/`, `data/*.ts` aktif).
- **Validasi**: `npx tsc --noEmit --incremental false`, `npx eslint .`, dan `git status`.

### Phase 1: Finalisasi Reusable Cards (`ProjectCard.tsx`, `CertificateCard.tsx`) & `Navbar.tsx`
- **File Target**:
  1. `components/cards/ProjectCard.tsx`
  2. `components/cards/CertificateCard.tsx`
  3. `components/layout/Navbar.tsx`
- **Cakupan**:
  - Selaraskan `ProjectCard.tsx` dengan `specs/sections/04-PROJECTS.yaml` & `specs/02-DESIGN-TOKENS.yaml` (radius card `14px`, warna/border/glow sesuai token section `projects`, fallback dark-red untuk `image: null`, serta tombol URL `null` menggunakan `<button type="button" disabled aria-disabled="true">`).
  - Selaraskan `CertificateCard.tsx` dengan `specs/sections/05-CERTIFICATES.yaml` & `specs/02-DESIGN-TOKENS.yaml` (radius `14px`, image frame `10px`, fallback dark-red untuk `image: null`, penanganan aman `credentialUrl: null`).
  - Finalisasi `components/layout/Navbar.tsx` sesuai `specs/sections/01-HERO.yaml` & `specs/02-DESIGN-TOKENS.yaml` (tokens warna/radius/border `hero`, z-index `100`, aksesibilitas keyboard & mobile drawer `< 768px`, tetap mempertahankan path `components/layout/Navbar.tsx`).
- **Validasi**: `npx tsc --noEmit --incremental false` & `npx eslint .` PASS.

### Phase 2: 5 Komponen Dekorasi (`NoiseLayer`, `GlowLayer`, `DotGrid`, `Hexagon`, `ParticleBackground`)
- **File Target**:
  1. `components/decorations/NoiseLayer.tsx`
  2. `components/decorations/GlowLayer.tsx`
  3. `components/decorations/DotGrid.tsx`
  4. `components/decorations/Hexagon.tsx`
  5. `components/decorations/ParticleBackground.tsx`
- **Cakupan**:
  - Implementasikan kelima file dekorasi yang saat ini `0 bytes` secara modular dan dapat dikonfigurasi per section (sesuai `specs/02-DESIGN-TOKENS.yaml` & `specs/sections/*.yaml`).
  - Semua elemen dekoratif wajib `aria-hidden="true"` dan `pointer-events-none`.
  - `ParticleBackground.tsx`: canvas ringan atau CSS particles, mendukung konfigurasi jumlah partikel per breakpoint, opsi mouse repulsion (aktif di Hero, nonaktif di Projects), pause saat tab tidak aktif/di luar viewport, dan menghormati `prefers-reduced-motion`.
- **Validasi**: `npx tsc --noEmit --incremental false` & `npx eslint .` PASS.

### Phase 3: `HeroSection.tsx` & `AboutSection.tsx`
- **File Target**:
  1. `components/sections/hero/HeroSection.tsx`
  2. `components/sections/abouts/AboutSection.tsx`
- **Cakupan**:
  - **`HeroSection.tsx`**: Hapus `<header>` dan `<nav>` duplikat (navigasi ditangani `components/layout/Navbar.tsx`). Implementasikan layout visual sesuai `specs/sections/01-HERO.yaml` & `specs/references/hero.png`, rotasi 3 role (`"Developer?"`, `"Designer?"`, `"Mobile Developer?"`) setiap `3000ms` dengan dukungan `prefers-reduced-motion`, `ParticleBackground` (repulse), serta tombol `"About"` ke `#about`.
  - **`AboutSection.tsx`** (pertahankan path `components/sections/abouts/AboutSection.tsx`): Implementasikan sesuai `specs/sections/02-ABOUT.yaml` & `specs/references/about.png` dengan data dari `data/about.ts`, fallback frame dark-red untuk `profileImage.src: null`, tombol Email Me dan ikon sosial (`Instagram`, `Github`, `Linkedin`) sebagai `<button type="button" disabled aria-disabled="true">` selama `href: null`, serta dekorasi `DotGrid`, `Hexagon`, `GlowLayer`, `NoiseLayer`.
- **Validasi**: `npx tsc --noEmit --incremental false` & `npx eslint .` PASS.

### Phase 4: `SkillsSection.tsx`, `ProjectsSection.tsx`, & `CertificatesSection.tsx`
- **File Target**:
  1. `components/sections/skills/SkillsSection.tsx`
  2. `components/sections/projects/ProjectsSection.tsx`
  3. `components/sections/certificates/CertificatesSection.tsx`
- **Cakupan**:
  - **`SkillsSection.tsx`**: Sesuai `specs/sections/03-SKILLS.yaml` & `specs/references/skills.png`, membaca `data/skills.ts` (16 item, 12 ikon `.png` dari `public/images/skills/` + 4 ikon simbol Lucide). Layout desktop menggunakan **grid kategori 2×2 asimetris `minmax(0, 1.35fr) minmax(0, 1fr)`** (`1.35fr 1fr`), dengan sub-kolom item per kategori (`Frontend: 5`, `Backend: 3`, `Tools: 4`, `Other: 4`) yang beradaptasi responsif di tablet/mobile.
  - **`ProjectsSection.tsx`**: Sesuai `specs/sections/04-PROJECTS.yaml` & `specs/references/projects.png`, membaca `data/projects.ts` (8 item) dan me-render `ProjectCard`. Grid responsif **4 kolom (desktop) → 3 kolom (laptop) → 2 kolom (tablet) → 1 kolom (mobile)**.
  - **`CertificatesSection.tsx`**: Sesuai `specs/sections/05-CERTIFICATES.yaml` & `specs/references/certificates.png`, membaca `data/certificates.ts` (8 item) dan me-render `CertificateCard`. Grid responsif **4 kolom (desktop) → 3 kolom (laptop) → 2 kolom (tablet) → 1 kolom (mobile)**, ditambah **kotak kutipan (`quote`) dengan `max-width: 620px`**.
- **Validasi**: `npx tsc --noEmit --incremental false` & `npx eslint .` PASS.

### Phase 5: Perakitan `app/page.tsx`, Metadata SEO, QA Visual/Responsif, & `npm run build`
- **File Target**: `app/page.tsx`, `app/layout.tsx` (metadata SEO), `app/globals.css` (bila perlu penyelarasan token/smooth scroll).
- **Cakupan**:
  - Rakit seluruh section di `app/page.tsx` dengan tetap mempertahankan `app/page.tsx` sebagai **Server Component**.
  - Lengkapi metadata SEO di `app/layout.tsx` (title, description, OpenGraph dasar).
  - Lakukan QA Visual terhadap `specs/references/*.png`, QA Responsif di seluruh viewport (`360px`, `480px`, `768px`, `1024px`, `1280px`, `1440px`, `1536px`, `1586px`), QA Aksesibilitas (keyboard focus, semantic landmarks, `prefers-reduced-motion`, tanpa horizontal overflow).
  - Jalankan `npx tsc --noEmit --incremental false`, `npm run lint`, dan `npm run build`.

---

## 4. Dependency antar Component

```mermaid
graph TD
    Page["app/page.tsx (RSC)"] --> Navbar["components/layout/Navbar.tsx"]
    Page --> Hero["components/sections/hero/HeroSection.tsx"]
    Page --> About["components/sections/abouts/AboutSection.tsx"]
    Page --> Skills["components/sections/skills/SkillsSection.tsx"]
    Page --> Projects["components/sections/projects/ProjectsSection.tsx"]
    Page --> Certs["components/sections/certificates/CertificatesSection.tsx"]

    Projects --> ProjectCard["components/cards/ProjectCard.tsx"]
    Certs --> CertificateCard["components/cards/CertificateCard.tsx"]

    Hero --> ParticleBg["components/decorations/ParticleBackground.tsx"]
    About --> DotGrid["components/decorations/DotGrid.tsx"]
    About --> Hexagon["components/decorations/Hexagon.tsx"]
    About --> GlowLayer["components/decorations/GlowLayer.tsx"]
    About --> NoiseLayer["components/decorations/NoiseLayer.tsx"]
    Skills --> DotGrid
    Skills --> Hexagon
    Skills --> GlowLayer
    Skills --> NoiseLayer
    Projects --> DotGrid
    Projects --> Hexagon
    Projects --> GlowLayer
    Projects --> NoiseLayer
    Projects --> ParticleBg
    Certs --> DotGrid
    Certs --> Hexagon
    Certs --> GlowLayer
    Certs --> NoiseLayer
    Certs --> ParticleBg

    Navbar --> NavData["data/navigation.ts"]
    Hero --> HeroData["data/hero.ts"]
    About --> AboutData["data/about.ts"]
    Skills --> SkillsData["data/skills.ts"]
    Projects --> ProjectsData["data/projects.ts"]
    Certs --> CertsData["data/certificates.ts"]
```

---

## 5. Data & Asset Mapping

| Data File              | Component Pengkonsumsi                           | Aset Aktual (`public/images/`)          | Aturan Penanganan `null`                                           |
| ---------------------- | ------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------ |
| `data/navigation.ts`   | `components/layout/Navbar.tsx`                   | —                                       | 4 tautan anchor (`#about`, `#skills`, `#projects`, `#certificates`) |
| `data/hero.ts`         | `HeroSection.tsx`                                | —                                       | Rotasi 3 role (`3000ms`); tombol About → `#about`                  |
| `data/about.ts`        | `components/sections/abouts/AboutSection.tsx`    | `public/images/profile/` (kosong)       | `profileImage.src: null` → fallback dark-red; URL `null` → `<button disabled aria-disabled="true">` |
| `data/skills.ts`       | `SkillsSection.tsx`                              | `public/images/skills/*.png` (12 file)  | 12 ikon `.png` + 4 ikon simbol Lucide                              |
| `data/projects.ts`     | `ProjectsSection.tsx`, `ProjectCard.tsx`         | `public/images/projects/puskesmas.jpg`  | 7 `image: null` → fallback dark-red; URL `null` → `<button disabled aria-disabled="true">` |
| `data/certificates.ts` | `CertificatesSection.tsx`, `CertificateCard.tsx` | `public/images/certificates/` (kosong)  | 8 `image: null` → fallback dark-red; URL `null` → `<button disabled aria-disabled="true">` |

---

## 6. Hal yang TIDAK Boleh Dilakukan

1. **JANGAN menambahkan fitur login, registrasi, atau autentikasi** — portofolio ini murni publik.
2. **JANGAN mengarang URL sosial, email, case study, website, atau credential** yang bernilai `null` di `data/*.ts`.
3. **JANGAN membuat aset gambar palsu** untuk mengisi nilai `image: null`.
4. **JANGAN memindahkan/mengubah path fisik** `components/layout/Navbar.tsx` atau `components/sections/abouts/AboutSection.tsx`.
5. **JANGAN menambah dependency baru** tanpa persetujuan eksplisit.
6. **JANGAN menjalankan operasi Git destruktif atau commit/push otomatis** tanpa instruksi eksplisit.
