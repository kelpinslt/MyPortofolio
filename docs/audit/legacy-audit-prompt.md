Saya ingin melanjutkan project portfolio Next.js ini dari pekerjaan yang sebelumnya sudah dilakukan.

Untuk tahap ini, JANGAN melakukan perubahan apa pun terhadap project.

JANGAN:
- mengubah file
- membuat file baru
- menghapus file
- memindahkan file
- melakukan refactor
- melakukan formatting otomatis
- mengubah dependency
- memperbaiki error
- melakukan commit
- melakukan push ke repository

Tahap ini MURNI AUDIT, INVENTARISASI, dan PEMAHAMAN PROJECT secara READ-ONLY.

Tujuan utama:
Saya ingin mendapatkan gambaran lengkap mengenai kondisi project SAAT INI, termasuk struktur folder, source code, konfigurasi, dokumentasi, perencanaan yang pernah dibuat, Git history, serta fitur yang sudah dan belum dikembangkan.

JANGAN mengandalkan asumsi dari struktur project standar Next.js.
Periksa project yang benar-benar ada di filesystem.

==================================================
1. IDENTITAS PROJECT
==================================================

Periksa:

- nama project
- lokasi/root project
- framework
- versi Next.js
- versi React
- versi TypeScript
- Node.js requirement jika tersedia
- package manager
- dependency utama
- dev dependency
- scripts pada package.json

Periksa:
- package.json
- package-lock.json / yarn.lock / pnpm-lock.yaml jika ada
- tsconfig.json
- next.config.* 
- eslint configuration
- postcss/tailwind configuration jika ada
- konfigurasi lain yang relevan

Jangan mengubah file apa pun.

==================================================
2. STRUKTUR FOLDER PROJECT SECARA MENYELURUH
==================================================

Ini bagian yang SANGAT PENTING.

Saya ingin kamu memeriksa SELURUH struktur folder project.

Gunakan filesystem/project explorer dan perintah seperti:

tree /F /A

atau metode lain yang sesuai.

Tampilkan struktur folder project secara lengkap dan aktual.

Jangan hanya menampilkan:

app/
components/
data/

Tetapi telusuri seluruh subfolder dan file penting.

Kelompokkan hasil menjadi:

A. Root project
B. app/
C. components/
D. data/
E. public/
F. assets/
G. styles/
H. hooks/
I. lib/
J. utils/
K. types/
L. config/
M. dokumentasi
N. folder lainnya

Jika folder tersebut tidak ada, tuliskan:
"TIDAK DITEMUKAN".

Untuk setiap folder penting, jelaskan fungsi folder tersebut berdasarkan isi aktualnya.

==================================================
3. PEMETAAN SETIAP FILE
==================================================

Untuk setiap file penting, buat pemetaan:

PATH:
components/sections/hero/HeroSection.tsx

JENIS:
Component

FUNGSI:
...

DIGUNAKAN OLEH:
...

MENGGUNAKAN DATA:
...

STATUS:
Selesai / sedang dikembangkan / placeholder / tidak digunakan / tidak diketahui

Jangan hanya membaca nama file.
Baca isi file yang relevan untuk memahami fungsinya.

Prioritaskan file:

- *.tsx
- *.ts
- *.css
- *.json
- *.md
- konfigurasi
- file dokumentasi
- file data

==================================================
4. ANALISIS APP ROUTING
==================================================

Periksa seluruh:

app/

Identifikasi:

- page.tsx
- layout.tsx
- loading.tsx
- error.tsx
- not-found.tsx
- route.ts
- folder route lainnya

Jelaskan:

- halaman apa saja yang tersedia
- route apa saja
- hubungan antar halaman
- layout yang digunakan
- component yang digunakan setiap halaman

Jika hanya ada satu halaman, katakan secara eksplisit.

==================================================
5. ANALISIS COMPONENT
==================================================

Periksa seluruh folder:

components/

Petakan component berdasarkan kelompoknya.

Contoh:

components/
├── layout/
├── sections/
│   ├── hero/
│   ├── about/
│   ├── skills/
│   ├── projects/
│   └── certificates/
└── ui/

Tetapi JANGAN menganggap struktur tersebut benar.

Gunakan struktur AKTUAL project.

Untuk setiap component jelaskan:

- tujuan
- props
- state
- dependency
- data yang digunakan
- component lain yang dipanggil
- apakah sudah digunakan dalam halaman
- apakah masih placeholder
- apakah ada kemungkinan component tidak terpakai

==================================================
6. ANALISIS DATA ARCHITECTURE
==================================================

Periksa:

data/

dan seluruh file data yang ditemukan.

Cari:

- hero data
- navigation data
- about data
- skills data
- projects data
- certificates data
- contact data
- social links
- metadata
- configuration data

Untuk setiap data:

- jelaskan struktur
- jelaskan penggunaannya
- component mana yang membaca data tersebut
- apakah datanya sudah lengkap
- apakah masih hardcoded di component
- apakah ada data yang belum digunakan

