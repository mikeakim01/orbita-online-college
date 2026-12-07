import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import { readResults } from '@/lib/results';
import type { TranscriptData, TranscriptRecord } from '@/lib/certificate';

/** Builds a student's transcript from real records only: exam attempts and issued certificates. */
export async function loadTranscript(userId: string, origin: string): Promise<TranscriptData | null> {
  const admin = createAdminClient();
  const [{ data: prof }, { data: u }, { data: apps }, { data: attempts }, { data: exams }, { data: certs }] = await Promise.all([
    admin.from('profiles').select('full_name').eq('id', userId).maybeSingle(),
    admin.auth.admin.getUserById(userId),
    admin.from('applications').select('program, level, status, created_at').eq('user_id', userId).eq('status', 'approved').order('created_at', { ascending: false }).limit(1),
    admin.from('attempts').select('exam_id, score, passed, created_at').eq('user_id', userId).order('created_at'),
    admin.from('exams').select('id, code, title'),
    admin.from('certificates').select('exam_id, serial, student_name, results, revoked').eq('user_id', userId).eq('revoked', false),
  ]);
  if (!u?.user) return null;
  const title = new Map((exams ?? []).map((e) => [e.id as string, e as { code: string; title: string }]));
  const byExam = new Map<string, TranscriptRecord>();
  for (const a of attempts ?? []) {
    const e = title.get(a.exam_id as string);
    if (!e) continue;
    const prev = byExam.get(a.exam_id as string);
    const date = new Date(a.created_at as string);
    if (!prev) {
      byExam.set(a.exam_id as string, { code: e.code, title: e.title, date, score: a.score as number, passed: !!a.passed, attempts: 1, stages: [] });
    } else {
      prev.attempts += 1;
      if ((a.score as number) > prev.score) {
        prev.score = a.score as number;
        prev.date = date;
      }
      prev.passed = prev.passed || !!a.passed;
    }
  }
  for (const c of certs ?? []) {
    const r = byExam.get(c.exam_id as string);
    if (!r) continue;
    r.serial = c.serial as string;
    r.stages = readResults(c.results);
    r.passed = true;
  }
  const name = (certs?.[0]?.student_name as string | undefined) || (prof?.full_name as string | undefined) || (u.user.email ?? '');
  const app = apps?.[0];
  return {
    number: 'TR-' + new Date().getUTCFullYear() + '-' + userId.slice(0, 8).toUpperCase(),
    name,
    email: u.user.email ?? '',
    program: (app?.program as string) ?? '',
    level: (app?.level as string) ?? '',
    issued: new Date(),
    verifyBase: origin,
    records: [...byExam.values()].sort((a, b) => a.date.getTime() - b.date.getTime()),
  };
}
