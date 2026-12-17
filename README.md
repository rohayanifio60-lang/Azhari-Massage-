# Azhari Home Service Massage

Website layanan pijat, refleksi, totok wajah, kerokan, dan bekam panggilan ke rumah, apartemen, maupun hotel dengan jam operasional **24 Jam / 7 Hari (24/7)** dan pemesanan terintegrasi langsung ke WhatsApp beserta tiket konfirmasi instan.

---
# King Massage Home Service

Website layanan pijat, refleksi, totok wajah, kerokan, dan bekam panggilan ke rumah, apartemen, maupun hotel dengan jam operasional **24 Jam / 7 Hari (24/7)** dan pemesanan terintegrasi langsung ke WhatsApp beserta tiket konfirmasi instan.

---

## Informasi Layanan

- **Nama Layanan:** King Massage Home Service
- **Alamat Pusat:** Jl. K.H. Wahid Hasyim No.75-76, RT.1/RW.4, Gondangdia, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10350
- **Jam Operasional:** Buka 24 Jam / 7 Hari (24/7)
- **WhatsApp Resmi:** `088297799597` (`https://wa.me/6288297799597`)

---

## Fitur Utama

- **Desain Modern & Responsif:** Tampilan editorial yang rapi dan optimal di desktop maupun perangkat mobile.
- **Katalog Layanan & Tarif Transparan:**
  - Toggle durasi **90 Menit** dan **120 Menit** untuk 6 paket terapi (*Full Body Massage*, *Refleksi Kaki & Tangan*, *Full Body + Totok Wajah*, *Full Body + Refleksi*, *Full Body + Kerokan*, dan *Full Body + Bekam*).
  - Tabel perbandingan tarif lengkap *all-in* (bebas biaya transport terapis).
- **Area Jangkauan Interaktif:** Pilihan cepat kota layanan di Jabodetabek, Jawa Barat & Jawa Tengah, hingga Jawa Timur, Sumatra & Bali beserta estimasi waktu tiba.
- **Form Pemesanan Terintegrasi WhatsApp + Konfirmasi Instan:**
  - Pilihan jadwal lengkap **24 jam** (`00:00` – `23:00`).
  - Validasi nomor telepon Indonesia dan ringkasan tarif otomatis.
  - Menerbitkan **Tiket Konfirmasi Instan** dengan kode booking unik (`KMS-YYMMDD-XXXX`), tombol salin pesan, serta tautan langsung menuju WhatsApp `088297799597`.
- **Tombol WhatsApp Mengambang:** Akses cepat konsultasi dan pemesanan di pojok kanan bawah layar.
- **Testimoni, FAQ Interaktif & Tautan Partner:** Bagian testimoni pelanggan, akordeon FAQ, dan tautan aplikasi **GettLife App** di footer.

---

## Teknologi yang Digunakan

- **Frontend:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ikon:** [Lucide React](https://lucide.dev/)

---

## Struktur Direktori

```text
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── assets/
    │   └── images/                  # Aset foto layanan & hero
    ├── components/
    │   ├── BookingSection.tsx       # Form booking & tiket konfirmasi instan
    │   ├── BrandLogo.tsx            # Logo & identitas King Massage Home Service
    │   ├── CoverageSection.tsx      # Area jangkauan kota & alamat pusat
    │   ├── FloatingWhatsappButton.tsx # Tombol WhatsApp melayang kanan bawah
    │   ├── Footer.tsx               # Footer alamat, jam 24/7, kontak & backlink
    │   ├── HeroSection.tsx          # Bagian hero utama
    │   ├── Navbar.tsx               # Navigasi desktop & drawer mobile
    │   ├── ServicesSection.tsx      # Katalog layanan & tabel tarif 90/120 menit
    │   └── TestimonialsAndFaq.tsx   # Testimoni & FAQ akordeon
    ├── data/
    │   └── services.ts              # Data layanan, harga, kota, testimoni & FAQ
    └── utils/
        ├── booking.ts               # Kalkulasi harga, format WhatsApp & validasi
        └── booking.test.ts          # Unit test logika pemesanan
```

---

## Cara Menjalankan di Komputer Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- `npm` (terpasang otomatis bersama Node.js)

### Langkah Instalasi

1. **Clone repositori ini:**
   ```bash
   git clone <url-repositori-github-anda>
   cd <nama-folder-project>
   ```

2. **Install dependensi:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka browser dan kunjungi `http://localhost:3000`.

---

## Skrip Tersedia

| Perintah | Deskripsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Vite pada port `3000` |
| `npm run build` | Membuild aplikasi untuk produksi ke folder `dist/` |
| `npm run preview` | Menjalankan pratinjau hasil build produksi |
| `npm run lint` | Memeriksa tipe TypeScript menggunakan `tsc --noEmit` |
| `npx tsx --test src/utils/booking.test.ts` | Menjalankan unit test logika pemesanan & format WhatsApp |

---

## Cara Deploy ke GitHub Pages

Proyek ini menggunakan React + Vite sehingga **harus melalui proses build (`npm run build`)** terlebih dahulu sebelum dapat tampil di GitHub Pages (jika hanya mengaktifkan Pages dari branch `main` tanpa build, browser akan menampilkan halaman kosong karena tidak bisa menjalankan `.tsx` secara langsung).

Repositori ini sudah dilengkapi workflow otomatis `.github/workflows/deploy.yml`:

1. Upload seluruh proyek (termasuk folder `.github/workflows/deploy.yml`) ke branch `main` di GitHub.
2. Buka tab **Settings → Pages** di repositori GitHub Anda.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Setiap push ke branch `main`, GitHub akan otomatis menjalankan `npm run build` dan memublikasikan folder `dist/` ke URL GitHub Pages Anda.

> **Catatan:** Anda juga bisa men-deploy langsung ke **Vercel**, **Netlify**, atau **Cloudflare Pages** dengan Build Command `npm run build` dan Output Directory `dist`.

---

## Kustomisasi Data Layanan & Kontak

Seluruh data utama bisnis dapat diubah langsung melalui berkas `src/data/services.ts`:

- `BRAND_NAME`, `OFFICE_ADDRESS`, `OPERATING_HOURS`
- `WHATSAPP_DISPLAY` dan `WHATSAPP_RAW`
- `MASSAGE_SERVICES` (daftar paket dan tarif 90/120 menit)
- `COVERAGE_REGIONS`, `TESTIMONIALS`, dan `FAQ_ITEMS`

---

## Lisensi

Seluruh hak cipta kode sumber dan konten dikelola untuk operasional **King Massage Home Service**.
