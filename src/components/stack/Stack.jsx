import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';

export function Stack() {
  const { t } = useLang();
  return (
    <section id="stack" className="py-24">
      <div className="section-container">
        <IV>
          <p className="mono kicker text-ink mb-4">Stack</p>
          <h2 className="section-title mb-12">{t.stack.title}</h2>
        </IV>
        <div className="border-b border-line">
          {t.stack.groups.map((g, i) => (
            <IV key={g.name} delay={i * 50}>
              <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-3 md:gap-8 py-6 border-t border-line">
                <span className="font-display font-semibold text-xl">{g.name}</span>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="text-[15px] border border-line rounded-full px-3.5 py-1.5 bg-white">{it}</span>
                  ))}
                </div>
              </div>
            </IV>
          ))}
        </div>
      </div>
    </section>
  );
}
