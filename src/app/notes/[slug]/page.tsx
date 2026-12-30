import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getArticle, ARTICLES } from '@/content/articles';
import { BUTTON } from '@/components/ui';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function NoteDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Notes / {article.category}</p>
          <h1 className="display">{article.title}</h1>
          <p className="lede">{article.excerpt}</p>
          <div className="brass-line" style={{ marginBottom: 'var(--space-6)' }} />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="spread-caption reveal" style={{ gridColumn: 'span 12' }}>
            {article.blocks.map((block, i) => {
              if (block.type === 'p') return <p key={i} style={{ marginBottom: 'var(--space-4)' }}>{block.text}</p>;
              if (block.type === 'h2') return <h2 key={i} style={{ marginTop: 'var(--space-5)', marginBottom: 'var(--space-3)' }}>{block.text}</h2>;
              if (block.type === 'ul') return (
                <ul key={i} className="check-list" style={{ marginBottom: 'var(--space-4)' }}>{block.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
              );
              return null;
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="brass-line" />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <Link href="/notes" className="text-link">← Back to notes</Link>
            <BUTTON variant="primary" asAnchor href="/contact">Ask about this →</BUTTON>
          </div>
        </div>
      </section>
    </>
  );
}
