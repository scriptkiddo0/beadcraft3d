# BeadCraft 4.0

Aplikasi desain gelang manik-manik dengan pratinjau 3D WebGL.

## Fitur
- Gelang 3D yang bisa diputar 360° dan di-zoom dengan sentuhan.
- Pilihan bentuk manik: bulat, mutiara, kubus, hati, bintang, bunga, spacer, dan charm.
- Palet warna pastel + warna custom.
- Tambah, hapus, pilih, dan ubah manik.
- Impor gambar untuk mengubah warna/pola gambar menjadi susunan manik.
- Atur ukuran gelang dan jumlah manik otomatis.
- Undo/redo, simpan desain di perangkat, ekspor PNG.
- Estimasi harga berdasarkan jumlah manik dan harga per manik.

## Menjalankan di GitHub
1. Buat repository baru atau buka repository `beadcraft3d`.
2. Upload seluruh isi ZIP ini (folder `www`, `.github`, dan file konfigurasi) ke root repository.
3. Untuk APK: buka tab **Actions**, jalankan workflow **Build Android APK**.
4. Unduh artifact **BeadCraft4-APK** setelah proses selesai.

## Catatan
Three.js dimuat dari CDN, sehingga pratinjau 3D membutuhkan koneksi internet. Untuk APK, workflow membangun proyek Capacitor dan menghasilkan APK debug.
