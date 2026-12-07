import Link from 'next/link';
import { CERT_DESIGNS, TRANSCRIPT_DESIGNS } from '@/lib/certStyles';
import { getDefaultDesign, getDefaultTranscriptDesign } from '@/lib/certSettings';
import { chooseDesign } from '@/app/admin-actions';

export const metadata = { title: 'Certificate and transcript designs (admin)' };
export const dynamic = 'force-dynamic';

type D = { id: string; name: string; orientation: string; note: string };

function Grid({ kind, list, current }: { kind: 'certificate' | 'transcript'; list: readonly D[]; current: string }) {
  return (
    <div className="designs">
      {list.map((d) => {
        const on = d.id === current;
        const land = d.orientation === 'Landscape';
        const src = '/admin/designs/preview?kind=' + kind + '&design=' + d.id;
        return (
          <article key={d.id} className={'card design' + (on ? ' on' : '')}>
            <div className={'design-frame ' + (land ? 'land' : 'port')}>
              <iframe title={d.name + ' preview'} src={src + '#toolbar=0&navpanes=0&scrollbar=0&view=Fit'} loading="lazy" />
            </div>
            <h3 className="sub1">{d.name} {on && <span className="inuse">In use</span>}</h3>
            <p className="muted">{d.orientation} · {d.note}</p>
            <div className="design-actions">
              <form action={chooseDesign}>
                <input type="hidden" name="design" value={d.id} />
                <input type="hidden" name="kind" value={kind} />
                <button className="btn" type="submit" disabled={on}>{on ? 'Selected' : 'Use this design'}</button>
              </form>
              <a className="btn ghost" href={src} target="_blank" rel="noreferrer">Open full size</a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default async function AdminDesigns({ searchParams }: { searchParams: { saved?: string; error?: string } }) {
  const [cert, tr] = await Promise.all([getDefaultDesign(), getDefaultTranscriptDesign()]);
  return (
    <>
      <div className="pagehead">
        <div>
          <p className="crumbs"><Link href="/admin">Admin</Link> / <span>Designs</span></p>
          <h1>Certificate and transcript designs</h1>
          <p className="muted" style={{ margin: 0 }}>The selected design is used for every PDF of that kind, including ones already issued. Previews use sample data.</p>
        </div>
      </div>
      {searchParams.saved && <p className="okmsg" role="status">Design saved. New downloads use it straight away.</p>}
      {searchParams.error && <p role="alert" className="alert">{searchParams.error}</p>}
      <h2 className="sub1">Certificates</h2>
      <Grid kind="certificate" list={CERT_DESIGNS} current={cert} />
      <h2 className="sub1" style={{ marginTop: 32 }}>Academic transcripts</h2>
      <p className="muted" style={{ margin: 0 }}>Students download their own transcript from the Certificates page. Admins download any student&apos;s from the Students page.</p>
      <Grid kind="transcript" list={TRANSCRIPT_DESIGNS} current={tr} />
    </>
  );
}