==================================================
7. ANALISIS PUBLIC DAN ASSET
==================================================

Periksa seluruh:

public/

dan folder asset lainnya.

Identifikasi:

- logo
- profile image
- project image
- certificate image
- icon
- SVG
- favicon
- font
- background
- screenshot
- asset lainnya

Untuk setiap asset penting:

- path
- jenis file
- kemungkinan fungsi
- apakah sedang digunakan
- digunakan oleh component mana jika dapat diketahui

Cari juga asset yang ada tetapi tidak digunakan.

==================================================
8. CARI DOKUMENTASI DAN PERENCANAAN LAMA
==================================================

INI SANGAT PENTING.

Saya ingin kamu mencari seluruh file yang kemungkinan berisi PERENCANAAN, BRAINSTORMING, ROADMAP, TODO, CATATAN, atau KEPUTUSAN DESAIN project.

Cari file seperti:

- README.md
- *.md
- docs/
- documentation/
- notes/
- planning/
- roadmap/
- TODO
- CHANGELOG
- project-plan
- architecture
- design
- specification
- requirements
- brainstorming
- notes
- task
- progress

Selain nama file, cari juga kata-kata berikut di seluruh project:

- roadmap
- plan
- planning
- brainstorm
- brainstorming
- todo
- to-do
- task
- progress
- next step
- next task
- architecture
- design
- requirement
- feature
- feature list
- portfolio
- hero
- about
- skills
- projects
- certificates
- contact
- navigation

Jika ditemukan dokumen/catatan tersebut:

JANGAN mengubahnya.

Baca dan rangkum isinya.

Saya ingin tahu:

A. Apa visi project yang pernah direncanakan?
B. Apa struktur portfolio yang direncanakan?
C. Fitur apa yang direncanakan?
D. Design direction apa yang pernah ditentukan?
E. Teknologi apa yang dipilih?
F. Apa roadmap yang pernah dibuat?
G. Apa TODO yang masih tersisa?
H. Apa keputusan teknis yang pernah dibuat?
I. Apa bagian yang menurut dokumentasi sudah selesai?
J. Apa bagian yang menurut dokumentasi belum selesai?

PENTING:
Bedakan antara:
- RENCANA
- IMPLEMENTASI AKTUAL

Jangan menganggap sesuatu sudah dibuat hanya karena tertulis di roadmap.

==================================================
9. ANALISIS GIT
==================================================

Periksa:

git status

git branch --show-current

git branch -a

git log --oneline -20

git log --stat -10

git log --name-status -10

Jika memungkinkan, periksa juga:

git remote -v

Tujuan:

Saya ingin mengetahui sejarah perkembangan project.

Laporkan:

- branch aktif
- branch lainnya
- commit terbaru
- 10–20 commit terakhir
- tanggal commit
- file yang berubah
- file yang ditambahkan
- file yang dihapus
- file yang dimodifikasi

==================================================
10. LAST CHANGE ANALYSIS
==================================================

Cari tahu secara spesifik:

A. Apa perubahan TERAKHIR yang sudah di-commit?
B. File apa yang terakhir ditambahkan?
C. File apa yang terakhir dimodifikasi?
D. File apa yang terakhir dihapus?
E. Fitur apa yang terakhir dikembangkan?
F. Apa tujuan perubahan terakhir?
G. Apakah perubahan terakhir sudah selesai?
H. Apakah masih ada pekerjaan yang belum selesai dari perubahan tersebut?

Kemudian periksa:

git status

dan bedakan:

COMMITTED CHANGES

dengan

UNCOMMITTED CHANGES

Jika ada uncommitted changes:

- jangan ubah
- jangan restore
- jangan checkout
- jangan commit

Hanya laporkan.

==================================================
11. ANALISIS HUBUNGAN ANTAR FILE
==================================================

Buat gambaran dependency sederhana:

app/page.tsx
   ↓
Navbar
   ↓
HeroSection
   ↓
data/hero.ts

dan seterusnya berdasarkan hubungan AKTUAL project.

Saya ingin mengetahui:

- component mana memanggil component mana
- component mana menggunakan data mana
- data mana belum digunakan
- component mana belum dipanggil
- asset mana digunakan oleh component mana

Jangan membuat diagram berdasarkan asumsi.

==================================================
12. ANALISIS FITUR PORTFOLIO
==================================================

Periksa fitur portfolio yang benar-benar sudah tersedia.

Minimal periksa:

- Navbar
- Hero
- About
- Skills
- Projects
- Certificates
- Contact
- Footer
- responsive design
- mobile navigation
- animation
- theme/dark mode jika ada
- external links
- social media
- download CV jika ada

Untuk setiap fitur gunakan status:

✅ SELESAI
🟡 SEBAGIAN / DALAM PENGEMBANGAN
❌ BELUM ADA
⚠️ ADA MASALAH
❓ TIDAK DAPAT DITENTUKAN

Berikan bukti berupa file/component yang terkait.

==================================================
13. ANALISIS KUALITAS CODE
==================================================

