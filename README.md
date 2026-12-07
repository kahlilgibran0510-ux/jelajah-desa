# Jelajah Desa Kobar — Website Profil & Wisata Desa

Website profil desa wisata yang modern, hangat, dan responsif untuk memperkenalkan potensi alam, pelestarian budaya, kuliner tradisional, produk UMKM lokal, serta agenda festival di **Desa Se - Kabupaten Kotawaringin Barat**.

Dibangun menggunakan **HTML5**, **Tailwind CSS**, **CSS3**, dan **JavaScript modular** tanpa perlu proses build yang rumit, sehingga siap langsung dijalankan secara lokal maupun di-deploy gratis ke **GitHub Pages** atau **Vercel**.

---

## Fitur Utama

- **Desain Alami & Responsif**: Palet warna hijau hutan, krem/tanah hangat, dan aksen emas/terakota yang nyaman dilihat di layar HP, tablet, maupun desktop.
- **Navigasi Interaktif**: Navbar transparan yang beradaptasi saat di-scroll serta menu drawer untuk perangkat mobile.
- **Pencarian & Filter Destinasi**: Pengunjung dapat mencari destinasi atau menyaring kategori (**Semua**, **Alam**, **Budaya**, **Edukasi**).
- **Etalase UMKM & Kuliner Lokal**: Dilengkapi tombol **Pesan via WhatsApp** yang otomatis mengisi nama produk dan harga.
- **Galeri Foto Lightbox & Agenda Acara**: Klik foto untuk melihat ukuran penuh beserta navigasi antar-foto, plus daftar jadwal festival desa.
- **Peta Lokasi, Form Pesan & Tombol WhatsApp Mengambang**: Memudahkan wisatawan menanyakan rute, homestay, dan paket kunjungan.
- **SEO Dasar**: Dilengkapi meta tag deskripsi, Open Graph, teks `alt` gambar, favicon SVG, dan JSON-LD `TouristDestination`.

---

## Struktur Proyek

```text
Jelajah Desa/
├── index.html               # Halaman utama website
├── css/
│   └── styles.css           # Gaya kustom, tema warna, animasi scroll reveal
├── js/
│   ├── data.js              # Data desa (nama desa, WhatsApp, destinasi, UMKM, acara, galeri, testimoni)
│   └── main.js              # Logika interaktif, filter, lightbox, form, dan tautan WhatsApp
├── assets/
│   └── images/              # Gambar lokal website dan favicon.svg
├── .gitignore
└── README.md
```

---

## Cara Kustomisasi Konten Desa

Untuk mengganti nama desa, nomor WhatsApp, alamat, daftar destinasi, atau produk UMKM, cukup buka dan edit file [`js/data.js`](./js/data.js):

1. Ubah bagian `village` (`villageName`, `locationShort`, `addressFull`, `whatsappNumber`, `email`, dan `mapsEmbedUrl`).
2. Tambahkan atau ubah item di array `destinations`, `umkmProducts`, `events`, `gallery`, dan `testimonials`.
3. Jika ingin mengganti foto, simpan file gambar di folder `assets/images/` lalu perbarui path-nya di `js/data.js`.

---

## Cara Menjalankan Secara Lokal

### Opsi 1: Buka Langsung di Browser
Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox).

### Opsi 2: Menggunakan VS Code Live Server (Disarankan)
1. Buka folder `Jelajah Desa` di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html` &rarr; **Open with Live Server**.

### Opsi 3: Menggunakan Server Lokal via Terminal
Jika Python atau Node.js sudah terpasang di komputer Anda:

```powershell
# Menggunakan Python
python -m http.server 8080

# Atau menggunakan Node.js
npx serve .
```

Lalu buka `http://localhost:8080` di browser.

---

## Cara Menghubungkan & Push ke GitHub

> Jika Git belum terpasang di Windows, Anda dapat memasangnya lewat PowerShell:
> `winget install --id Git.Git -e`

1. **Buat repository baru** di [github.com/new](https://github.com/new), misalnya bernama `jelajah-desa` (pilih **Public** jika ingin menggunakan GitHub Pages gratis).
2. Buka terminal/PowerShell di dalam folder proyek `Jelajah Desa`, lalu jalankan:

```powershell
git init
git add .
git commit -m "feat: initial Jelajah Desa website"
git branch -M main
git remote add origin https://github.com/<USERNAME-ANDA>/jelajah-desa.git
git push -u origin main
```

---

## Cara Deploy Gratis ke GitHub Pages

1. Buka repository `jelajah-desa` Anda di GitHub.
2. Masuk ke tab **Settings** &rarr; menu **Pages** di sebelah kiri.
3. Pada bagian **Build and deployment**:
   - **Source**: pilih **Deploy from a branch**
   - **Branch**: pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit, lalu refresh halaman **Pages**. Website Anda akan aktif di:
   ```text
   https://<USERNAME-ANDA>.github.io/jelajah-desa/
   ```

### Alternatif: Deploy ke Vercel
1. Login ke [vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
2. Klik **Add New Project** &rarr; pilih repository `jelajah-desa` &rarr; klik **Deploy** (tanpa perlu pengaturan build tambahan).
