import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';

export function Hero() {
  const { t, lang } = useLang();
  const cv = `/uploads/Jose_Luis_Olivar_CV${lang === 'es' ? '_ES' : ''}.pdf`;

  return (
    <section id="top">
      <div className="section-container pt-16 md:pt-22 pb-16 md:pb-18 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="flex flex-col gap-7">
          <IV>
            <h1 className="font-display font-bold text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.035em]">
              {t.hero.titleBefore} <span className="text-accent">pixel-perfect</span> {t.hero.titleAfter}
            </h1>
          </IV>
          <IV delay={100}>
            <p className="text-[19px] leading-relaxed text-muted max-w-[560px]">{t.hero.blurb}</p>
          </IV>
          <IV delay={200}>
            <div className="flex gap-3 flex-wrap">
              <a href="#contact" className="btn bg-cta text-white hover:bg-cta-hover">
                {t.hero.cta_primary}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a href={cv} target="_blank" rel="noopener noreferrer" className="btn border border-ink hover:bg-ink hover:text-paper">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v12M6 10l6 6 6-6M5 20h14" /></svg>
                {t.hero.cta_secondary}
              </a>
            </div>
          </IV>
        </div>

        <IV delay={150} className="justify-self-center w-full max-w-[440px]">
          <div className="relative">
            {/* Echoes the logo: dark square, olive dot at the golden-ratio point */}
            <div className="relative aspect-square rounded-[32px] bg-ink overflow-hidden flex items-end justify-center">
              <span aria-hidden="true" className="absolute left-[61.8%] top-[38.2%] w-[46%] aspect-square rounded-full bg-olive -translate-x-1/2 -translate-y-1/2" />
              <img src="/uploads/jose-luis-olivar.png" alt={t.hero.portraitAlt} className="relative w-[86%] block" width="520" height="527" />
            </div>
            <div className="absolute left-3 sm:-left-5 bottom-8 bg-white rounded-2xl px-5 py-4 shadow-[0_12px_32px_rgba(17,17,17,0.12)] flex flex-col gap-1">
              <span className="font-display font-bold text-[28px]">27+</span>
              <span className="text-[13px] text-muted">{t.hero.badge}</span>
            </div>
          </div>
        </IV>
      </div>

      <div className="border-y border-line">
        <div className="section-container mono py-5 flex flex-wrap gap-x-8 gap-y-3 justify-between text-muted">
          {t.hero.strip.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}
