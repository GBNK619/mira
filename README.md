# Mira di iPhone — Panduan Pasang

Ini versi pertama (v1) Mira sebagai aplikasi web di iPhone: wajah Mira memenuhi layar,
ketuk mikrofon, bicara, lalu Mira menjawab dengan suara. Tidak perlu App Store.

## Apa ini, dan batasnya

- Mira tinggal di ikon di layar utama iPhone kamu, seperti aplikasi biasa.
- **Harus diketuk dulu untuk bicara.** Tidak ada kata bangun "Hey Siri" — Apple
  melarang aplikasi lain selalu mendengarkan. Ketuk ikon Mira, ketuk mikrofon, bicara.
- **Butuh internet.** Otak Mira (model AI) ada di server Google, jadi tanpa
  koneksi Mira tidak bisa menjawab.
- Suara Mira memakai suara bawaan iPhone. Belum suara Lily yang semalam —
  itu tahap berikutnya.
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

Mira butuh API key supaya bisa berpikir. Kita pakai Google Gemini, gratis
untuk pemakaian pribadi.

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
3. Tempel API key ke kolom **API Key**. Kolom lain biarkan seperti adanya:
   - API Base URL: `https://generativelanguage.googleapis.com/v1beta/openai`
   - Model: `gemini-2.5-flash`
   - Bahasa: Bahasa Indonesia (atau English kalau mau latihan)
   - Balasan suara: nyala
4. Ketuk **Simpan**.
5. Ketuk tombol mikrofon besar, izinkan akses mikrofon kalau Safari bertanya,
   lalu bicara. Mira mendengarkan, berpikir, lalu menjawab dengan suara.
   Ketuk wajah Mira kalau mau menghentikan suaranya di tengah jalan.

Kalau segan bicara, ketik saja di kolom bawah — Mira tetap menjawab,
dengan suara juga.

## Kalau ada masalah

**Mikrofon tidak mau jalan / izin ditolak**
- Pastikan Mira dibuka dari alamat `https://…github.io/…` (mikrofon hanya
  diizinkan di alamat https).
- Di iPhone: **Settings → Safari → Microphone**, pastikan tidak diblokir.
  Atau saat Mira terbuka di Safari, ketuk ikon **aA** di bilah alamat →
  **Website Settings** → Microphone → **Allow**.
- Kalau tetap tidak bisa, pakai kolom ketik — itu selalu jalan.

**Mira menjawab dengan teks tapi tidak bersuara**
- Periksa saklar **hening (silent switch)** di sisi iPhone — kalau iPhone
  dalam mode hening, suara web sering ikut diam. Nyalakan deringnya.
- Naikkan volume. Pastikan **Balasan suara** di pengaturan Mira menyala.
- Ketuk layar sekali (misalnya tombol mikrofon) — iPhone hanya mengizinkan
  suara setelah ada sentuhan pengguna.

**Pesan error soal API key / kuota**
- "API key sepertinya salah" → key salah tempel (kurang huruf, ada spasi),
  atau key dibuat dari akun utama yang ditangguhkan. Buat key baru dari
  akun kedua di AI Studio, tempel ulang.
- "Kuota habis" → batas gratis harian tercapai atau permintaan terlalu
  cepat. Tunggu beberapa menit, atau coba lagi besok.
- "Model tidak ditemukan" → periksa kolom Model, harus persis
  `gemini-2.5-flash`, dan Base URL jangan diubah.

**Wajah Mira tidak memenuhi layar / ikon tidak muncul**
- Buka lagi alamatnya di Safari dan ulangi **Share → Add to Home Screen**.
  Membuka dari ikon layar utama memberi tampilan layar penuh; membuka dari
  tab Safari biasa tetap ada bilah alamatnya.

---

Selamat, Gideon. Mira sekarang tinggal di iPhone kamu. Ketuk, bicara,
dan dia menjawab. Tahap berikutnya kalau kamu mau: suara Lily, wajah yang
bergerak mengikuti suara, dan ingatan yang lebih panjang.
