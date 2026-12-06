XMS Bingo V6 FINAL 1-6 - BERSIH
Upload + timpa: index.html, landing.html, bingo75.html, multi.html, config.js
Isi: Host semua bisa + Idle 5 menit + Countdown + Suara satu + Musik + WakeLock satu + Firebase satu + Tema satu + Jam server satu + Cek Online satu

Panel Admin sekarang halaman sendiri: admin.html (dibuka dari tombol Buka Panel Admin).

=========================================================
COBA EMAIL AUTH (UNTUK PEMAIN) - BARU
=========================================================
Login lama (username + PIN) dan login Admin TIDAK berubah.
Email Auth adalah jalur tambahan buat pemain yang mau coba
verifikasi email.

LANGKAH WAJIB SEKALI (di HP / laptop kamu):
1. Buka https://console.firebase.google.com
   > pilih project gen-lang-client-0952182913
   > menu Authentication > Sign-in method
   > Email/Password > Enable > Save.
2. Di Firebase Console yang sama:
   Project Settings (ikon gir) > Your apps > Web app
   > salin "apiKey" (kalau belum ada Web app, klik tombol
   </> Add app > Web, lalu salin apiKey-nya).
3. API Key SUDAH ditanam di landing.html (XMS_API_KEY) - semua HP
   langsung jalan, tidak perlu tempel manual lagi. Kotak kuning
   tidak akan muncul kecuali API Key dihapus dari kode.

CARA COBA (PEMAIN):
- Daftar: isi Email + Password (min 6 karakter) + Username game
  > klik DAFTAR PAKAI EMAIL.
- Buka inbox email (cek juga folder SPAM) > klik link verifikasi.
- Masuk: isi Email + Password > klik MASUK PAKAI EMAIL.
- Belum verifikasi = ditolak masuk, link baru otomatis dikirim.
- Lupa password: isi Email > klik Lupa Password > cek email.

CATATAN:
- Admin tetap login pakai username admin + PIN seperti biasa.
- Akun lama (username + PIN, tanpa email) tetap bisa login
  lewat jalur lama. Kalau akun lama daftar ulang pakai Email
  dengan username yang sama, profil lamanya ditempel email-nya.
- Kalau muncul "Email/Password belum diaktifkan", berarti
  langkah 1 di atas belum dilakukan.
- Template email verifikasi bisa diubah tulisannya:
  Firebase Console > Authentication > Templates >
  Email address verification (ubah ke Bahasa Indonesia).


=========================================================
ADMIN PAKAI EMAIL AUTH - BARU
=========================================================
Login Admin lama (username admin + PIN) TETAP jalan sebagai
jalan darurat. Email Auth Admin adalah jalur tambahan.

MENJADIKAN EMAIL JADI ADMIN (sekali aja):
1. Daftar dulu pakai email Admin di kartu Email Auth
   (isi Email + Password + Username, klik DAFTAR PAKAI EMAIL).
2. Verifikasi email Admin (klik link di inbox).
3. Isi Email + Password Admin di kartu Email Auth, lalu klik
   "Jadikan Email Ini Admin (sekali aja)".
4. Masukkan PIN Admin lama saat diminta. Kalau benar, email
   itu tersimpan jadi email Admin.

MASUK ADMIN PAKAI EMAIL (setiap hari):
- Isi Email + Password Admin > klik MASUK ADMIN PAKAI EMAIL.
- Email harus sudah terverifikasi & sudah dijadikan Admin.

KALAU ADMIN LUPA PASSWORD:
- Isi email Admin di kolom Email > klik "Admin Lupa Password".
- Buka inbox email Admin (cek Spam) > klik link reset >
  bikin password baru > masuk lagi pakai MASUK ADMIN PAKAI EMAIL.
- TIDAK perlu minta tolong siapa-siapa, tidak perlu reset PIN.
- Kalau email Admin juga lupa / tidak bisa dibuka sama sekali,
  masih ada jalan darurat: login Admin lama pakai username
  "admin" + PIN lama.


=========================================================
LOGIN LAMA DIHAPUS - EMAIL SAJA (BARU)
=========================================================
- Login lama (username + PIN) DIHAPUS dari layar. Satu-satunya
  pintu masuk sekarang: Email + Password.
- Tombol dirapikan: DAFTAR / MASUK / MASUK ADMIN /
  Kirim Ulang Verifikasi / Lupa Password / Admin Lupa Password.
- Tombol "Jadikan Email Ini Admin" DISEMBUNYIKAN karena admin
  sudah ada. Fungsinya masih ada di kode. Kalau suatu hari
  perlu ganti email admin, buka landing.html, cari
  id="btnJadikanAdmin", hapus style="display:none"-nya,
  upload lagi, lalu pakai tombol itu sekali.
- Akun lama yg belum punya email TIDAK BISA masuk lagi.
  Mereka harus DAFTAR ulang pakai email (username boleh sama).
- Kode login lama dibiarkan di file tapi display:none.
  Jangan dihapus total - itu cadangan darurat.
