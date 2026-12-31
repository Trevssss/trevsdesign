'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PROJECTS, WORK_FILTERS } from '@/content/projects';
import type { ProjectCategory } from '@/content/projects';

export default function WorkPage() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const visible = useMemo(() => PROJECTS.filter((p) => filter === 'all' || p.category === filter), [filter]);
  const showLogoEmpty = filter === 'logo';

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Work / Selected projects</p>
          <h1 className="display">Each piece started with something people needed to notice.</h1>
          <p className="lede">These examples show the range of our thinking. Concept work is clearly labelled until a client approves publication.</p>
          <div className="brass-line" style={{ marginBottom: 'var(--space-4)' }} />
          <div className="work-filters" aria-label="Filter portfolio">
            {WORK_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                className="work-filter"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value as 'all' | ProjectCategory)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {visible.map((project) => (
            <article key={project.slug} className="spread reveal">
              <div className="spread-image">
                <Link href={`/work/${project.slug}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    sizes="(min-width: 900px) 50vw, 100vw"
                  />
                </Link>
              </div>
              <div className="spread-caption">
                <span className="eyebrow">{project.categoryLabel}</span>
                <h3>{project.title}</h3>
                <p style={{ marginBottom: 'var(--space-3)' }}>{project.cardDescription}</p>
                <p className="small muted" style={{ marginBottom: 'var(--space-2)' }}><strong style={{ color: 'var(--color-text)' }}>Design problem:</strong> {project.problem}</p>
                <p className="small muted" style={{ marginBottom: 'var(--space-3)' }}><strong style={{ color: 'var(--color-text)' }}>Response:</strong> {project.response}</p>
                <span className="badge badge--outline" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
                  {project.concept ? 'Studio concept' : 'Selected graphic work'}
                </span>
                <div>
                  <Link href={`/work/${project.slug}`} className="text-link">View project →</Link>
                </div>
              </div>
            </article>
          ))}

          {showLogoEmpty && (
            <article className="spread reveal">
              <div className="spread-image" style={{ minHeight: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)' }}>
                <p className="eyebrow" style={{ margin: 0 }}>Logo projects</p>
              </div>
              <div className="spread-caption">
                <span className="eyebrow">Logo</span>
                <h3>Logo projects</h3>
                <p>No logo project is published yet. This is an honest empty state until Trevor adds an approved logo project. If you need a logo or brand identity, the process is ready.</p>
                <Link href="/services/brand" className="text-link">See brand identity service →</Link>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
