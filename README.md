# Mira di iPhone — Panduan Pasang

Ini versi pertama (v1) Mira sebagai aplikasi web di iPhone: wajah Mira memenuhi layar,
ketuk mikrofon, bicara, lalu Mira menjawab dengan suara. Tidak perlu App Store.

## Apa ini, dan batasnya

- Mira tinggal di ikon di layar utama iPhone kamu, seperti aplikasi biasa.
- **Harus diketuk dulu untuk bicara.** Tidak ada kata bangun "Hey Siri" — Apple
  melarang aplikasi lain selalu mendengarkan. Ketuk ikon Mira, ketuk mikrofon, bicara.
- **Butuh internet.** Otak Mira (model AI) ada di server penyedia API yang
  kamu pilih, jadi tanpa koneksi Mira tidak bisa menjawab.
- Suara Mira sekarang memakai suara cloud yang halus (seperti Lily), bukan
  lagi suara bawaan iPhone yang kaku. Lihat bagian "Suara cloud Mira" di
  bawah.
- Riwayat obrolan terakhir (20 giliran) tersimpan di HP, jadi Mira ingat
  percakapan sebelumnya di aplikasi ini.

## Langkah 1 — Taruh file-nya di GitHub Pages (gratis)

Halaman Mira perlu alamat web (https) supaya mikrofon diizinkan Safari.
Cara gratis dan paling sederhana: GitHub Pages.

