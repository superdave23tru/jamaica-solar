// Client-side helper: save a row to the Supabase `feedback` table (insert-only for the public key).
export type FeedbackKind = 'question' | 'feedback' | 'problem' | 'installer' | 'listing' | 'sizer';
export type FeedbackRow = {
  kind: FeedbackKind;
  message?: string | null;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  parish?: string | null;
  rating?: 'up' | 'down' | null;
  context?: Record<string, unknown> | null;
};

const SUPA_URL = (import.meta.env.PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '');
const SUPA_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '';

/** Returns 'saved', 'preview' (Supabase not configured) or 'error'. */
export async function sendFeedback(row: FeedbackRow): Promise<'saved' | 'preview' | 'error'> {
  const body = { ...row, page: location.pathname.slice(0, 300) };
  if (!SUPA_URL || !SUPA_KEY) { console.info('[feedback] preview mode, not sent:', body); return 'preview'; }
  try {
    const res = await fetch(`${SUPA_URL}/rest/v1/feedback`, {
      method: 'POST',
      headers: { apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(body),
    });
    return res.ok ? 'saved' : 'error';
  } catch { return 'error'; }
}
