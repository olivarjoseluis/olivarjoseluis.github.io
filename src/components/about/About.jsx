import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';

/* Approach + process, side by side on a dark band */
export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="bg-ink text-paper">
      <div className="section-container py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="flex flex-col gap-6">
          <IV><p className="mono kicker text-paper">{t.about.kicker}</p></IV>
          <IV delay={80}>
            <h2 className="font-display font-bold text-[clamp(32px,4vw,48px)] tracking-[-0.03em] leading-[1.08]">{t.about.title}</h2>
          </IV>
          <IV delay={160}><p className="text-[17px] leading-[1.65] text-on-dark">{t.about.body}</p></IV>
          <IV delay={220}><p className="text-[17px] leading-[1.65] text-on-dark">{t.about.body2}</p></IV>
        </div>

        <ol className="flex flex-col border-b border-line-dark">
          {t.process.steps.map((s, i) => (
            <li key={s.num}>
              <IV delay={i * 80}>
                <div className="grid grid-cols-[56px_1fr] gap-4 py-6 border-t border-line-dark">
                  <span className="mono text-accent-soft pt-1">{s.num}</span>
                  <div>
                    <h3 className="font-display font-semibold text-[22px] mb-1.5">{s.title}</h3>
                    <p className="text-[15px] leading-relaxed text-on-dark">{s.body}</p>
                  </div>
                </div>
              </IV>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
