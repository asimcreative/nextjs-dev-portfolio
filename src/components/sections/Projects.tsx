'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '@/lib/types';
import { ALL_TAG, countByTag, filterProjects, getProjectTags, sortProjects, withBasePath } from '@/lib/content-helpers';
import { Icon } from '../Icon';

export function Projects({ projects }: { projects: Project[] }) {
  const sorted = useMemo(() => sortProjects(projects), [projects]);
  const tags = useMemo(() => getProjectTags(sorted), [sorted]);
  const counts = useMemo(() => countByTag(sorted), [sorted]);
  const [tag, setTag] = useState(ALL_TAG);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const visible = filterProjects(sorted, tag);
  const openProject = sorted.find((p) => p.slug === openSlug) ?? null;

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2" data-reveal>
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-muted transition hover:border-accent hover:text-fg aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {t}
            <span className="font-mono text-xs opacity-75">{counts[t]}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'}${tag === ALL_TAG ? '' : ` tagged ${tag}`}.`}
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug} className="h-full">
            <ProjectCard project={project} onOpen={() => setOpenSlug(project.slug)} />
          </li>
        ))}
      </ul>

      <CaseStudyDialog project={openProject} onClose={() => setOpenSlug(null)} />
    </>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition hover:-translate-y-1 hover:border-accent/60 motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        <Image
          src={withBasePath(project.cover)}
          alt=""
          width={1200}
          height={750}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
        {project.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-bg/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-fg backdrop-blur">
            Featured
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-2 text-muted text-pretty">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm font-semibold">
          {project.caseStudy ? (
            <button type="button" onClick={onOpen} className="inline-flex items-center gap-1.5 text-accent-fg hover:underline underline-offset-4">
              Case study <Icon name="arrow-right" className="size-4" />
              <span className="sr-only">: {project.title}</span>
            </button>
          ) : null}
          {project.links.live ? (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
              Live <Icon name="arrow-up-right" className="size-4" />
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
            </a>
          ) : null}
          {project.links.repo ? (
            <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
              Code <Icon name="github" className="size-4" />
              <span className="sr-only">: {project.title} source (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * Case study modal built on the native <dialog> element, which gives focus
 * trapping, Escape to close and an inert background for free.
 */
function CaseStudyDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const study = project?.caseStudy;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="case-study-title"
      className="case-study m-auto w-[min(100%-1.5rem,52rem)] overflow-y-auto rounded-3xl border border-line-strong bg-surface p-0 text-fg shadow-card"
    >
      {project && study ? (
        <div>
          <div className="relative aspect-[16/7] overflow-hidden border-b border-line bg-surface-2">
            <Image src={withBasePath(project.cover)} alt="" width={1200} height={750} className="size-full object-cover" />
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close case study"
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-bg/85 text-fg backdrop-blur transition hover:bg-bg"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>
          <div className="p-6 sm:p-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-fg">Case study · {project.year}</p>
            <h2 id="case-study-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-3 text-lg text-muted text-pretty">{project.summary}</p>

            <dl className="mt-8 grid gap-4 rounded-2xl border border-line bg-surface-2/60 p-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Role</dt>
                <dd className="mt-1 font-medium">{study.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Timeline</dt>
                <dd className="mt-1 font-medium">{study.duration}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Stack</dt>
                <dd className="mt-1 font-medium">{project.tech.join(', ')}</dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <section>
                <h3 className="text-lg font-semibold">The problem</h3>
                <p className="mt-2 text-muted text-pretty">{study.problem}</p>
              </section>
              <section>
                <h3 className="text-lg font-semibold">The solution</h3>
                <p className="mt-2 text-muted text-pretty">{study.solution}</p>
              </section>
            </div>

            <section className="mt-8">
              <h3 className="text-lg font-semibold">Results</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                {study.results.map((r) => (
                  <li key={r} className="rounded-xl border border-accent/30 bg-accent/10 p-4 font-medium">
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent hover:brightness-110"
                >
                  Visit live site <Icon name="arrow-up-right" className="size-4" />
                </a>
              ) : null}
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-5 py-3 font-semibold hover:border-accent"
                >
                  <Icon name="github" className="size-4" /> View source
                </a>
              ) : null}
              <button type="button" onClick={onClose} className="rounded-xl px-5 py-3 font-semibold text-muted hover:text-fg">
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
