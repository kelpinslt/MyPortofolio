DEVELOPMENT_WORKFLOW --- My-Portfolio

Status: Development Workflow
Tanggal: 4 September 2026
Project: My-Portfolio

Dokumen ini adalah prosedur operasional development. Dokumen ini tidak
menggantikan PROJECT_CONTEXT.md atau PROJECT_PLAN.md.

1. Sumber Acuan dan Hierarki

Gunakan sumber berikut sesuai fungsinya:

PROJECT_CONTEXT.md --- kondisi aktual project.

PROJECT_PLAN.md --- roadmap, fase, urutan implementasi,
dependency, checkpoint, dan DoD.

specs/ --- specification visual dan teknis.

data/ --- source of truth content/data.

public/ --- asset yang benar-benar tersedia.

DEVELOPMENT_WORKFLOW.md --- prosedur eksekusi dan validation.

Workflow tidak mengubah roadmap. Jika workflow dan roadmap tampak
bertentangan, jangan menebak; verifikasi terlebih dahulu.

2. Prinsip Wajib

Read before edit.

Audit before implementation.

Follow the approved roadmap.

Verify actual source before making assumptions.

Implement in controlled batches.

Validate every meaningful change.

Do not expand scope without approval.

Do not invent content, URL, asset, data, atau dependency.

Jangan mengubah specs/ atau data/ untuk membenarkan
implementasi.

Jangan melakukan destructive Git operation.

Jangan menyatakan DONE tanpa evidence.

Pertahankan arsitektur yang ada kecuali perubahan memang diwajibkan
oleh plan/spec.

3. Status Development

Gunakan status:

NOT_STARTED → AUDITED → IN_PROGRESS → IMPLEMENTED
→ VALIDATED → VISUALLY_CHECKED → DONE

IMPLEMENTED tidak sama dengan DONE. DONE membutuhkan validation yang
relevan.

4. Roadmap Resmi

Ikuti urutan PROJECT_PLAN.md:

PHASE 0
Cleanup Workspace & Planning Lock
(tanpa mengubah source code aplikasi)
↓
PHASE 1
Finalisasi Reusable Cards (ProjectCard.tsx, CertificateCard.tsx)
& Navbar.tsx (pertahankan components/layout/Navbar.tsx)
↓
PHASE 2
5 Komponen Dekorasi
(NoiseLayer.tsx, GlowLayer.tsx, DotGrid.tsx, Hexagon.tsx, ParticleBackground.tsx)
↓
PHASE 3
HeroSection.tsx (hapus <header>/<nav> duplikat)
& AboutSection.tsx (pertahankan components/sections/abouts/AboutSection.tsx)
↓
PHASE 4
SkillsSection.tsx (grid 2x2 asimetris 1.35fr 1fr)
ProjectsSection.tsx (grid 4→3→2→1)
CertificatesSection.tsx (grid 4→3→2→1 + kutipan max-width: 620px)
↓
PHASE 5
Perakitan app/page.tsx (Server Component) + Metadata SEO
+ QA Visual/Responsif (360px–1586px) + Accessibility
+ npm run lint + npm run build

Status sebuah component yang belum selesai tidak otomatis mengubah
urutan roadmap. Gunakan dependency dan checkpoint dari
PROJECT_PLAN.md.

5. Pre-Flight Sebelum Setiap Batch

Sebelum mengedit:

Tentukan Current Phase.

Tentukan Current Batch.

Tentukan Files Allowed to Change.

Tentukan Expected Output.

Tentukan Validation Required.

Baca source file target.

Baca data yang dikonsumsi.

Baca specification terkait.

Verifikasi import/export dan type/interface.

Verifikasi asset yang diperlukan.

Jalankan git status untuk memastikan perubahan existing tidak
tertimpa.

Jika ada kebutuhan mengubah file di luar scope, STOP → REPORT.

6. Batch Rules

Target normal adalah 1 file utama, atau maksimal 2 file yang memiliki
hubungan langsung.

Jangan mengimplementasikan seluruh fase sekaligus.

Setiap batch harus:

AUDIT → SCOPE → IMPLEMENT → CHECK DIFF → VALIDATE → REPORT

Batch berikutnya hanya dimulai setelah batch saat ini memenuhi
checkpoint yang relevan.

7. Data Integrity

data/\*.ts adalah source of truth content.

Sebelum membuat props atau mapping, baca struktur data aktual.

Gunakan .map() untuk array data yang berulang.

Jangan:

mengarang project;

mengarang certificate;

mengarang description;

mengarang technology;

mengarang email;

mengarang social URL;

mengarang demo/GitHub URL;

mengubah null menjadi data buatan.

Jika data tidak tersedia, tangani sesuai kontraknya.

8. Asset Integrity

Gunakan hanya asset yang benar-benar ada di public/.

Untuk image: null, gunakan fallback visual sesuai specification.

Fallback:

bukan asset final;

bukan pengganti asset asli;

tidak boleh mengubah nilai data menjadi asset palsu.

Jika asset wajib tidak tersedia:

