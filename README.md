# ASC Astronomy Space Community

Website statis untuk komunitas ASC, siap di-deploy ke Vercel.

## Fitur
- Desain responsif dengan tema luar angkasa.
- Animasi bintang, tata surya/orbit, efek reveal saat scroll, dan animasi kartu.
- Tentang komunitas, materi pengenalan astronomi, dan FAQ.
- Formulir pendaftaran: nama, umur, kelas/pekerjaan, email, hobi, dan alasan bergabung.
- Kartu anggota digital yang dapat diunduh sebagai PNG.
- Tombol menuju grup komunitas setelah kartu diunduh.

## Penting: atur link grup
Buka `config.js`, lalu ganti nilai `groupLink` dengan link undangan grup WhatsApp/Telegram ASC:

```js
window.ASC_CONFIG = {
  groupLink: "https://chat.whatsapp.com/LINK_GRUP_KAMU"
};
```

Jika link belum diganti, tombol grup akan memberi peringatan dan tidak membuka tautan placeholder.

## Cara deploy ke Vercel
1. Ekstrak ZIP ini.
2. Upload seluruh isi folder ke repository GitHub.
3. Login ke https://vercel.com dan pilih **Add New → Project**.
4. Import repository GitHub tersebut.
5. Framework Preset pilih **Other**. Build Command dan Output Directory dapat dikosongkan.
6. Klik **Deploy**.

## Catatan
Versi ini tidak memakai NASA APOD, database, atau backend. Data formulir digunakan di browser untuk membuat kartu anggota dan tidak disimpan ke server. Jika halaman dimuat ulang, data formulir tidak tersimpan. Untuk pendataan anggota permanen diperlukan backend/database atau integrasi formulir eksternal.
