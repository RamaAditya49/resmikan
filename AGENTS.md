# Aturan kerja di repo ini

- Baca `internal/docs/blueprint.md` dulu. Pakai skill `rama-aditya-workflows` untuk tiap perubahan.
- Jalankan `npm run build` dan `npm test` sebelum mengirim perubahan. Keduanya berat, jadi pakai mesin build kalau ada.
- Jangan simpan hasil riset di repo ini.
- Repo ini publik. Jangan tulis rahasia, data pribadi, nama mesin, atau urusan bisnis di berkas mana pun.
- Jangan hapus `LICENSE`, `NOTICE`, atau komentar sumber di `index.html`.
- Jangan tulis nama klien, pejabat asli, atau acara asli di kode, contoh, dan dokumen. Pakai nama contoh.
- Tulisan di layar memakai Bahasa Indonesia biasa. Jangan tampilkan istilah teknis ke operator atau tamu.
- Aplikasi harus tetap jalan dari `file://` tanpa internet. Jangan menambah aset dari CDN.
- Kalau mengubah pengaturan, huruf, gambar, atau tombol, perbarui `README.md` dan `docs/PANDUAN-UBAH.md`.
- Kalau mengubah tampilan tema, rekam ulang GIF-nya.
- Rilis: naikkan `version` di `package.json`. Jalankan `npm run build` dan `npm run paket`.
- Uji isi zip: ekstrak, lalu jalankan `npm test` dengan `RESMIKAN_FOLDER=<folder>/resmikan`.
- Terbitkan dengan `gh release create v<versi> rilis/resmikan.zip`. Jangan ganti nama aset `resmikan.zip`, karena tautan unduhan di README memakai nama itu.