STOP
→ REPORT MISSING ASSET
→ JANGAN MEMBUAT ASSET PALSU

9. Specification Compliance

Sebelum implementasi visual:

Baca specification section terkait.

Baca specs/02-DESIGN-TOKENS.yaml.

Identifikasi requirement wajib.

Bedakan requirement dengan optional enhancement.

Implementasikan requirement wajib terlebih dahulu.

Jangan mengubah specification agar implementasi lebih mudah.

Jika sumber memiliki konflik signifikan:

STOP → IDENTIFY CONFLICT → REPORT → ASK FOR DECISION

10. Server / Client Boundary

app/page.tsx tetap Server Component / Page Composer selama tidak
ada kebutuhan teknis yang mengharuskannya menjadi Client Component.

Gunakan "use client" hanya jika component membutuhkan:

useState;

useEffect;

event handler;

browser API;

client-side interactive behavior.

Jangan menjadikan seluruh page Client Component hanya karena child
tertentu interaktif.

11. Import / Export

Sebelum integrasi:

Periksa export aktual source.

Tentukan default atau named export.

Gunakan import yang sesuai.

Jangan mengubah export style hanya untuk mengikuti contoh di plan.

Jangan mengasumsikan API component sebelum membaca source aktual.

12. Dependency

Jangan menambah dependency tanpa persetujuan eksplisit.

Sebelum mempertimbangkan package baru, periksa kemampuan yang sudah
tersedia:

Next.js;

React;

Tailwind CSS;

Framer Motion;

lucide-react;

browser-native API.

Jangan menjalankan npm install atau npm add tanpa persetujuan.

13. Styling dan Animation

Styling harus mengikuti:

specs → design tokens → existing project pattern

Jangan membuat design system baru tanpa dasar.

Animation harus restrained, ringan, dan tidak mengganggu usability.
Perhatikan prefers-reduced-motion atau useReducedMotion() bila
relevan.

Jangan menambah efek hanya agar component terlihat lebih kompleks.

14. Responsive dan Accessibility

Target viewport:

360px, 480px, 768px, 1024px,
1280px, 1440px, 1586px

Periksa:

horizontal overflow;

text clipping;

card overflow;

navigation usability;

grid behavior;

spacing.

Accessibility minimal:

semantic HTML;

heading hierarchy;

alt text;

keyboard interaction;

focus state;

button/link semantics;

contrast;

reduced motion.

15. Validation Protocol

Setelah implementation:

Source Check

Periksa changed files, diff, imports, exports, types, data binding, dan
accidental hardcoding.

Lint

npm run lint

Target: 0 errors.

Build

npm run build

Gunakan pada checkpoint yang ditentukan plan.

Visual QA

Jika perubahan visual sudah dapat dijalankan:

jalankan development server;

cek browser;

bandingkan dengan specs/references/;

cek responsive;

cek interaction.

Build sukses tidak otomatis berarti visual QA selesai.

16. Checkpoint

Phase 0

Artefak non-Next.js, dump usang, dan file/folder kosong bersih.

Nama file specs/ konsisten (skills.png, VALIDATION-REPORT.md).

PROJECT_CONTEXT.md, PROJECT_PLAN.md, dan DEVELOPMENT_WORKFLOW.md sinkron.

