import { NextResponse } from 'next/server';
import { getServerSupabaseClient } from '@/lib/supabase-server';

function maskReporterName(name) {
  const clean = (name || '').trim();
  if (!clean || /^warga anonim$/i.test(clean)) return 'Warga Anonim';
  const parts = clean.split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[1].charAt(0)}.` : parts[0];
}

function nextTicketCode() {
  const year = new Date().getFullYear();
  return `#LPR-${year}-${String(Math.floor(Math.random() * 900) + 100)}`;
}

export async function POST(request) {
  const supabase = getServerSupabaseClient();
  const body = await request.json();

  const title = (body.title || '').trim();
  const category = (body.category || '').trim();
  const locationName = (body.locationName || '').trim();
  const locationDetail = (body.locationDetail || '').trim();
  const urgency = (body.urgency || '').trim();
  const description = (body.description || '').trim();
  const reporterName = (body.reporterName || '').trim() || 'Warga Anonim';
  const reporterPhone = (body.reporterPhone || '').trim() || null;
  const anonymous = body.anonymous ? 1 : 0;
  const isPrivate = body.is_private ? 1 : 0;

  if (title.length < 5) return NextResponse.json({ error: 'Judul kerusakan minimal 5 karakter.' }, { status: 400 });
  if (!category) return NextResponse.json({ error: 'Kategori fasilitas wajib dipilih.' }, { status: 400 });
  if (!['Penerangan', 'Jalan & Trotoar', 'Drainase & Kebersihan', 'Gedung & Fasilitas Umum'].includes(category)) {
    return NextResponse.json({ error: 'Kategori fasilitas tidak valid.' }, { status: 400 });
  }
  if (!['Rendah', 'Sedang', 'Darurat'].includes(urgency)) {
    return NextResponse.json({ error: 'Tingkat urgensi tidak valid.' }, { status: 400 });
  }
  if (locationName.length < 4) return NextResponse.json({ error: 'Detail lokasi wajib diisi.' }, { status: 400 });
  if (!body.photoBase64 && !body.photo) return NextResponse.json({ error: 'Foto bukti kerusakan wajib diunggah.' }, { status: 400 });

  const ticketCode = nextTicketCode();
  const now = new Date().toISOString();
  const photoBefore = body.photoBase64 || body.photo;

  const { data: inserted, error } = await supabase
    .from('reports')
    .insert({
      ticket_code: ticketCode,
      reporter_name: reporterName,
      reporter_phone: reporterPhone,
      title,
      description: description || null,
      category,
      location_name: locationName,
      location_detail: locationDetail || null,
      urgency,
      status: 'menunggu',
      photo_before: photoBefore,
      anonymous,
      is_private: isPrivate ? true : false,
      created_at: now,
      updated_at: now,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const report = {
    ...inserted,
    reporter_name: inserted.anonymous ? 'Warga Anonim' : maskReporterName(inserted.reporter_name),
    technician_name: null,
  };

  const timeline = [
    {
      action: 'Laporan dibuat',
      note: `Laporan diterima sistem dengan kode tiket ${ticketCode}.`,
      actor_name: reporterName,
      status_to: 'menunggu',
      created_at: now,
    },
  ];

  await supabase
    .from('reports')
    .update({ timeline: JSON.stringify(timeline) })
    .eq('ticket_code', ticketCode);

  return NextResponse.json({ ticketCode, report }, { status: 201 });
}
