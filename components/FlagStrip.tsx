import { FLAG_COUNTRIES } from '@/lib/flags';

/** A slow, endless scroll of flags. It says applications are welcome from these countries, not that students have enrolled from them. */
export default function FlagStrip({ lang = 'en' }: { lang?: 'en' | 'ru' }) {
  const items = FLAG_COUNTRIES;
  const row = (suffix: string, hidden: boolean) => (
    <ul className="flag-row" aria-hidden={hidden || undefined} key={suffix}>
      {items.map((c) => (
        <li key={c.code + suffix}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={'/flags/' + c.code.toLowerCase() + '.svg'} alt={hidden ? '' : (lang === 'ru' ? c.ru : c.en)} width={48} height={32} loading="lazy" />
          <span>{lang === 'ru' ? c.ru : c.en}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="flag-strip" role="region" aria-label={lang === 'ru' ? 'Страны, из которых мы принимаем заявления' : 'Countries we accept applications from'}>
      <div className="flag-track">
        {row('a', false)}
        {row('b', true)}
      </div>
    </div>
  );
}
