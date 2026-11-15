# Re:Task — Portfolio Site (Laravel Edition)

Branch ini (`lrv`) adalah versi migrasi portfolio ke ekosistem **PHP (Laravel 13)** yang dijalankan sepenuhnya via **Podman & Podman Compose** (tanpa perlu install PHP/Composer di host OS).

---

## 🚀 Cara Menjalankan (Podman Compose)

### 1. Jalankan Server
Gunakan `podman-compose` langsung:
```sh
podman-compose up -d
```
Atau gunakan script helper `./run.sh`:
```sh
./run.sh up
```

Akses web di browser: **`http://localhost:8000`**

### 2. Menghentikan Server
```sh
podman-compose down
# atau
./run.sh down
```

### 3. Perintah Artisan & Composer (via Container)
```sh
./run.sh artisan route:list
./run.sh artisan test
./run.sh composer install
```

---

## 📁 Struktur Laravel

```
app/
  └── Http/Controllers/
        └── PageController.php      ← Controller untuk data home & about
resources/
  └── views/
        ├── layouts/
        │     └── app.blade.php     ← Master layout (navbar, footer, lightbox)
        └── pages/
              ├── home.blade.php    ← Halaman utama
              └── about.blade.php   ← Halaman about
public/
  ├── css/style.css                 ← Styling portfolio
  ├── js/app.js                     ← Script interaksi (lightbox, observer, menu)
  ├── img/                          ← Aset gambar & animasi webp
  └── font/                         ← Font Montserrat
compose.yaml                        ← Konfigurasi Podman Compose
Containerfile                       ← Image PHP 8.4 CLI + Composer
```

---

## 🧪 Testing

Jalankan test suite:
```sh
./run.sh test
```
