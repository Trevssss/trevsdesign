import { PageHead } from '@/components/PageHead';
import Link from 'next/link';
import { ARTICLES } from '@/content/articles';

export default function NotesPage() {
  return (
    <>
      <PageHead title="Notes for founders" lede="What a fair quote includes, what things cost and how to choose. Written for Nigerian businesses." />

      <section className="section">
        <div className="container">
          {ARTICLES.map((article) => (
            <article key={article.slug} className="service-row reveal">
              <h2 style={{ fontSize: 'var(--type-2xl)' }}><Link href={`/notes/${article.slug}`}>{article.title}</Link></h2>
              <div>
                <span className="badge badge--outline" style={{ marginBottom: 'var(--space-3)' }}>{article.category}</span>
                <p>{article.excerpt}</p>
                <Link href={`/notes/${article.slug}`} className="text-link">Read the note<span className="sr-only">: {article.title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