Source code aplikasi (app/, components/, data/*.ts aktif) tidak diubah.

TypeScript check & ESLint PASS.

Phase 1

ProjectCard.tsx, CertificateCard.tsx, dan Navbar.tsx selaras spec & SSOT.

Data type benar; image: null memakai fallback dark-red.

URL null memakai <button disabled aria-disabled="true">.

Path fisik components/layout/Navbar.tsx dipertahankan.

TypeScript check & Lint PASS.

Phase 2

Kelima dekorasi (NoiseLayer, GlowLayer, DotGrid, Hexagon, ParticleBackground) terimplementasi.

Semua dekorasi memakai aria-hidden="true" dan pointer-events-none.

ParticleBackground ringan, mendukung config per section, dan menghormati prefers-reduced-motion.

TypeScript check & Lint PASS.

Phase 3

HeroSection.tsx menghapus <header>/<nav> duplikat dan sesuai 01-HERO.yaml.

AboutSection.tsx (di components/sections/abouts/AboutSection.tsx) sesuai 02-ABOUT.yaml & data/about.ts.

TypeScript check & Lint PASS.

Phase 4

SkillsSection.tsx memakai grid 2x2 asimetris (1.35fr 1fr) dan ikon .png aktual.

ProjectsSection.tsx memakai grid 4→3→2→1 dengan ProjectCard.

CertificatesSection.tsx memakai grid 4→3→2→1 dengan CertificateCard + kutipan max-width: 620px.

Semua section ID sesuai navigation (#about, #skills, #projects, #certificates).

TypeScript check & Lint PASS.

Phase 5

app/page.tsx merakit seluruh section sebagai Server Component.

Metadata SEO lengkap.

Responsive QA (360px–1586px) PASS.

Accessibility QA PASS.

Visual QA terhadap specs/references/*.png PASS.

npm run lint PASS.

npm run build PASS.

17. Git Safety

Sebelum perubahan besar:

git status

Dilarang tanpa instruksi eksplisit:

git reset --hard
git clean -fd
git checkout -- .
git restore .

Jangan menghapus atau menimpa perubahan user.

Jangan melakukan:

git commit
git push

secara otomatis.

18. File Modification Boundary

Jangan mengubah file di luar scope batch.

Perubahan terhadap:

specs/
data/
package.json
package-lock.json
next.config.ts
tsconfig.json
eslint.config.mjs

memerlukan alasan teknis yang jelas dan persetujuan jika berada di luar
scope.

19. Out-of-Scope Protocol

Jika menemukan masalah di luar batch:

JANGAN UBAH
↓
CATAT FILE
↓
JELASKAN MASALAH
↓
JELASKAN DAMPAK
↓
REPORT

Jangan melakukan opportunistic refactoring.

20. Error Protocol

Jika validation gagal:

READ COMPLETE ERROR
↓
IDENTIFY ROOT CAUSE
↓
CHECK SOURCE / DATA / IMPORT / TYPE
↓
MAKE SMALLEST CORRECTION
↓
VALIDATE AGAIN

Jangan menutupi error menggunakan any, @ts-ignore,
@ts-expect-error, atau disable lint tanpa alasan yang sah dan
persetujuan.

21. Stop Conditions

STOP dan minta keputusan jika:

specification dan source bertentangan signifikan;

data contract tidak jelas;

asset wajib tidak tersedia;

membutuhkan dependency baru;

membutuhkan perubahan arsitektur;

membutuhkan perubahan data/\*.ts;

membutuhkan perubahan specs/;

scope mulai melebar;

file di luar batch harus diubah;

solusi tidak dapat ditentukan dari sumber yang tersedia.

22. Definition of Done

Batch/component hanya boleh DONE jika requirement relevan terpenuhi:

[ ] Scope sesuai PROJECT_PLAN.md
[ ] Source sudah diaudit
[ ] Specification sudah diperiksa
[ ] Data sudah diperiksa
[ ] Asset sudah diperiksa
[ ] Implementation selesai
[ ] TypeScript valid
[ ] Import/export valid
[ ] Tidak ada hardcoded repeated content
[ ] Tidak ada invented data
[ ] Tidak ada invented URL
[ ] Tidak ada invented asset
[ ] npm run lint PASS
[ ] npm run build PASS jika checkpoint mewajibkan
[ ] Visual QA PASS jika applicable
[ ] Responsive QA PASS jika applicable
[ ] Accessibility QA PASS jika applicable

23. Development Report

Setelah setiap batch:

## DEVELOPMENT BATCH REPORT

Phase:
[Phase]

Batch:
[Batch]

Status:
DONE / BLOCKED / NEEDS DECISION

Files Changed:

- [path]

Implementation:

- [summary]

Data Used:

- [source]

Specification Used:

- [source]

Validation:

- TypeScript: PASS / FAIL
- npm run lint: PASS / FAIL / NOT RUN
- npm run build: PASS / FAIL / NOT RUN
- Visual QA: PASS / FAIL / PENDING
- Responsive QA: PASS / FAIL / PENDING
- Accessibility QA: PASS / FAIL / PENDING

Issues:

- [none / issue]

Out-of-Scope Findings:

- [none / issue]

Next Approved Batch:

- [next batch]

24. Standard Development Loop

READ
↓
AUDIT
↓
DEFINE SCOPE
↓
VERIFY DATA / SPEC / ASSET
↓
IMPLEMENT SMALL CHANGE
↓
CHECK DIFF
↓
LINT
↓
BUILD IF REQUIRED
↓
VISUAL / RESPONSIVE / ACCESSIBILITY QA
↓
REPORT EVIDENCE
↓
MARK STATUS
↓
NEXT APPROVED BATCH

25. Anti-Drift Rule

Jangan mengubah scope atau roadmap hanya karena:

ada ide visual baru;

solusi lain terlihat lebih modern;

implementasi lain terasa lebih mudah;

ingin merapikan file yang tidak terkait;

ingin mengganti library;

menemukan improvement di luar batch.

Perubahan harus memiliki dasar dari:

PROJECT_CONTEXT.md
PROJECT_PLAN.md
specs/
data/
atau kebutuhan teknis yang terverifikasi

Jika tidak, jangan lakukan tanpa persetujuan.

26. Final Governance

Jika ragu antara:

TEBAK DAN LANJUT

dan:

VERIFIKASI DAHULU

pilih VERIFIKASI DAHULU.

Namun, verifikasi bukan alasan untuk membuat fase baru yang tidak
diperlukan. Tetap gunakan roadmap PROJECT_PLAN.md dan selesaikan
pekerjaan berdasarkan dependency serta checkpoint yang sudah disetujui.

DEVELOPMENT_WORKFLOW.md mengatur cara bekerja.
PROJECT_CONTEXT.md menentukan kondisi aktual.
PROJECT_PLAN.md menentukan apa yang dikerjakan dan urutannya.

Tidak ada implementasi source code dalam dokumen ini.
