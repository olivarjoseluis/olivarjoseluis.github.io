import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';

export function Experience() {
  const { t } = useLang();
  return (
    <section id="experience" className="bg-sand py-24">
      <div className="section-container">
        <IV>
          <p className="mono kicker text-ink mb-4">{t.experience.kicker}</p>
          <h2 className="section-title mb-12">{t.experience.title}</h2>
        </IV>

        <div className="border-b border-line">
          {t.experience.jobs.map((job, i) => (
            <IV key={i} delay={i * 70}>
              <article className="grid grid-cols-1 lg:grid-cols-[200px_1fr_1.1fr] gap-6 lg:gap-10 py-9 border-t border-ink/80">
                <div className="flex flex-col gap-1.5">
                  <span className="mono text-ink">{job.range}</span>
                  <span className="mono text-muted-2">{job.location}</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[26px] leading-tight mb-1.5">{job.role}</h3>
                  <p className="font-medium text-accent mb-3">{job.company}</p>
                  <p className="text-[15px] leading-relaxed text-muted">{job.summary}</p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="text-accent font-semibold" aria-hidden="true">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </IV>
          ))}
        </div>
      </div>
    </section>
  );
}
