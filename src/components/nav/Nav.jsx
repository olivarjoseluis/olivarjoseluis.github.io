import { useLang } from '../../contexts/LangContext';

export function Nav() {
  const { t, lang, setLang } = useLang();

  const links = [
    { href: '#projects', label: t.nav.work },
    { href: '#experience', label: t.nav.experience },
    { href: '#stack', label: t.nav.stack },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="section-container flex items-center justify-between gap-4 flex-wrap py-[22px]">
        <a href="#top" aria-label="Jose Luis Olivar, inicio" className="block">
          <svg viewBox="0 0 140 140" width="44" height="44" aria-hidden="true" focusable="false" className="block">
            <rect x="6" y="6" width="128" height="128" rx="10" fill="#111111" />
            <circle cx="85.1" cy="54.9" r="12.8" fill="#7A8B4F" />
          </svg>
        </a>

        <nav className="flex items-center gap-7 flex-wrap text-[15px] font-medium">
          {links.map((it) => (
            <a key={it.href} href={it.href} className="hidden md:inline hover:text-accent transition-colors">
              {it.label}
            </a>
          ))}

          <div role="group" aria-label={t.nav.language} className="flex border border-ink rounded-full overflow-hidden">
            {['es', 'en'].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`mono px-3 min-h-9 transition-colors ${lang === l ? 'bg-ink text-paper' : 'text-ink hover:bg-sand-2'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
