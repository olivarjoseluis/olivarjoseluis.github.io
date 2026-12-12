import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';
import { AnimatedNum } from '../shared/AnimatedNum';

export function Metrics() {
  const { t } = useLang();
  return (
    <section id="metrics" className="py-24">
      <div className="section-container">
        <IV>
          <p className="mono kicker text-ink mb-4">{t.metrics.kicker}</p>
          <h2 className="section-title mb-12 max-w-[720px]">{t.metrics.title}</h2>
        </IV>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-ink">
          {t.metrics.items.map((m, i) => (
            <IV key={i} delay={i * 60}>
              <div className="py-7 pr-6 border-b border-line flex flex-col gap-2.5 h-full">
                <span className="font-display font-bold text-[clamp(36px,4vw,48px)] tracking-[-0.03em]">
                  <AnimatedNum value={m.value} prefix={m.prefix || ''} suffix={m.suffix || ''} />
                </span>
                <span className="text-sm leading-normal text-muted">{m.label}</span>
              </div>
            </IV>
          ))}
        </div>
      </div>
    </section>
  );
}
