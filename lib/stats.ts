import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';

/** Real counts from the database. Shown on the public site only once they are large enough to be meaningful. */
export const MIN_PUBLIC_COUNT = 25;

export async function publicStats(): Promise<{ applications: number; certificates: number } | null> {
  try {
    const admin = createAdminClient();
    const [a, c] = await Promise.all([
      admin.from('applications').select('id', { count: 'exact', head: true }),
      admin.from('certificates').select('id', { count: 'exact', head: true }).eq('revoked', false),
    ]);
    const applications = a.count ?? 0;
    const certificates = c.count ?? 0;
    return applications >= MIN_PUBLIC_COUNT || certificates >= MIN_PUBLIC_COUNT ? { applications, certificates } : null;
  } catch {
    return null;
  }
}

/** Figure supplied by the institute's owner (not computed from the database). Update here if it changes. */
export const GRADUATES_FIGURE = '520+';
export const GRADUATES_SINCE = { en: 'October 2017', ru: 'октября 2017 года' };
