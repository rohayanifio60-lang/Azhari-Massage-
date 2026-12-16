# Azhari Home Service Massage

Website layanan pijat, refleksi, totok wajah, kerokan, dan bekam panggilan ke rumah, apartemen, maupun hotel dengan jam operasional **24 Jam / 7 Hari (24/7)** dan pemesanan terintegrasi langsung ke WhatsApp beserta tiket konfirmasi instan.

---

## Informasi Layanan

- **Nama Layanan:** Azhari Home Service Massage
- **Alamat Pusat:** Jl. Kebon Sirih Barat I No.115, RT.7/RW.2, Kb. Sirih, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10340
- **Jam Operasional:** Buka 24 Jam / 7 Hari (24/7)
- **WhatsApp Resmi:** `0888-9024-736` (`https://wa.me/628889024736`)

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
  - Menerbitkan **Tiket Konfirmasi Instan** dengan kode booking unik (`AZH-YYMMDD-XXXX`), tombol salin pesan, serta tautan langsung menuju WhatsApp `0888-9024-736`.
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
    │   ├── BrandLogo.tsx            # Logo & identitas Azhari Home Service Massage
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
   npm install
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

## Kustomisasi Data Layanan & Kontak

Seluruh data utama bisnis dapat diubah langsung melalui berkas `src/data/services.ts`:

- `BRAND_NAME`, `OFFICE_ADDRESS`, `OPERATING_HOURS`
- `WHATSAPP_DISPLAY` dan `WHATSAPP_RAW`
- `MASSAGE_SERVICES` (daftar paket dan tarif 90/120 menit)
- `COVERAGE_REGIONS`, `TESTIMONIALS`, dan `FAQ_ITEMS`

---

## Lisensi

Seluruh hak cipta kode sumber dan konten dikelola untuk operasional **Azhari Home Service Massage**.
