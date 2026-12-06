# BeadCraft 3D

Aplikasi Android pembuat desain gelang manik-manik. Dibuat dengan HTML/CSS/JavaScript dan Capacitor.

## Fitur MVP
- Kanvas gelang melingkar
- Tambah manik dan aksesori dari katalog
- Hapus manik dengan mengetuk posisi pada gelang
- Undo, zoom, pengaturan lingkar pergelangan
- Ekspor desain menjadi PNG

## Membuat APK lewat GitHub
1. Buat repository baru di GitHub, misalnya `BeadCraft3D`.
2. Upload seluruh isi folder proyek ini ke repository (pastikan folder `.github/workflows` ikut ter-upload).
3. Buka tab **Actions** dan jalankan workflow **Build Android APK** (atau tunggu build setelah push).
4. Setelah selesai, buka hasil run workflow dan unduh **BeadCraft3D-debug-apk** dari bagian Artifacts.
5. Ekstrak ZIP artifact, lalu instal `app-debug.apk` di Android. Jika diminta, izinkan instalasi dari sumber ini.

## Build lokal
Butuh Node.js 20+, Java 21, Android SDK. Jalankan:
```bash
npm install
npx cap add android
cd android
./gradlew assembleDebug
```

Ini adalah versi awal (MVP); belum ada akun pengguna, sinkronisasi cloud, atau katalog yang dapat dikelola dari server.
