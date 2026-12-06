# Haylo BeadCraft 3D

Aplikasi desain gelang manik dengan tampilan atas yang tetap, mengikuti alur desain pada video referensi.

## Fitur saat ini
- 120 preset manik dalam 12 keluarga warna dan material.
- Katalog dapat dicari dan difilter.
- Menambahkan manik dari katalog dan bentuk dasar.
- Memindahkan manik mengikuti jalur lingkaran gelang.
- Senar nilon terlihat sebagai jalur gelang.
- Kontrol tampilan hanya zoom in, zoom out, dan reset.
- Ekspor PNG, simpan/muat desain lokal, undo/redo.
- Pengaturan ukuran dan jumlah manik serta impor gambar untuk mengambil palet warna.
- Three.js dibundel melalui Vite agar aplikasi tidak bergantung pada CDN saat dijalankan.

## Menyiapkan proyek Android
Jalankan dari root repository:

```bash
npm install
npm run build
npx cap sync android
```

Buka folder Android di Android Studio, lalu buat APK melalui menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

Folder web hasil build adalah `dist` dan sudah dipakai sebagai `webDir` Capacitor.
