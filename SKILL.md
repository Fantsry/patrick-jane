# Berkas Kasus: Mengenal Patrick Jane

## Referensi (buka semuanya sebelum membuat rencana)

| Situs | Yang diambil |
|---|---|
| https://threeui.com/exuvia | Objek 3D hidup yang merespons kursor |
| https://threeui.com/folvra | Ilustrasi berlapis yang mengungkap garis tinta |
| https://p3re.jp/en/ | Struktur situs promo: navigasi ke tiap bagian, hero bergerak dengan ajakan scroll, profil karakter dengan tombol ganti tampilan, tab, galeri, dan modal |

Tiru tingkat kehalusan dan polanya, bukan aset, teks, karakter, logo, atau tampilan khasnya. Warna dan suasana tetap mengikuti bagian Gaya. Halaman datar berisi teks dan kartu dianggap gagal.

## Foto (wajib)

- File: `public/foto/patrick-jane.png` atau `.jpg`, disediakan pengguna.
- Kalau file belum ada, minta pengguna menaruhnya. Jangan mengambil foto dari web dan jangan membuat wajahnya dengan generator gambar.
- Tampilkan utuh, tanpa mengubah wajah atau tubuh. Boleh penyesuaian hangat ringan.
- PNG transparan: jadikan lapisan depan dengan parallax. JPG: bingkai sebagai foto berkas berpenjepit.
- Foto tambahan (`patrick-jane-2`, `-3`, dst.) dipakai untuk galeri dan tombol "Ganti tampilan". Kalau hanya ada satu, sembunyikan keduanya.

## Skill pendamping (baca sebelum membuat efeknya)

project-scan-ui, reveal-ink-on-hover, rain-on-controls, neoclassical-ledger-ui. Kalau belum terpasang, download saja.

## Teknologi

Vite, Three.js (geometri lewat kode), GSAP ScrollTrigger, Lenis.

## Alur halaman

Navigasi atas tetap: Profil, Petunjuk, Galeri, Fakta. Hujan dan uap dibuat lewat kode, tanpa cuplikan serial.

1. **Hero.** Foto besar, nama "Patrick Jane", satu kalimat perkenalan. Di depannya cangkir teh 3D beruap, di belakang jendela hujan. Semua lapisan bergerak halus mengikuti kursor.
2. **Lensa jeli.** Kaca pembesar di atas foto dan cangkir memunculkan catatan pengamatan. Foto tidak digambar ulang.
3. **Siapa dia.** Sorotan membuka panel "berkas" bertab (Profil, Cara Kerja, Kebiasaan): konsultan CBI, dulu berpura-pura jadi cenayang.
4. **Scroll, "Petunjuk."** Halaman perkamen: cangkir teh, sofa kulit, kartu remi, buku catatan. Tiap benda punya versi warna dan tinta serta satu cerita tentang karakternya.
5. **Galeri.** Foto dari pengguna, dibuka dalam modal.
6. **Penutup.** Fakta serial dan ajakan menonton.

## Fakta yang boleh dipakai

- Diperankan Simon Baker, diciptakan Bruno Heller
- Tayang di CBS 2008 sampai 2015, tujuh musim
- Konsultan California Bureau of Investigation dengan kemampuan observasi tajam

Fakta lain harus dicek dulu. Jangan mengarang kutipan. Bocoran cerita (terutama Red John) disembunyikan di balik tombol "Tampilkan spoiler".

## Gaya

- Krem #F3EBDD, tinta #2B211C, biru rompi #3E4A5C, teh #96491A, kulit #6B4128
- Judul Fraunces, isi Source Serif 4, catatan Courier Prime
- Gerak tenang. Suara tulisan percaya diri dan sedikit jahil.

## Urutan kerja

1. Tulis rencana singkat, tunggu persetujuan.
2. Bangun hero, ambil screenshot, nilai 1 sampai 10, perbaiki sampai minimal 8.
3. Tambahkan lensa, panel, lalu scroll. Uji tiap tahap.

## Wajib

- Footer: "Halaman penggemar, tidak resmi."
- Lancar di ponsel: devicePixelRatio maksimal 2, render berhenti saat tab tersembunyi.
- Bisa dipakai lewat sentuh dan keyboard. Hormati prefers-reduced-motion. Sediakan pengganti bila WebGL gagal.
- Foto punya teks alternatif. Kontras teks minimal 4.5:1.