# MakeKarsa · Landing Page TK2 B17

Landing page React untuk ruang kerja kreator mahasiswa. Versi ini memakai latar hijau gelap, tipografi Archivo, dan pratinjau ponsel sebagai fokus visual. Palet, wordmark, dan empat layar produk mengikuti [prototipe high-fidelity MakeKarsa di Figma](https://www.figma.com/proto/vmSR16ZVqvIfolXNp45ftL/MakeKarsa---Hi-Fi-Prototype?node-id=196-6160&page-id=138%3A3&starting-point-node-id=138%3A196). Foto kreator adalah ilustrasi dari aset visual MakeKarsa.

## Jalankan

- **Buka langsung** `dist/index.html` di browser setelah menjalankan build. Semua aset yang diperlukan akan disertakan.
- **Edit source** dari folder proyek dengan Node.js 18 atau lebih baru. Jalankan `npm ci --include=dev` dan `npm run dev`, lalu buka URL yang dicetak terminal.
- **Build ulang** dengan `npm run build`. Jalankan `npm run preview` untuk melayani hasil build melalui HTTP.

## Publikasi untuk TK2

Untuk deploy di Vercel, import repository GitHub ini dan gunakan root directory default. File `vercel.json` sudah mengatur instalasi dependensi, perintah build, dan output `dist`. Klik **Deploy** untuk menerbitkan situs. Folder `node_modules` dan `dist` tidak disimpan di Git; Vercel akan menginstal dan membangunnya kembali.

Publikasikan isi folder `dist` ke hosting statis. Buka URL di jendela privat, pilih **Coba demo interaktif**, dan jalankan alur ide → jadwal → checklist → catat terbit. Setelah akses publik terverifikasi, simpan URL tersebut di `B17_TK2_LANDINGPAGE.txt`.

Demo punya contoh ide, pilihan tanggal produksi dalam WIB, dan checklist yang bisa ditambah. Progres tersimpan jika penyimpanan browser tersedia. Gunakan **Hapus progres** atau **Ulangi demo** untuk memulai lagi. Animasi mengikuti pengaturan reduced motion perangkat.
