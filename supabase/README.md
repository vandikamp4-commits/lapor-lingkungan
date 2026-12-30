# Supabase setup

Dua table dibuat di satu proyek Supabase:

- `users` — informasi user (pelapor, petugas, admin).
- `reports` — data laporan warga.

Jalankan `setup.sql` di SQL Editor dashboard Supabase kamu.

Environment variable yang wajib diset:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (hanya di server / environment variable Vercel yang dilindungi, bukan di klien)

RLS sudah diset di `setup.sql`. Public reports bisa dibaca warga, data pribadi hanya bisa dibaca pemilik atau server yang pakai service role key.
