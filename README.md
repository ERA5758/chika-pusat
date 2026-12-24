# Website Pusat Keluarga Chika

Live: https://chika.era5758.biz.id

Situs statis (HTML/CSS/JS murni, tanpa build) untuk 4 produk:

| Produk | Aplikasi |
|---|---|
| Chika POS Retail | https://retail.era5758.biz.id |
| Chika POS F&B | https://fnb.era5758.biz.id |
| Pujasera | https://pujasera.era5758.biz.id |
| Paguyuban | https://paguyuban.era5758.biz.id |

Tombol **Buka & Install di Android** membuka aplikasi di subdomain resminya
untuk di-install sebagai PWA dari Chrome. Tombol **Install di iPhone (PWA)**
membuka modal panduan Add to Home Screen + link membuka aplikasi masing-masing
di Safari. File APK tidak di-host di repo ini.

## Struktur

```
index.html    halaman utama (hero, 4 kartu produk, cara install, perbandingan, FAQ)
style.css     tema gelap elegan emas, aksen per produk, responsif HP
script.js     deteksi iOS/Android + modal panduan PWA
robots.txt    arahan crawler + sitemap
sitemap.xml   sitemap https://chika.era5758.biz.id/
README.md     dokumen ini
```

## Deploy ke Vercel

Repo ini terhubung ke project Vercel `chika-pusat` (domain
`chika.era5758.biz.id`). Push ke branch `main` men-deploy otomatis.
Framework preset **Other**, build command kosong, output root.

## Cek lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```
