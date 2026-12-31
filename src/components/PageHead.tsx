import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/content/projects';

/** Opening of an inner page: a stretch of the wall with one or two real pieces pasted on it. */
export function PageHead({ title, lede, art = [], children }: { title: string; lede: string; art?: string[]; children?: React.ReactNode }) {
  const pieces = art.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  return (
    <section className="section section--tight">
      <div className={`container${pieces.length ? ' head-grid' : ''}`}>
        <div>
          <h1 className="display">{title}</h1>
          <p className="lede">{lede}</p>
          {children}
        </div>
        {pieces.length > 0 && (
          <div className="head-art">
            {pieces.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`}>
                <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="280px" priority />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
