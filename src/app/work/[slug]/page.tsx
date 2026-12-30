import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PROJECTS, getAdjacentProjects } from '@/content/projects';
import { CropMarks } from '@/components/shell/ShellEnhancements';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [{ url: project.image }] },
  };
}

/** Only populated when Trevor supplies real source layers. Never fake layers. */
const SOURCE_LAYERS: Record<string, { label: string; src: string }[]> = {};

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  const { previous, next } = getAdjacentProjects(slug);
  const layers = SOURCE_LAYERS[slug] ?? [];

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Case page / {project.categoryLabel}</p>
          <h1 className="display">{project.title}</h1>
          <p className="lede">{project.summary}</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container gallery-grid">
          <div className="spread-image crop-frame is-marked" style={{ gridColumn: 'span 7' }}>
            <CropMarks />
            <Image src={project.image} alt={project.alt} width={project.width} height={project.height} sizes="(min-width: 900px) 58vw, 100vw" priority />
          </div>
          <div style={{ gridColumn: 'span 5' }}>
            <span className="badge badge--outline" style={{ marginBottom: 'var(--space-4)' }}>
              {project.concept ? 'Studio concept' : 'Graphic work'}
            </span>
            <p className="small muted" style={{ marginBottom: 'var(--space-4)' }}>
              {project.concept ? 'This is studio concept work — it is labelled as a concept and is not a client-result claim.' : 'This is selected graphic work.'}
            </p>
            <p className="eyebrow">The problem</p>
            <p style={{ marginBottom: 'var(--space-4)' }}>{project.problem}</p>
            <p className="eyebrow">The response</p>
            <p style={{ marginBottom: 'var(--space-4)' }}>{project.response}</p>
            <div className="cta-row">
              <Link href={`/contact?service=${project.contactService}`} className="button button--primary">Start a similar project</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface-raised)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container gallery-grid">
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">Brief</p>
            <p>{project.brief}</p>
            <p className="eyebrow">Inspiration</p>
            <p>{project.inspiration}</p>
          </div>
          <div style={{ gridColumn: 'span 6' }}>
            <p className="eyebrow">Output</p>
            <p>{project.output}</p>
            {layers.length > 0 ? (
              <div style={{ marginTop: 'var(--space-4)' }}>
                <p className="eyebrow">Layer-by-layer viewer</p>
                <div className="panel">
                  {layers.map((layer) => (
                    <div key={layer.label} style={{ borderBottom: '1px solid var(--soft-rule)', paddingBlock: 'var(--space-2)' }}>
                      <strong>{layer.label}</strong>
                      <Image src={layer.src} alt={`${project.title} — ${layer.label} layer`} width={700} height={990} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="small muted" style={{ marginTop: 'var(--space-4)' }}>Source layers have not been supplied for this piece, so there is no layer viewer here. The finished artwork and written brief above are the real record.</p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <Link href={`/work/${previous.slug}`} className="text-link">← {previous.title}</Link>
          <Link href="/work" className="text-link">All work</Link>
          <Link href={`/work/${next.slug}`} className="text-link">{next.title} →</Link>
        </div>
      </section>
    </>
  );
}
