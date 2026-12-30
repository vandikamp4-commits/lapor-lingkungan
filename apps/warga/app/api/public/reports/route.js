import { NextResponse } from 'next/server';
import { getServerSupabaseClient } from '@/lib/supabase-server';

function maskReporterName(name) {
  const clean = (name || '').trim();
  if (!clean || /^warga anonim$/i.test(clean)) return 'Warga Anonim';
  const parts = clean.split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[1].charAt(0)}.` : parts[0];
}

export async function GET(request) {
  const supabase = getServerSupabaseClient();

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const category = searchParams.get('category');
  const limit = Math.min(Number(searchParams.get('limit')) || 12, 50);

  let query = supabase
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
      assigned_to,
      is_private,
      anonymous,
      technician_name: users (name)
    `)
    .eq('is_private', false)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (status) query = query.eq('status', status);
  if (category) query = query.eq('category', category);

  const { data: reports, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const mapped = (reports || []).map((r) => ({
    ...r,
    reporter_name: r.anonymous ? 'Warga Anonim' : maskReporterName(r.reporter_name),
  }));

  const counts = (reports || []).reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});

  const stats = {
    total: mapped.length,
    menunggu: counts.menunggu || 0,
    diterima: counts.diterima || 0,
    dikerjakan: counts.dikerjakan || 0,
    selesai: counts.selesai || 0,
    ditolak: counts.ditolak || 0,
    proses: (counts.diterima || 0) + (counts.dikerjakan || 0),
  };

  return NextResponse.json({ reports: mapped, stats });
}
