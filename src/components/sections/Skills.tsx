import type { SkillCategory } from '@/lib/types';
import { Icon } from '../Icon';
import { Section } from '../Section';

const LEVEL_LABELS = ['', 'Beginner', 'Familiar', 'Proficient', 'Advanced', 'Expert'];

export function Skills({ skills }: { skills: SkillCategory[] }) {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I use to ship great products"
      description="A snapshot of the stack I reach for most. Always learning, never dogmatic."
      className="bg-surface-2/40"
    >
      <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        {skills.map((category, i) => (
          <article
            key={category.name}
            data-reveal
            style={{ '--reveal-delay': `${(i % 2) * 80}ms` } as React.CSSProperties}
            className="rounded-2xl border border-line bg-surface p-6 shadow-card"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-accent/12 text-accent-fg">
                <Icon name={category.icon} className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{category.name}</h3>
                <p className="text-sm text-muted">{category.description}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-3">
              {category.skills.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between gap-4">
                  <span className="font-medium">{skill.name}</span>
                  {skill.level ? (
                    <span className="flex items-center gap-1" role="img" aria-label={`${LEVEL_LABELS[skill.level]}, ${skill.level} out of 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} className={`h-1.5 w-5 rounded-full ${n <= skill.level! ? 'bg-accent' : 'bg-line-strong'}`} />
                      ))}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
