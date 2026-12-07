import { createClient } from '@/lib/supabase/server';
import { buildTranscript } from '@/lib/certificate';
import { getDefaultTranscriptDesign } from '@/lib/certSettings';
import { isTranscriptDesign } from '@/lib/certStyles';
import { loadTranscript } from '@/lib/transcriptData';

export const dynamic = 'force-dynamic';

// The signed-in student's own academic transcript.
export async function GET(req: Request) {
  const {
    data: { user },
  } = await createClient().auth.getUser();
  if (!user) return Response.redirect(new URL('/login?next=/certificates', req.url), 302);
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? new URL(req.url).origin;
  const t = await loadTranscript(user.id, origin);
  if (!t) return new Response('Not found', { status: 404 });
  const asked = new URL(req.url).searchParams.get('design');
  const design = isTranscriptDesign(asked) ? asked : await getDefaultTranscriptDesign();
  const bytes = await buildTranscript(t, undefined, { design });
  return new Response(Buffer.from(bytes), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="transcript-' + t.number + '.pdf"', 'Cache-Control': 'private, max-age=0' } });
}
