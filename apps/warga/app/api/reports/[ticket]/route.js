import { NextResponse } from 'next/server';
import { getServerSupabaseClient } from '@/lib/supabase-server';

function maskReporterName(name) {
  const clean = (name || '').trim();
  if (!clean || /^warga anonim$/i.test(clean)) return 'Warga Anonim';
  const parts = clean.split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[1].charAt(0)}.` : parts[0];
}

export async function GET(request, { params }) {
  const resolvedParams = await params;
  const ticket = decodeURIComponent(resolvedParams.ticket || '').trim();
  if (!ticket) {
    return NextResponse.json({ error: 'Kode tiket wajib diisi.' }, { status: 400 });
  }

  const supabase = getServerSupabaseClient();
  const { data: report, error } = await supabase
    .from('reports')
    .select(`
      id,
      ticket_code,
      reporter_name,
      title,
      description,
      category,
      location_name,
      location_detail,
      urgency,
      status,
      rejection_reason,
      photo_before,
      photo_after,
      technician_note,
      created_at,
      updated_at,
      completed_at,
      is_private,
      anonymous,
      timeline
    `)
    .eq('ticket_code', ticket)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!report) {
    return NextResponse.json({ error: 'Laporan tidak ditemukan.' }, { status: 404 });
  }

  const mapped = {
    ...report,
    reporter_name: report.anonymous ? 'Warga Anonim' : maskReporterName(report.reporter_name),
    timeline: Array.isArray(report.timeline) ? report.timeline : (typeof report.timeline === 'string' ? JSON.parse(report.timeline || '[]') : []),
  };

  return NextResponse.json({ report: mapped });
}
