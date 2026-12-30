'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

const STATUS_LABEL = {
  menunggu: 'Menunggu',
  diterima: 'Diterima',
  dikerjakan: 'Dikerjakan',
  selesai: 'Selesai',
  ditolak: 'Ditolak',
};

function LacakContent() {
  const searchParams = useSearchParams();
  const [ticket, setTicket] = useState(searchParams.get('ticket') || '');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchReport(code) {
    const c = (code || ticket).trim();
    if (!c) {
      setError('Masukkan kode tiket.');
      return;
    }
    setLoading(true);
    setError('');
    setReport(null);
    try {
      const res = await fetch(`/api/reports/${encodeURIComponent(c)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Laporan tidak ditemukan.');
        return;
      }
      setReport(data.report);
    } catch (e) {
      setError('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = searchParams.get('ticket');
    if (t) {
      setTicket(t);
      fetchReport(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ maxWidth: '760px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: '700', marginBottom: '6px' }}>Lacak Tiket</h1>
      <p style={{ color: '#6b7168', fontSize: '14px', marginBottom: '20px' }}>
        Masukkan kode tiket laporan untuk melihat status dan riwayat penanganan.
      </p>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          value={ticket}
          onChange={(e) => setTicket(e.target.value)}
          placeholder="#LPR-2026-123"
          style={{ flex: '1 1 240px', padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }}
        />
        <button
          onClick={() => fetchReport(ticket)}
          disabled={loading}
          style={{ padding: '10px 18px', borderRadius: '8px', background: '#222720', color: '#fff', fontWeight: '700', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'Mencari...' : 'Cari'}
        </button>
      </div>
      {error && <p style={{ color: '#b91c1c', fontSize: '14px', marginBottom: '16px' }}>{error}</p>}
      {report && (
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: '600', color: '#6b7168' }}>{report.category}</div>
              <div style={{ fontWeight: '700', fontSize: '18px', marginTop: '4px' }}>{report.title}</div>
            </div>
            <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: '13px', background: '#f8f6f0', border: '1px solid #dfddd4', padding: '4px 8px', borderRadius: '6px', alignSelf: 'flex-start' }}>
              {report.ticket_code}
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#6b7168', marginBottom: '12px' }}>
            Status: <strong style={{ color: '#222720' }}>{STATUS_LABEL[report.status] || report.status}</strong>
            {' · '}
            Urgensi: {report.urgency}
            {' · '}
            Lokasi: {report.location_name}
          </div>
          {report.description && (
            <p style={{ fontSize: '14px', marginBottom: '12px', lineHeight: '1.6' }}>{report.description}</p>
          )}
          {report.technician_note && (
            <div style={{ background: '#f0f7f3', border: '1px solid #cfe3d6', borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '12px' }}>
              <strong>Catatan petugas:</strong> {report.technician_note}
            </div>
          )}
          {report.rejection_reason && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px 12px', fontSize: '13px', marginBottom: '12px', color: '#b91c1c' }}>
              <strong>Alasan ditolak:</strong> {report.rejection_reason}
            </div>
          )}
          <h2 style={{ fontSize: '15px', fontWeight: '700', marginTop: '16px', marginBottom: '8px' }}>Riwayat</h2>
          {(!report.timeline || report.timeline.length === 0) ? (
            <p style={{ fontSize: '13px', color: '#6b7168' }}>Belum ada riwayat.</p>
          ) : (
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
              {report.timeline.map((t, i) => (
                <li key={i} style={{ borderLeft: '3px solid #33684f', paddingLeft: '12px' }}>
                  <div style={{ fontWeight: '600', fontSize: '13px' }}>{t.action}</div>
                  {t.note && <div style={{ fontSize: '12.5px', color: '#6b7168' }}>{t.note}</div>}
                  <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '2px' }}>
                    {t.created_at ? new Date(t.created_at).toLocaleString('id-ID') : ''}
                    {t.actor_name ? ` · ${t.actor_name}` : ''}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}

export default function LacakPage() {
  return (
    <Suspense fallback={<div style={{ maxWidth: '760px', margin: '40px auto', padding: '0 20px' }}>Memuat...</div>}>
      <LacakContent />
    </Suspense>
  );
}
