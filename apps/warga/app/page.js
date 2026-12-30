import Link from 'next/link';
import { headers } from 'next/headers';
import { Inbox, Clock, CheckCircle, MapPin, ArrowRight } from '../components/icons.jsx';

export const revalidate = 60;

async function getPublicReports() {
  const h = await headers();
  const host = h.get('host');
  const proto = h.get('x-forwarded-proto') || 'https';
  const base = host ? `${proto}://${host}` : (process.env.NEXT_PUBLIC_BASE_URL || '');
  const res = await fetch(`${base}/api/public/reports`, {
    cache: 'no-store',
  });
  if (!res.ok) return { reports: [], stats: { total: 0, proses: 0, selesai: 0 } };
  return res.json();
}

export default async function HomePage() {
  const data = await getPublicReports();
  const stats = data.stats || { total: 0, proses: 0, selesai: 0 };
  const recent = data.reports || [];

  return (
    <div style={{ padding: '40px 0 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <section style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1 1 60%' }}>
            <span style={{ fontSize: '12px', color: '#3c433c', fontWeight: '600' }}>Layanan Terpadu &amp; Terlindungi</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '500', margin: '12px 0 10px', letterSpacing: '-0.015em' }}>
              Jangan Takut Lapor, Semua Layanan Gratis!
            </h1>
            <p style={{ color: '#6b7168', fontSize: '15px', lineHeight: '1.7' }}>
              Suara Anda sangat berarti. Mari kita saling menjaga dan mendukung demi menciptakan lingkungan yang aman.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
              <Link href="/lapor" className="btn btn-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 18px', borderRadius: '8px', background: '#33684f', color: '#fff', fontWeight: '700', textDecoration: 'none' }}>
                <ArrowRight size={15} /> Buat Laporan
              </Link>
              <Link href="/lacak" className="btn btn-navy" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 18px', borderRadius: '8px', background: '#222720', color: '#fff', fontWeight: '700', textDecoration: 'none' }}>
                Lacak Tiket
              </Link>
            </div>
          </div>
          <div style={{ flex: '0 0 320px', background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '20px' }}>
            <div style={{ fontWeight: '700', fontSize: '16px' }}>Kirim laporan sekarang</div>
            <p style={{ fontSize: '13px', color: '#6b7168', marginTop: '6px' }}>Formulir cepat tersedia di halaman lapor.</p>
            <Link href="/lapor" style={{ display: 'inline-block', marginTop: '12px', fontSize: '13px', color: '#33684f', fontWeight: '700', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Buka formulir lapor <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '36px' }}>
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
            <Inbox size={18} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7168' }}>Total Laporan Masuk</span>
          </div>
          <strong style={{ fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>{stats.total}</strong>
          <small style={{ display: 'block', fontSize: '11px', color: '#6b7168', marginTop: '4px' }}>Seluruh laporan yang diterima</small>
        </div>
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
            <Clock size={18} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7168' }}>Sedang Ditindaklanjuti</span>
          </div>
          <strong style={{ fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>{stats.proses}</strong>
          <small style={{ display: 'block', fontSize: '11px', color: '#6b7168', marginTop: '4px' }}>Dalam verifikasi &amp; penanganan</small>
        </div>
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
            <CheckCircle size={18} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7168' }}>Laporan Tuntas</span>
          </div>
          <strong style={{ fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>{stats.selesai}</strong>
          <small style={{ display: 'block', fontSize: '11px', color: '#6b7168', marginTop: '4px' }}>Ditutup dengan bukti penanganan</small>
        </div>
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
            <MapPin size={18} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7168' }}>Warga Telah Melapor</span>
          </div>
          <strong style={{ fontSize: '26px', fontWeight: '600', letterSpacing: '-0.01em' }}>{stats.total > 0 ? 'Aktif' : '—'}</strong>
          <small style={{ display: 'block', fontSize: '11px', color: '#6b7168', marginTop: '4px' }}>Portal warga online</small>
        </div>
      </section>

      <section style={{ marginBottom: '36px' }}>
        <div style={{ fontWeight: '700', fontSize: '17px', marginBottom: '8px' }}>Laporan terbaru</div>
        <p style={{ color: '#6b7168', fontSize: '14px', marginBottom: '16px' }}>Tiga laporan terakhir yang masuk ke sistem.</p>
        {recent.length === 0 ? (
          <div style={{ padding: '30px', background: '#fffef9', border: '1px dashed #c8c7bd', borderRadius: '10px', color: '#6b7168' }}>Belum ada laporan publik yang ditampilkan.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {recent.slice(0, 6).map((r) => (
              <Link key={r.ticket_code} href={`/lacak?ticket=${encodeURIComponent(r.ticket_code)}`} style={{ textDecoration: 'none', background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '10px', padding: '14px', color: 'inherit', display: 'block' }}>
                <div style={{ fontSize: '11px', fontWeight: '600', color: '#6b7168' }}>{r.category}</div>
                <div style={{ fontWeight: '600', fontSize: '15px', margin: '6px 0 4px', lineHeight: '1.35' }}>{r.title}</div>
                <div style={{ fontSize: '12.5px', color: '#6b7168' }}>
                  <MapPin size={12} style={{ display: 'inline', marginRight: '4px' }} />{r.location_name}
                </div>
                <div style={{ marginTop: '10px', fontSize: '11px', color: '#3c433c', fontWeight: '600', fontFamily: 'ui-monospace, monospace', background: '#f8f6f0', border: '1px solid #dfddd4', padding: '2px 6px', borderRadius: '4px', display: 'inline-block' }}>
                  {r.ticket_code}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <footer style={{ marginTop: '40px', borderTop: '1px solid #dfddd4', padding: '20px 0 10px', font_size: '12.5px', color: '#6b7168' }}>
        &copy; {new Date().getFullYear()} LaporLingkungan. Dibuat untuk kota yang lebih responsif.
      </footer>
    </div>
  );
}
