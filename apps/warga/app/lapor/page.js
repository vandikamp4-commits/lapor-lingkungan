'use client';

import { useState } from 'react';
import Link from 'next/link';

const CATEGORIES = ['Penerangan', 'Jalan & Trotoar', 'Drainase & Kebersihan', 'Gedung & Fasilitas Umum'];
const URGENCIES = ['Rendah', 'Sedang', 'Darurat'];

export default function LaporPage() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    locationName: '',
    locationDetail: '',
    urgency: 'Sedang',
    description: '',
    reporterName: '',
    reporterPhone: '',
    anonymous: true,
    isPrivate: false,
  });
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handlePhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          category: form.category,
          locationName: form.locationName,
          locationDetail: form.locationDetail,
          urgency: form.urgency,
          description: form.description,
          reporterName: form.anonymous ? '' : form.reporterName,
          reporterPhone: form.reporterPhone,
          anonymous: form.anonymous,
          is_private: form.isPrivate,
          photoBase64: photo,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Gagal mengirim laporan.');
        return;
      }
      setResult(data);
    } catch (err) {
      setError('Terjadi kesalahan jaringan.');
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div style={{ maxWidth: '640px', margin: '40px auto', padding: '0 20px' }}>
        <div style={{ background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>Laporan terkirim</h1>
          <p style={{ color: '#6b7168', fontSize: '14px', marginBottom: '16px' }}>
            Simpan kode tiket berikut untuk melacak status laporan Anda.
          </p>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: '20px', fontWeight: '700', background: '#f8f6f0', border: '1px solid #dfddd4', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px' }}>
            {result.ticketCode}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href={`/lacak?ticket=${encodeURIComponent(result.ticketCode)}`} style={{ padding: '10px 16px', borderRadius: '8px', background: '#33684f', color: '#fff', fontWeight: '700', textDecoration: 'none' }}>
              Lacak Tiket
            </Link>
            <button onClick={() => { setResult(null); setPhoto(null); }} style={{ padding: '10px 16px', borderRadius: '8px', background: '#fff', border: '1px solid #dfddd4', fontWeight: '700', cursor: 'pointer' }}>
              Buat Laporan Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '720px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: '700', marginBottom: '6px' }}>Buat Laporan</h1>
      <p style={{ color: '#6b7168', fontSize: '14px', marginBottom: '20px' }}>
        Laporkan kerusakan fasilitas publik di lingkungan Anda.
      </p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px', background: '#fffef9', border: '1px solid #dfddd4', borderRadius: '12px', padding: '22px' }}>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Judul laporan</span>
          <input value={form.title} onChange={(e) => update('title', e.target.value)} required minLength={5} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Kategori fasilitas</span>
          <select value={form.category} onChange={(e) => update('category', e.target.value)} required style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }}>
            <option value="">Pilih kategori</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Nama lokasi</span>
          <input value={form.locationName} onChange={(e) => update('locationName', e.target.value)} required minLength={4} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Detail lokasi (opsional)</span>
          <input value={form.locationDetail} onChange={(e) => update('locationDetail', e.target.value)} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Tingkat urgensi</span>
          <select value={form.urgency} onChange={(e) => update('urgency', e.target.value)} required style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }}>
            {URGENCIES.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Deskripsi (opsional)</span>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={4} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
        </label>
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Foto bukti</span>
          <input type="file" accept="image/*" onChange={handlePhoto} required style={{ fontSize: '14px' }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <input type="checkbox" checked={form.anonymous} onChange={(e) => update('anonymous', e.target.checked)} />
          Laporkan sebagai anonim
        </label>
        {!form.anonymous && (
          <label style={{ display: 'grid', gap: '6px' }}>
            <span style={{ fontSize: '13px', fontWeight: '600' }}>Nama pelapor</span>
            <input value={form.reporterName} onChange={(e) => update('reporterName', e.target.value)} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
          </label>
        )}
        <label style={{ display: 'grid', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>Nomor telepon (opsional)</span>
          <input value={form.reporterPhone} onChange={(e) => update('reporterPhone', e.target.value)} style={{ padding: '10px 12px', border: '1px solid #dfddd4', borderRadius: '8px', fontSize: '14px' }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <input type="checkbox" checked={form.isPrivate} onChange={(e) => update('isPrivate', e.target.checked)} />
          Laporan privat (tidak ditampilkan publik)
        </label>
        {error && <p style={{ color: '#b91c1c', fontSize: '14px' }}>{error}</p>}
        <button type="submit" disabled={submitting} style={{ padding: '12px 18px', borderRadius: '8px', background: '#33684f', color: '#fff', fontWeight: '700', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1 }}>
          {submitting ? 'Mengirim...' : 'Kirim Laporan'}
        </button>
      </form>
      <p style={{ marginTop: '12px', fontSize: '13px', color: '#6b7168' }}>
        Sudah punya tiket? <Link href="/lacak" style={{ color: '#33684f', fontWeight: '700' }}>Lacak di sini</Link>.
      </p>
    </div>
  );
}
