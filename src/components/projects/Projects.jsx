import { useLang } from '../../contexts/LangContext';
import { IV } from '../shared/IV';
import DATA from '../../data';

function Sparkle() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z" />
    </svg>
  );
}

export function Projects() {
  const { t } = useLang();

  const aiProjects = DATA.aiProjects.map((p, i) => ({ ...p, ...t.projects.ai[i] }));
  const projects = DATA.projects.map((p, i) => ({ ...p, ...t.projects.items[i] }));

  return (
    <section id="projects" className="py-24">
      <div className="section-container">
        <IV>
          <p className="mono kicker text-ink mb-4">{t.projects.kicker}</p>
          <h2 className="section-title mb-5">{t.projects.title}</h2>
          <p className="text-lg leading-relaxed text-muted max-w-[680px] mb-14">{t.projects.intro}</p>
        </IV>

        <div className="flex items-center gap-3 flex-wrap mb-6">
          <h3 className="font-display font-semibold text-2xl">{t.projects.recent}</h3>
          <span className="inline-flex items-center gap-1.5 bg-ink text-paper rounded-full px-3 py-1.5 mono">
            <Sparkle /> {t.projects.aiLabel}
          </span>
        </div>

        <div className="grid gap-5 mb-20 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
          {aiProjects.map((p, i) => (
            <IV key={p.domain} delay={i * 70}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="proj group flex flex-col h-full bg-white border border-line rounded-[20px] overflow-hidden hover:border-ink transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <img src={p.img} alt={p.client} loading="lazy" className="proj-img w-full h-full object-cover object-top" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-ink text-paper rounded-full px-2.5 py-1 mono">
                    <Sparkle /> {t.projects.aiShort}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <span className="mono text-muted-2">{p.category}</span>
                  <h4 className="font-display font-semibold text-xl">{p.client}</h4>
                  <p className="text-[15px] leading-relaxed text-muted flex-1">{p.description}</p>
                  <span className="mono text-accent mt-2">{p.domain} ↗</span>
                </div>
              </a>
            </IV>
          ))}
        </div>

        <h3 className="font-display font-semibold text-2xl mb-6">{t.projects.drupalTitle}</h3>
        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))]">
          {projects.map((p, i) => (
            <IV key={p.client} delay={i * 70}>
              <article className="proj flex flex-col h-full bg-white border border-line rounded-[20px] overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-sand">
                  <img src={p.img} alt={p.client} loading="lazy" className="proj-img w-full h-full object-cover object-top" />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <span className="mono text-muted-2">{p.category}</span>
                  <h4 className="font-display font-semibold text-xl">{p.client}</h4>
                  <p className="text-[15px] leading-relaxed text-muted flex-1">{p.description}</p>
                  <span className="mono text-ink mt-2">{p.tech}</span>
                </div>
              </article>
            </IV>
          ))}
        </div>
      </div>
    </section>
  );
}
