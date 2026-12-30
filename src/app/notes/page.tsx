import Link from 'next/link';
import { ARTICLES } from '@/content/articles';

export default function NotesPage() {
  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <p className="eyebrow">Notes / Local insight</p>
          <h1 className="display">Useful answers for founders who need to make a clear design decision.</h1>
          <p className="lede">Practical guidance for Nigerian businesses, without jargon or a sales pitch.</p>
          <div className="colour-bar" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {ARTICLES.map((article, i) => (
            <article key={article.slug} className="spread reveal">
              <div className="spread-image" aria-hidden="true">
                <span className="price" style={{ fontSize: 'var(--type-display)' }}>0{i + 1}</span>
              </div>
              <div className="spread-caption">
                <span className="badge badge--outline" style={{ marginBottom: 'var(--space-3)' }}>{article.category}</span>
                <h2 style={{ fontSize: 'var(--type-2xl)' }}>{article.title}</h2>
                <p>{article.excerpt}</p>
                <Link href={`/notes/${article.slug}`} className="text-link">Read article →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
