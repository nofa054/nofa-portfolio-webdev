# Portofolio Lulusan S1 Teknik Informatika (Next.js + Tailwind CSS)

Website portofolio modern bertema **Dark Tech Elegan** untuk lulusan S1 Teknik Informatika (**Frontend & Fullstack Web Developer**).

## ✨ Fitur Utama
- **Hero Section Profesional**: Menampilkan foto wisuda (`public/profile.jpg`), badge status *Open to Work*, ringkasan keahlian, dan tombol aksi cepat.
- **Tentang & Akademik**: Sorotan pendidikan S1 Teknik Informatika, IPK, topik skripsi/tugas akhir, serta kartu kode interaktif (`developer-profile.ts`).
- **Keahlian & Tech Stack**: Progress bar keahlian terstruktur untuk *Frontend Development*, *Backend & Database*, serta *Tools & DevOps*.
- **Filter Proyek Interaktif**: Filter proyek berdasarkan kategori (*Semua*, *Fullstack*, *Frontend*, *System & AI*).
- **Timeline Pengalaman & Sertifikasi**: Menampilkan pengalaman Tugas Akhir, Magang/MSIB, Organisasi, dan Sertifikasi Kompetensi.
- **Mudah Dikustomisasi**: Seluruh data biodata, proyek, pengalaman, dan kontak tersimpan rapi di satu file: `src/data/portfolio.ts`.

## 🚀 Cara Menjalankan di Lokal

1. Pastikan dependensi sudah terinstal:
   ```bash
   npm install
   ```
2. Jalankan server development:
   ```bash
   npm run dev
   ```
3. Buka `http://localhost:3000` di browser.

## ✏️ Cara Mengubah Data Biodata & Proyek

Buka file [`src/data/portfolio.ts`](./src/data/portfolio.ts) untuk mengubah:
- Nama lengkap, gelar, kampus, IPK, judul skripsi
- Link GitHub, LinkedIn, Email, dan nomor WhatsApp
- Daftar proyek, pengalaman magang/organisasi, dan sertifikasi

