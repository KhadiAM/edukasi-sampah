# Pilah Sampah Yuk!

Game web untuk siswa SD belajar memilah sampah ke tong yang benar: organik,
anorganik, dan B3 (bahan berbahaya dan beracun). Sampah ditarik lalu dijatuhkan
ke tong yang sesuai.

**Mainkan:** https://khadiam.github.io/edukasi-sampah/

![Tampilan level 1](docs/screenshot.png)

## Cara main

- **Level 1**: 8 sampah acak, hanya organik dan anorganik.
- **Level 2**: 16 sampah, termasuk kategori B3.
- Jawaban benar menambah 10 poin dan menampilkan satu fakta singkat tentang sampah itu.
- Ada 3 nyawa. Salah tong mengurangi satu nyawa, dan nyawa habis berarti mulai lagi.
- Urutan sampah diacak setiap level dimulai.

Ada juga efek suara benar/salah dan mode gelap. Tombol "Main Lagi" mengulang
permainan tanpa memuat ulang halaman.

## Teknologi

React 19, Vite, Tailwind CSS, dan [dnd-kit](https://dndkit.com/) untuk drag-and-drop.

## Menjalankan

```bash
npm install
npm run dev
```

Lalu buka http://localhost:5173/edukasi-sampah/.

## Struktur

```
src/
  components/GameBoard.jsx     logika permainan: level, skor, nyawa
  components/DraggableItem.jsx kartu sampah yang bisa ditarik
  components/DroppableBin.jsx  tong sampah tujuan
  data/trashData.js            daftar sampah, kategori, dan faktanya
public/
  success.mp3, wrong.mp3       efek suara
```

Menambah jenis sampah cukup lewat `src/data/trashData.js`.
