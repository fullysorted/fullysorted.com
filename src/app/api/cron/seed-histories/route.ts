import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminRequest } from '@/lib/session-token';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

// Same default-DENY posture as the other cron routes.
function authorized(req: NextRequest): boolean {
  const auth = req.headers.get('authorization') || '';
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && auth === `Bearer ${cronSecret}`) return true;
  if (isAdminRequest(req)) return true;
  return false;
}

// At most this many "seed new" batches per run (six histories each). The daily
// run adds two, so one batch is the normal case; the cap stops a runaway loop.
const MAX_BATCHES = 3;

// ─── GET /api/cron/seed-histories ───────────────────────
// Daily, after the morning histories run has pushed and Vercel has deployed:
//
//   1. Seed every history that is in the code but not in the database, by
//      calling the same route as the "Seed new histories" button (?new=1). It
//      never rewrites a page that already exists.
//   2. Publish the histories seeded in THIS run, and only those. A draft that
//      was already in the database (lancia/delta-integrale is draft on
//      purpose) is never touched. A history whose own confidence is "low"
//      stays a draft for a human read.
//
// Every history in the code has already passed the validator, the figure
// check and an independent checker before it was pushed (MODEL-HISTORY-DAILY.md).
export async function GET(req: NextRequest) {
  if (!authorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: 'No database' }, { status: 500 });
  const adminSecret = process.env.ADMIN_SECRET?.trim();
  if (!adminSecret) return NextResponse.json({ error: 'ADMIN_SECRET not set' }, { status: 500 });

  // ── 1. Seed what is new ──
  const seeded: string[] = [];
  for (let i = 0; i < MAX_BATCHES; i++) {
    const res = await fetch(new URL('/api/admin/seed-models?new=1', req.nextUrl.origin), {
      method: 'POST',
      headers: { 'x-admin-secret': adminSecret },
      cache: 'no-store',
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: `Seed route answered ${res.status}`, seeded, published: [] },
        { status: 502 },
      );
    }
    const data = (await res.json()) as { seeded?: { slug: string }[]; remainingNew?: number };
    const slugs = (data.seeded ?? []).map((r) => r.slug);
    seeded.push(...slugs);
    if (slugs.length === 0 || !data.remainingNew) break;
  }
  if (seeded.length === 0) {
    return NextResponse.json({ success: true, seeded: [], published: [], heldAsDraft: [] });
  }

  // ── 2. Publish only what this run seeded ──
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(process.env.DATABASE_URL);
  const rows = (await sql`
    UPDATE vehicle_models
    SET status = 'published',
        published_at = COALESCE(published_at, NOW()),
        reviewed_by = COALESCE(reviewed_by, 'auto (daily run, source-checked)'),
        reviewed_at = COALESCE(reviewed_at, NOW()),
        updated_at = NOW()
    WHERE slug = ANY(${seeded})
      AND status = 'draft'
      AND COALESCE(overall_confidence, 'medium') <> 'low'
    RETURNING slug
  `) as { slug: string }[];
  const published = rows.map((r) => r.slug);
  const heldAsDraft = seeded.filter((s) => !published.includes(s));

  revalidatePath('/research/models');
  revalidatePath('/research/models', 'layout');
  for (const slug of published) revalidatePath(`/research/models/${slug}`);
  revalidatePath('/');

  return NextResponse.json({ success: true, seeded, published, heldAsDraft });
}
