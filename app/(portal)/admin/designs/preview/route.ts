import { createClient } from '@/lib/supabase/server';
import { buildCertificate, buildTranscript, type TranscriptRecord } from '@/lib/certificate';
import { DEFAULT_DESIGN, DEFAULT_TRANSCRIPT_DESIGN, isDesign, isTranscriptDesign } from '@/lib/certStyles';

export const dynamic = 'force-dynamic';

// A sample certificate in the requested design. Administrators only.
export async function GET(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response('Sign in required', { status: 401 });
  const { data: prof } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (!prof || prof.role !== 'admin') return new Response('Forbidden', { status: 403 });
  const sp = new URL(req.url).searchParams;
  const q = sp.get('design');
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? new URL(req.url).origin;
  if (sp.get('kind') === 'transcript') {
    const design = isTranscriptDesign(q) ? q : DEFAULT_TRANSCRIPT_DESIGN;
    const names = ['Cyber Security Fundamentals', 'Network Security Essentials', 'Introduction to Cryptography', 'Satellite Systems Basics', 'Secure Software Development', 'Cloud Computing Essentials'];
    const stages = [{ label: 'Entry exam', score: 72 }, { label: 'Exam 1', score: 76 }, { label: 'Exam 2', score: 81 }, { label: 'Exam 3', score: 79 }, { label: 'Final exam', score: 85 }];
    const records: TranscriptRecord[] = names.map((title, i) => ({ code: 'EX-' + (101 + i), title, date: new Date(Date.UTC(2026, i + 1, 4 + i)), score: 64 + i * 4, passed: true, attempts: 1, serial: 'ICE-2026-00000' + (i + 1), stages: i % 2 ? stages : [] }));
    const bytes = await buildTranscript(
      { number: 'TR-2026-1A2B3C4D', name: 'Александр Иванов', email: '', program: 'Cyber Security', level: 'Bachelor', issued: new Date(), verifyBase: origin, records },
      undefined,
      { design, sample: true }
    );
    return new Response(Buffer.from(bytes), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="transcript-' + design + '.pdf"', 'Cache-Control': 'private, max-age=0' } });
  }
  const design = isDesign(q) ? q : DEFAULT_DESIGN;
  const bytes = await buildCertificate(
    { serial: 'ICE-2026-000001', name: 'Александр Иванов', exam: 'Bachelor of Science in Cyber Security', score: 88, issued: new Date(), verifyUrl: origin + '/certificates/ICE-2026-000001' },
    undefined,
    { design, sample: true }
  );
  return new Response(Buffer.from(bytes), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="design-' + design + '.pdf"', 'Cache-Control': 'private, max-age=0' } });
}