Jangan memperbaiki apa pun.

Hanya analisis.

Cari:

- duplicate code
- hardcoded data
- unused imports
- unused components
- unused data
- broken imports
- kemungkinan TypeScript error
- naming inconsistency
- struktur folder yang tidak konsisten
- dependency yang tidak digunakan
- accessibility issue yang terlihat jelas
- responsive issue yang terlihat dari kode
- kemungkinan broken links

Jelaskan tingkat masalah:

LOW
MEDIUM
HIGH

==================================================
14. BUILD DAN RUNTIME
==================================================

Jika aman dilakukan secara READ-ONLY, periksa apakah project dapat:

- npm run build
- npm run lint

atau command yang sesuai dengan package manager.

JANGAN mengubah project.

Jika command menghasilkan error:

- jangan memperbaikinya
- catat error
- file terkait
- kemungkinan penyebab berdasarkan kode

==================================================
15. PERBANDINGAN RENCANA VS IMPLEMENTASI
==================================================

Buat tabel:

| Bagian | Direncanakan | Sudah Dibangun | Status |
|--------|--------------|----------------|--------|

Contoh:

Hero | Ya | Ya | ✅
About | Ya | Sebagian | 🟡
Projects | Ya | Tidak | ❌

Gunakan hanya informasi yang benar-benar ditemukan.

==================================================
16. PROJECT MATURITY MAP
==================================================

Buat ringkasan:

FOUNDATION
- project setup
- framework
- configuration

UI
- layout
- navigation
- sections

DATA
- data architecture

CONTENT
- portfolio content

INTERACTION
- animation
- navigation
- responsive

POLISH
- accessibility
- SEO
- performance

DEPLOYMENT
- build
- deployment

Berikan status setiap bagian.

==================================================
17. CURRENT PROJECT STATE
==================================================

Buat kesimpulan kondisi project SEKARANG.

Gunakan format:

PROJECT STATE

🟢 SUDAH SELESAI
- ...

🟡 SEDANG / SEBAGIAN
- ...

🔴 BELUM DIKERJAKAN
- ...

⚠️ PERLU PERHATIAN
- ...

==================================================
18. LAST KNOWN CHANGES
==================================================

Buat bagian khusus:

LAST KNOWN CHANGES

1. Last commit:
2. Last modified file:
3. Last added file:
4. Last deleted file:
5. Last implemented feature:
6. Last unfinished work:
7. Current uncommitted changes:
8. Current branch:

==================================================
19. NEXT WORK RECOMMENDATION
==================================================

Berdasarkan:

- source code aktual
- struktur folder
- dokumentasi
- planning
- Git history
- TODO
- fitur yang sudah ada

tentukan urutan pekerjaan berikutnya.

Format:

NEXT STEP 1:
...

Alasan:
...

NEXT STEP 2:
...

Alasan:
...

NEXT STEP 3:
...

Alasan:
...

Jangan melakukan pekerjaan tersebut.

Hanya rekomendasi.

==================================================
20. ATURAN PALING PENTING
==================================================

Selama audit:

❌ JANGAN mengubah file
❌ JANGAN membuat file
❌ JANGAN menghapus file
❌ JANGAN memindahkan file
❌ JANGAN melakukan refactor
❌ JANGAN menjalankan formatter yang mengubah file
❌ JANGAN melakukan git restore
❌ JANGAN melakukan git reset
❌ JANGAN melakukan git checkout
❌ JANGAN melakukan commit
❌ JANGAN melakukan push

✅ HANYA membaca
✅ HANYA menganalisis
✅ HANYA melaporkan

Jika ada informasi yang tidak ditemukan, tuliskan:

"TIDAK DITEMUKAN"

Jika terdapat konflik antara dokumentasi lama dan source code aktual:

JANGAN memilih salah satunya secara diam-diam.

Tulis:

"DOKUMENTASI MENYATAKAN: ..."
"IMPLEMENTASI AKTUAL: ..."

==================================================
FORMAT HASIL AKHIR
==================================================

Berikan laporan dengan urutan:

1. PROJECT OVERVIEW
2. COMPLETE FOLDER STRUCTURE
3. FILE INVENTORY
4. APP ROUTING
5. COMPONENT ARCHITECTURE
6. DATA ARCHITECTURE
7. ASSET INVENTORY
8. DOCUMENTATION & PLANNING FOUND
9. GIT HISTORY
10. LAST CHANGES
11. COMPONENT RELATIONSHIPS
12. FEATURE STATUS
13. CODE QUALITY FINDINGS
14. BUILD/RUNTIME STATUS
15. PLAN VS IMPLEMENTATION
16. PROJECT MATURITY MAP
17. CURRENT PROJECT STATE
18. NEXT WORK RECOMMENDATION

Jangan memberikan jawaban berdasarkan asumsi.

Saya ingin laporan yang bisa kita gunakan sebagai "PROJECT MASTER AUDIT" untuk melanjutkan pengembangan project ini dari titik terakhir yang sebenarnya.
