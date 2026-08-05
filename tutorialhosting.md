# 📖 Panduan Deployment Hosting & Database Gratis Permanen 100% (MoneyManager PWA)

Dokumen ini berisi panduan langkah demi langkah mendeploy aplikasi **MoneyManager (Laravel 11 + React + MySQL)** ke penyedia hosting **InfinityFree** secara **100% GRATIS SELAMANYA PERMANEN** (Tanpa kartu kredit, tanpa batas 30 hari, tanpa biaya tersembunyi), lengkap dengan **Sertifikat HTTPS SSL** agar aplikasi dapat di-install langsung di HP Android & iPhone sebagai Progressive Web App (PWA).

---

## 🛡️ Mengapa InfinityFree?
1. **$0 Selamanya**: Tidak membutuhkan kartu kredit dan tidak ada masa kadaluarsa.
2. **Database MySQL Gratis Permanen**: Database MySQL tidak akan dihapus setelah 30 hari.
3. **Free SSL Certificate (HTTPS)**: Wajib agar fitur **PWA (Install ke HP)** bekerja sempurna.
4. **Subdomain Gratis**: Menyediakan subdomain gratis seperti `moneymanager.infinityfreeapp.com` atau `moneymanager.rf.gd`.

---

## 🗺️ Langkah-Langkah Deployment

### 🟢 Langkah 1: Pendaftaran Akun InfinityFree
1. Buka website **[https://infinityfree.com](https://infinityfree.com)**.
2. Klik tombol **Register Now**. Masukkan alamat email dan password Anda.
3. Buka inbox email Anda dan klik tombol verifikasi email.

---

### 🔵 Langkah 2: Membuat Akun Hosting & Subdomain
1. Setelah login ke Dashboard InfinityFree, klik tombol **+ Create Account**.
2. Pada bagian domain type, pilih **Free Subdomain**.
3. Ketikkan nama subdomain pilihan Anda (contoh: `moneymanager`) dan pilih domain utama (misal: `infinityfreeapp.com` atau `rf.gd`).
4. Klik **Check Availability**.
5. Masukkan password akun cPanel Anda, lalu klik **Create Account**.
6. Klik tombol **Control Panel** (cPanel). Jika muncul halaman persetujuan *I Approve*, klik **I Approve**.

---

### 🟡 Langkah 3: Membuat Database MySQL Gratis Permanen
1. Di dalam **cPanel InfinityFree**, cari dan klik menu **MySQL Databases**.
2. Masukkan nama database baru pada kolom *New Database* (contoh: `manageuang`), lalu klik **Create Database**.
3. Anda akan mendapatkan detail koneksi database:
   - **MySQL Hostname**: `sqlxxx.infinityfree.com` *(misal sql302.infinityfree.com)*
   - **MySQL Username**: `epiz_xxxxxxx`
   - **MySQL Password**: *(Password cPanel InfinityFree Anda)*
   - **Database Name**: `epiz_xxxxxxx_manageuang`
4. Di samping nama database yang baru dibuat, klik tombol **phpMyAdmin**.
5. Di phpMyAdmin InfinityFree, klik tab **Import**.
6. Export database `aplikasi_manage_uang` dari phpMyAdmin Laragon komputer lokal Anda (pilih format `.sql`), lalu upload/import file `.sql` tersebut ke phpMyAdmin InfinityFree -> Klik **Go**.

---

### 🟠 Langkah 4: Upload File Proyek ke Hosting
1. Di cPanel InfinityFree, buka **File Manager** (atau hubungkan menggunakan aplikasi FTP seperti **FileZilla** dengan kredensial FTP cPanel Anda).
2. Masuk ke dalam folder **`htdocs`**.
3. Upload seluruh file dan folder proyek `aplikasi_manage_uang` Anda ke dalam folder `htdocs`.
4. Buka file **`.env`** di File Manager dan sesuaikan konfigurasi environment produksi & database MySQL InfinityFree Anda:

```env
APP_NAME=MoneyManager
APP_ENV=production
APP_KEY=base64:SalinAppKeyLokalAnda=
APP_DEBUG=false
APP_URL=https://moneymanager.infinityfreeapp.com

DB_CONNECTION=mysql
DB_HOST=sqlxxx.infinityfree.com
DB_PORT=3306
DB_DATABASE=epiz_xxxxxxx_manageuang
DB_USERNAME=epiz_xxxxxxx
DB_PASSWORD=password_cpanel_anda

MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=arsyattar93@gmail.com
MAIL_PASSWORD=yikyesvriubmmqsp
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="arsyattar93@gmail.com"
MAIL_FROM_NAME="MoneyManager"
```

5. Untuk mengarahkan akses web ke folder `public`:
   - Pindahkan file `.htaccess` dan `index.php` dari folder `public` ke root `htdocs`, lalu sesuaikan path autoloader:
     ```php
     require __DIR__.'/vendor/autoload.php';
     $app = require_once __DIR__.'/bootstrap/app.php';
     ```

---

### 🔒 Langkah 5: Mengaktifkan Sertifikat HTTPS (Free SSL)
1. Kembali ke Dashboard utama **InfinityFree**, buka tab **SSL Certificates**.
2. Klik **Add SSL Certificate** -> pilih nama domain Anda (`moneymanager.infinityfreeapp.com`).
3. Pilih provider **Let's Encrypt** atau **FreeSSL** -> Klik **Request Certificate**.
4. Ikuti petunjuk penambahan CNAME Record otomatis (cukup klik tombol *Setup CNAME Records Automatically*).
5. Setelah beberapa menit, sertifikat SSL akan aktif dan domain Anda memiliki alamat aman **`https://`**.

---

### 📲 Langkah 6: Install Aplikasi MoneyManager di HP (Android & iPhone)

Setelah domain HTTPS aktif (contoh: `https://moneymanager.infinityfreeapp.com`):

#### 🤖 Pada HP Android (Google Chrome):
1. Buka URL `https://moneymanager.infinityfreeapp.com` di Google Chrome HP Anda.
2. Tekan tombol **titik tiga (⋮)** di pojok kanan atas browser.
3. Pilih **"Install Application"** atau **"Tambahkan ke Layar Utama"**.
4. Aplikasi `MoneyManager` akan terpasang sebagai aplikasi mandiri di HP Anda dengan icon resmi!

#### 🍏 Pada iPhone / iPad (Safari):
1. Buka URL `https://moneymanager.infinityfreeapp.com` di browser Safari.
2. Tekan tombol **Share (⬆)** di bagian bawah layar.
3. Pilih **"Add to Home Screen"** (*Tambahkan ke Layar Utama*).
4. Aplikasi siap digunakan seperti aplikasi iOS dari App Store!

---

*Dokumen ini dibuat otomatis sebagai panduan resmi deployment permanen gratis untuk aplikasi MoneyManager Anda.*
