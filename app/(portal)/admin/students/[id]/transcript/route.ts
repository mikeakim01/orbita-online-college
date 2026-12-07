import { createClient } from '@/lib/supabase/server';
import { buildTranscript } from '@/lib/certificate';
import { getDefaultTranscriptDesign } from '@/lib/certSettings';
import { isTranscriptDesign } from '@/lib/certStyles';
import { loadTranscript } from '@/lib/transcriptData';

export const dynamic = 'force-dynamic';

// Any student's transcript. Administrators only.
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Response('Sign in required', { status: 401 });
  const { data: prof } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!prof || prof.role !== 'admin') return new Response('Forbidden', { status: 403 });
  if (!/^[0-9a-f-]{36}$/i.test(params.id)) return new Response('Not found', { status: 404 });
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? new URL(req.url).origin;
  const t = await loadTranscript(params.id, origin);
  if (!t) return new Response('Not found', { status: 404 });
  const asked = new URL(req.url).searchParams.get('design');
  const design = isTranscriptDesign(asked) ? asked : await getDefaultTranscriptDesign();
  const bytes = await buildTranscript(t, undefined, { design });
  return new Response(Buffer.from(bytes), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="transcript-' + t.number + '.pdf"', 'Cache-Control': 'private, max-age=0' } });
}
