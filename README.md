# LaporLingkungan — Portal Warga

Portal warga untuk melaporkan, melacak, dan menilai perbaikan fasilitas publik.
Hanya aplikasi **Portal Warga** yang sudah di-deploy; portal petugas tetap berjalan di lingkungan terpisah.

## Hidup di Vercel

| Lingkungan | URL |
| --- | --- |
| Production | `https://lapor-lingkungan.vercel.app/` |
| Preview | URL diterbitkan saat push ke branch non-main |

## Dua database Supabase

Portal warga menggunakan dua table di satu proyek Supabase:

1. **`users`** — informasi user (pelapor, petugas, admin).
2. **`reports`** — data laporan warga (tiket, lokasi, status, bukti, timeline singkat).

Konfigurasi klien Supabase ada di `apps/warga/src/lib/supabase.js`. Variable lingkungan wajib diset di proyek Vercel dan di `.env.local` untuk development:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

Untuk API routes server-side, beri juga:

```
SUPABASE_SERVICE_ROLE_KEY=<service role key>
```

Jangan simpan `service_role` key di kode klien. Key yang kamu berikan (`sb_publishable_d_...` dan `sbp_...`) adalah key publik/anonym; untuk operasi selamat-sistem, gunakan service role key dari dashboard Supabase.

## Struktur aplikasi

Hanya aplikasi warga yang di-deploy di sini:

```
apps/warga/                 aplikasi React pakai Vite
  src/
    components/             komponen halaman
    pages/                 halaman: beranda, laporan baru, lacak, bukti, transparansi
    lib/
      supabase.js          klien Supabase
      api.js               layer API pakai Supabase (pengganti Node.js server lama)
shared/                     standar desain, komponen kecil, format
  styles.css
vercel.json                 konfigurasi deploy Vercel
```

## Environment

| Variable | Tempat | Kegunaan |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Vercel + `.env.local` | Client Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Vercel + `.env.local` | Client Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel + `.env.local` (server only) | API routes server |

## Development

```bash
cd apps/warga
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`. API development memakai mock/mock server atau Supabase langsung bila `.env.local` sudah diset.

## Deploy

Push ke GitHub. Vercel otomatis deploy dari repo ini. Pastikan environment variable sudah diset di dashboard Vercel.

## Main features

- Beranda: ringkasan statistik, alur layanan, laporan terbaru, formulir singkat.
- Laporan baru: judul, kategori, lokasi, urgensi, foto bukti, data pelapor.
- Lacak tiket: masukkan kode tiket, lihat timeline, teknisi, dan bukti foto.
- Bukti laporan: detail laporan plus penilaian kepuasan.
- Transparansi publik: statistik dan tren.
- Panduan, privasi, FAQ, tentang.

## Catatan teknis

- Aplikasi menggunakan React 18 + React Router v6.
- API asli (`server/`) berjalan di Node.js + SQLite dan hanya dipakai untuk portal petugas. Portal warga sekarang pakai Supabase.
- Sinkronisasi antardatabase dan SSE realtime dari server lama tidak dipakai di deploy Vercel ini.

## Lisensi

Dipakai sesuai kondisi repositori asli.