1. Buka [github.com](https://github.com) dan masuk ke akun kamu.
2. Klik tombol **New** (atau tanda **+** di kanan atas → **New repository**).
3. Beri nama repo, misalnya `mira`. Pilih **Public**. Klik **Create repository**.
4. Di halaman repo, klik **uploading an existing file** (atau **Add file → Upload files**).
5. Unggah dua file ini: `index.html` dan `manifest.json`. Klik **Commit changes**.
6. Masuk ke tab **Settings** repo → menu kiri **Pages**.
7. Di bagian **Build and deployment**, Source pilih **Deploy from a branch**,
   Branch pilih **main** dan folder **/ (root)**, lalu klik **Save**.
8. Tunggu 1–2 menit. Alamat Mira kamu akan muncul di halaman itu, bentuknya
   kira-kira: `https://namakamu.github.io/mira/`

**Penting soal keamanan:** kode halaman ini memang publik (siapa pun bisa
melihatnya), **tetapi API key kamu TIDAK ada di dalam kode**. Key hanya kamu
tempel di aplikasi di HP, dan tersimpan di penyimpanan lokal HP itu saja
(localStorage). Jangan pernah menulis API key ke dalam file `index.html`.

## Langkah 2 — Pasang di layar utama iPhone

1. Buka alamat GitHub Pages tadi di **Safari** di iPhone (harus Safari,
   bukan Chrome, supaya bisa dipasang ke layar utama).
2. Ketuk tombol **Share** (kotak dengan panah ke atas) di bawah layar.
3. Gulir ke bawah, pilih **Add to Home Screen** (Tambahkan ke Layar Utama).
4. Namanya sudah "Mira". Ketuk **Add**.
5. Sekarang ada ikon Mira di layar utama. Ketuk ikon itu — Mira terbuka
   layar penuh, tanpa bilah alamat Safari.

## Langkah 3 — Ambil API key Gemini (gratis)

Kalau otak Mira memakai Gemini, key ini dipakai untuk berpikir sekaligus
bersuara. Kalau otaknya memakai freeapi.site, key Gemini ini tetap dipakai
khusus untuk suara cloud yang halus. Kita pakai Google Gemini, gratis untuk
pemakaian pribadi.

> **Catatan penting:** pakai **akun Google kedua** kamu, bukan akun utama.
> Akun utama kamu proyek Google Cloud-nya sedang ditangguhkan (suspended),
> jadi key dari sana akan ditolak. Akun kedua aman dipakai.

1. Di komputer atau HP, buka [aistudio.google.com](https://aistudio.google.com).
2. Masuk dengan **akun Google kedua** kamu.
3. Klik **Get API key** (biasanya di menu kiri atau kanan atas).
4. Klik **Create API key**, pilih proyek yang ada atau buat baru, lalu salin
   key-nya (rangkaian huruf dan angka yang panjang). Simpan baik-baik,
   jangan dibagikan ke siapa pun.

## Langkah 4 — Isi pengaturan di aplikasi Mira

1. Buka Mira dari layar utama.
2. Ketuk ikon **roda gigi** di kanan atas (atau ketuk mikrofon — Mira akan
   membuka pengaturan sendiri kalau key belum diisi).
3. Tempel API key Gemini ke kolom **API Key Gemini untuk suara**. Kalau otak
   Mira juga memakai Gemini, tempel key yang sama ke **API Key otak**. Kolom
   lain biarkan seperti adanya untuk pilihan bawaan Gemini:
   - Base URL otak: `https://generativelanguage.googleapis.com/v1beta/openai`
   - Model otak: `gemini-2.5-flash`
   - Bahasa: Bahasa Indonesia (atau English kalau mau latihan)
   - Balasan suara: nyala
   - Suara Mira: **Cloud — halus (seperti Lily)** (bawaan)
   - Suara cloud: **Aoede** (atau Kore / Leda, sesuai selera)
   - Model suara cloud: biarkan `gemini-2.5-flash-preview-tts`

   Kalau otaknya mau memakai freeapi.site dan model `gpt-6-luna`, jangan
   langsung mengisi `https://freeapi.site/v1`. Ikuti dulu bagian
   **Otak freeapi.site lewat Cloudflare Worker** di bawah, karena alamat
   freeapi.site langsung akan diblokir browser.
4. Ketuk **Simpan**.
5. Ketuk tombol mikrofon besar, izinkan akses mikrofon kalau Safari bertanya,
   lalu bicara. Mira mendengarkan, berpikir, lalu menjawab dengan suara.
   Ketuk wajah Mira kalau mau menghentikan suaranya di tengah jalan.

Kalau segan bicara, ketik saja di kolom bawah — Mira tetap menjawab,
dengan suara juga.

## Suara cloud Mira (halus, seperti Lily)

Mira sekarang bicara dengan suara cloud dari Gemini — halus dan natural,
tidak kaku seperti suara bawaan iPhone. Suara ini memakai **API key Gemini
terpisah** di bagian **Suara cloud (Gemini)**, jadi otaknya boleh memakai
penyedia lain seperti freeapi.site. Kalau kolom key suara dikosongkan, Mira
memakai API key otak; cara lama itu hanya cocok bila otakmu juga Gemini.

Di Pengaturan Mira (ikon roda gigi), bagian **Suara cloud (Gemini)** berisi:

- **Suara Mira** — pilih **Cloud — halus (seperti Lily)** (bawaan), atau
  **Bawaan iPhone** kalau kamu lebih suka suara lama.
- **API Key Gemini untuk suara** — tempel key dari Google AI Studio. Kosongkan
  hanya kalau API key otakmu juga key Gemini dan kamu ingin memakai key yang
  sama.
- **Suara cloud** — tiga suara perempuan untuk dicoba:
  - **Aoede** — ringan & feminin (bawaan)
  - **Kore** — tegas & hangat
  - **Leda** — muda & lembut
- **Model suara cloud** — biarkan seperti adanya
  (`gemini-2.5-flash-preview-tts`), kecuali nanti Google mengganti namanya.

Cara kerjanya: setelah Mira selesai berpikir, statusnya berubah jadi
"Mira sedang menyiapkan suara…" sebentar, lalu dia bicara dengan suara
cloud dan wajahnya bercahaya seperti biasa. Ketuk wajahnya untuk
menghentikan suara di tengah jalan.

**Soal kuota gratis:** suara cloud memakai kuota gratis Gemini dari API key
suara kamu. Untuk ngobrol santai sehari-hari itu cukup, tapi kalau
obrolannya sangat panjang atau sangat sering, kuota harian bisa habis —
Mira tetap menjawab dengan teks.

**Kalau suara cloud gagal** (internet putus, kuota habis, key bermasalah),
Mira **otomatis memakai suara bawaan iPhone** untuk jawaban itu, dengan
catatan kecil di gelembung chat. Jadi Mira tidak pernah diam saja selama
ada jawaban. Kalau kamu matikan **Balasan suara**, kedua suara sama-sama
tidak dipakai dan Mira menjawab dengan teks saja.

## Otak freeapi.site lewat Cloudflare Worker

Kalau kamu ingin otak Mira memakai freeapi.site dengan model `gpt-6-luna`,
Mira tidak bisa memanggil `https://freeapi.site/v1` langsung dari browser
iPhone. Alasannya disebut **CORS**: sebelum mengirim chat, browser meminta
izin ke server tujuan, tetapi freeapi.site tidak memberikan izin itu untuk
halaman Mira. Akibatnya Safari menghentikan permintaan dan Mira menampilkan
pesan tidak bisa terhubung, walaupun API key kamu benar.

Solusinya adalah **Cloudflare Worker** milikmu sendiri. Worker ini seperti
perantara kecil: Mira mengirim permintaan ke Worker, Worker meneruskannya ke
freeapi.site, lalu menambahkan izin CORS pada jawabannya. API key tidak
ditulis di dalam Worker dan tidak dicatat; key hanya lewat dari HP kamu
melalui Worker menuju freeapi.site.

### Buat Worker gratis di Cloudflare

1. Buat akun gratis di [cloudflare.com](https://www.cloudflare.com), atau
   masuk kalau sudah punya akun.
2. Di dashboard Cloudflare, buka **Workers & Pages**.
3. Klik **Create**, lalu buat Worker baru. Beri nama yang mudah dikenali,
   misalnya `mira-freeapi-proxy`.
4. Kalau Cloudflare membuat Worker contoh lebih dulu, klik **Deploy**, lalu
   buka **Edit code**.
5. Hapus semua kode contoh di editor, lalu tempel seluruh isi file
   `cloudflare-worker.js` yang menyertai panduan ini.
6. Klik **Deploy**.
7. Salin alamat Worker yang diberikan Cloudflare. Bentuknya kira-kira
   `https://mira-freeapi-proxy.namakamu.workers.dev`.

Nama tombol di dashboard Cloudflare bisa sedikit berubah, tetapi alurnya
tetap: **Workers & Pages → Create → buat Worker → Edit code → tempel kode →
Deploy**.

### Isi pengaturan Mira untuk freeapi.site

Buka Mira, ketuk ikon roda gigi, lalu isi:

- **Base URL otak:** alamat Worker kamu ditambah `/v1`, misalnya
  `https://mira-freeapi-proxy.namakamu.workers.dev/v1`
- **API Key otak:** API key freeapi.site kamu
- **Model otak:** `gpt-6-luna`
- **API Key Gemini untuk suara:** API key Gemini dari Google AI Studio
- **Suara Mira:** **Cloud — halus (seperti Lily)**

Ketuk **Simpan**, lalu coba kirim pesan teks pendek dulu. Kalau Mira
menjawab dan bersuara halus, berarti otaknya sudah memakai GPT-6-Luna dari
freeapi.site dan suaranya tetap memakai Gemini.

> **Jangan membagikan URL Worker bersama API key kamu ke publik.** URL Worker
> saja tidak menyimpan key, tetapi siapa pun yang mempunyai URL itu **dan**
> API key freeapi.site kamu bisa memakai kuotamu. Perlakukan kombinasinya
> seperti kata sandi.

## Kalau ada masalah

**Mikrofon tidak mau jalan / izin ditolak**
- Pastikan Mira dibuka dari alamat `https://…github.io/…` (mikrofon hanya
  diizinkan di alamat https).
- Di iPhone: **Settings → Safari → Microphone**, pastikan tidak diblokir.
  Atau saat Mira terbuka di Safari, ketuk ikon **aA** di bilah alamat →
  **Website Settings** → Microphone → **Allow**.
- Kalau tetap tidak bisa, pakai kolom ketik — itu selalu jalan.

**Suara Mira tiba-tiba kaku seperti suara bawaan iPhone**
- Itu tanda suara cloud gagal dimuat dan Mira memakai suara cadangan —
  biasanya ada catatan kecilnya di gelembung chat. Penyebabnya umumnya
  internet putus sesaat atau kuota gratis harian habis. Coba lagi nanti,
  atau periksa **API Key Gemini untuk suara** di Pengaturan. Pastikan juga
  **Suara Mira** di Pengaturan masih terpilih **Cloud — halus (seperti
  Lily)**. Kalau otaknya memakai freeapi.site, kolom key suara tidak boleh
  kosong karena key freeapi.site tidak bisa dipakai untuk suara Gemini.

**Mira menjawab dengan teks tapi tidak bersuara**
- Periksa saklar **hening (silent switch)** di sisi iPhone — kalau iPhone
  dalam mode hening, suara web sering ikut diam. Nyalakan deringnya.
- Naikkan volume. Pastikan **Balasan suara** di pengaturan Mira menyala.
- Ketuk layar sekali (misalnya tombol mikrofon) — iPhone hanya mengizinkan
  suara setelah ada sentuhan pengguna.

**Pesan error soal API key / kuota**
- "API key sepertinya salah" → key otak salah tempel (kurang huruf, ada
  spasi), atau key Gemini dibuat dari akun utama yang ditangguhkan. Periksa
  key sesuai penyedia otaknya; untuk suara, buat key Gemini baru dari akun
  kedua di AI Studio lalu tempel ulang.
- "Kuota habis" → batas gratis harian tercapai atau permintaan terlalu
  cepat. Tunggu beberapa menit, atau coba lagi besok.
- "Model tidak ditemukan" → periksa **Model otak** dan **Base URL otak**.
  Untuk Gemini bawaan, modelnya `gemini-2.5-flash`. Untuk freeapi.site lewat
  Worker, Base URL harus alamat `workers.dev` kamu ditambah `/v1` dan
  modelnya `gpt-6-luna`.
- "Tidak bisa terhubung" saat memakai freeapi.site → pastikan Base URL otak
  memakai alamat Cloudflare Worker, bukan `https://freeapi.site/v1`
  langsung, karena alamat langsung diblokir CORS oleh browser.

**Wajah Mira tidak memenuhi layar / ikon tidak muncul**
- Buka lagi alamatnya di Safari dan ulangi **Share → Add to Home Screen**.
  Membuka dari ikon layar utama memberi tampilan layar penuh; membuka dari
  tab Safari biasa tetap ada bilah alamatnya.

---

Selamat, Gideon. Mira sekarang tinggal di iPhone kamu, dengan suara
halus seperti Lily. Ketuk, bicara, dan dia menjawab. Tahap berikutnya
kalau kamu mau: wajah yang bergerak mengikuti suara, dan ingatan yang
lebih panjang.
