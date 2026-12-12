import { useEffect, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';
import DATA from '../../data';

function caliTime() {
  return new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit' });
}

export function Contact() {
  const { t } = useLang();
  const [clock, setClock] = useState(caliTime);

  useEffect(() => {
    const id = setInterval(() => setClock(caliTime()), 30000);
    return () => clearInterval(id);
  }, []);

  const links = [
    { label: 'Email', value: DATA.email, href: DATA.links.email },
    { label: 'WhatsApp', value: DATA.phone, href: DATA.links.whatsapp },
    { label: 'LinkedIn', value: 'in/joseluisolivar', href: DATA.links.linkedin },
    { label: 'GitHub', value: 'olivarjoseluis', href: DATA.links.github },
  ];

  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="section-container pt-24 pb-10">
        <IV>
          <img src="/logo-claro.svg" alt="" width="72" height="72" className="block mb-8" />
          <p className="mono text-on-dark-2 mb-5">{t.contact.kicker}</p>
          <h2 className="font-display font-bold text-[clamp(40px,6vw,84px)] leading-[1.02] tracking-[-0.035em] max-w-[960px] mb-6">
            {t.contact.title}
          </h2>
          <p className="text-lg leading-relaxed text-on-dark max-w-[620px] mb-10">{t.contact.body}</p>
        </IV>

        <IV delay={100}>
          <div className="flex gap-3 flex-wrap mb-16">
            <a href={DATA.links.email} className="btn bg-cta text-white hover:bg-cta-hover">{t.contact.cta} →</a>
            <a href={DATA.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn border border-on-dark-2 text-paper hover:bg-paper hover:text-ink">
              {t.contact.whatsappCta}
            </a>
          </div>
        </IV>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line-dark">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="py-6 pr-6 border-b border-line-dark flex flex-col gap-1.5 hover:text-accent-soft transition-colors"
            >
              <span className="mono text-on-dark-2">{l.label}</span>
              <span className="font-medium break-all">{l.value}</span>
            </a>
          ))}
        </div>

        <footer className="flex justify-between flex-wrap gap-3 pt-8 mono text-on-dark-2">
          <span>© {new Date().getFullYear()} {DATA.name}</span>
          <span>Cali, Colombia · {clock} GMT-5</span>
        </footer>
      </div>
    </section>
  );
}
