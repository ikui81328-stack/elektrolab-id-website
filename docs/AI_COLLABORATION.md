# Sistem Kolaborasi AI ELEKTROLAB ID

Versi: 1.0  
Status: Tahap 2 — alur kerja manual terstruktur

## Tujuan

Menggunakan beberapa asisten AI untuk menghasilkan materi dan perubahan website ELEKTROLAB ID dengan proses yang dapat ditinjau, tanpa mewajibkan API berbayar atau integrasi otomatis.

## Pembagian peran

| Peran | Asisten | Tanggung jawab | Hasil yang diserahkan |
|---|---|---|---|
| Koordinator dan integrator | ChatGPT | Menjaga spesifikasi, membagi tugas, menyatukan hasil, dan memutuskan perubahan akhir | Rencana kerja, instruksi, integrasi |
| Riset dan verifikasi | Gemini | Mencari sumber primer/tepercaya, memeriksa fakta teknis dan tanggal | Ringkasan riset beserta tautan sumber |
| Penulis teknis dan reviewer | Claude | Menyusun draf artikel/tutorial dan meninjau kode atau struktur konten | Draf dan catatan review |
| Bantuan coding di GitHub | GitHub Copilot (opsional) | Memberi saran kode saat tersedia di editor yang didukung | Saran kode, bukan persetujuan otomatis |

Ketersediaan fitur gratis tiap layanan dapat berubah. Gunakan akses yang tersedia; jangan menganggap semua fitur atau model selalu gratis.

## Alur kerja konten

1. Koordinator menetapkan topik, audiens, tujuan, dan ruang lingkup.
2. Gemini mengumpulkan fakta dan sumber. Klaim teknis harus memiliki sumber yang dapat diperiksa.
3. Claude menyusun draf berdasarkan brief dan hasil riset.
4. Koordinator memeriksa konsistensi, keselamatan, akurasi, bahasa, dan atribusi sumber.
5. Materi yang lolos review disimpan sebagai konten website.
6. Perubahan dipublikasikan setelah build dan pemeriksaan tampilan berhasil.

## Alur kerja perubahan kode

1. Tetapkan masalah dan kriteria selesai.
2. Minta analisis atau usulan perubahan; jangan langsung menimpa file produksi.
3. Tinjau perubahan dan pastikan hanya file yang relevan yang diubah.
4. Jalankan build melalui GitHub Actions.
5. Periksa website hasil deployment di ponsel.
6. Jika gagal, hentikan publikasi dan perbaiki berdasarkan log.

## Aturan mutu dan keselamatan

- Jangan membuat angka, standar, spesifikasi, atau kutipan sumber.
- Utamakan dokumentasi produsen, standar resmi yang dapat diakses, lembaga pendidikan, dan instansi pemerintah.
- Bedakan fakta, asumsi, dan rekomendasi.
- Materi kelistrikan harus memuat peringatan keselamatan yang sesuai; jangan mendorong pembaca melakukan pekerjaan bertegangan atau pekerjaan di luar kompetensinya.
- Jangan menaruh API key, kata sandi, token, atau data pribadi di repository atau halaman frontend.
- AI lain tidak diberi akses otomatis ke repository. Semua perubahan ditinjau sebelum diterapkan.
- Catat sumber dan tanggal akses untuk informasi yang dapat berubah.

## Template brief untuk AI riset

Topik: [isi topik]  
Audiens: siswa SMK TITL dan teknisi pemula  
Tujuan: [apa yang harus dipahami pembaca]  
Ruang lingkup: [batas pembahasan]  
Tugas: cari fakta teknis, penjelasan ringkas, potensi miskonsepsi, dan minimal 3 sumber tepercaya yang relevan. Jangan mengarang sumber. Tandai hal yang belum dapat diverifikasi.

## Template brief untuk AI penulis/reviewer

Gunakan hanya brief dan referensi yang diberikan. Buat draf Bahasa Indonesia yang runtut untuk siswa SMK TITL dan teknisi pemula. Sertakan judul, pengantar, subjudul, langkah/penjelasan, ringkasan, peringatan keselamatan bila relevan, serta daftar sumber. Tandai klaim yang belum didukung sumber; jangan menambah fakta teknis tanpa verifikasi.

## Tahapan implementasi

- Tahap 2A: tetapkan peran dan alur kerja manual. (Dokumen ini)
- Tahap 2B: uji alur pada satu artikel percontohan.
- Tahap 2C: evaluasi hasil dan revisi standar editorial.
- Tahap berikutnya: pertimbangkan otomasi/API hanya jika manfaatnya jelas dan biaya serta keamanan sudah dinilai.
