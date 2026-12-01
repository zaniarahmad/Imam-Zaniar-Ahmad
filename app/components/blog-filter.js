
import { notFound } from 'next/navigation';
import { blogCategories } from '../../lib/blog-categories';
import Image from 'next/image';
import Link from 'next/link';

const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

export default function BlogFilter({ posts, category, page }) {
  const pageNumber = Number(page || 1);
  const count = Math.max(1, Math.ceil(posts.length / 12));
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > count) notFound();
  const base = category ? `/blog/category/${category.id}` : '/blog';
  const visiblePosts = [...posts].sort((a,b)=>b.date.localeCompare(a.date)).slice((pageNumber-1)*12,pageNumber*12);
  const activeCategory = category?.name || 'All';
  const categories = [{id:'all',name:'All'},...blogCategories];

  return (
    <div className="blog-browser">
      <div className="blog-browser__toolbar">
        <p className="blog-browser__label">Browse by topic</p>
        <div className="blog-filter" aria-label="Filter articles by category">
          {categories.map((category) => (
            <Link
              className="blog-filter__button"
              key={category.id}
              aria-current={activeCategory === category.name ? 'page' : undefined}
              href={category.id==='all'?'/blog':`/blog/category/${category.id}`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
      {count>1 && <nav aria-label="Article pages" className="content-actions">{Array.from({length:count},(_,i)=><Link key={i} aria-current={pageNumber===i+1?'page':undefined} href={i===0?base:`${base}?page=${i+1}`}>Page {i+1}</Link>)}</nav>}

      <p className="sr-only" aria-live="polite">
        Showing {visiblePosts.length} {visiblePosts.length === 1 ? 'article' : 'articles'}
        {activeCategory === 'All' ? '' : ` in ${activeCategory}`}.
      </p>

      <div className="card-grid blog-grid">
        {visiblePosts.map((post) => (
          <article key={post.slug} className="blog-card">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              width={post.coverWidth}
              height={post.coverHeight}
              sizes="(max-width: 820px) 92vw, 44vw"
            />
            <div className="blog-card__copy">
              <div className="blog-card__topline">
                <span className="blog-card__category">{post.category}</span>
                <span className="blog-card__read-time">{post.readTime}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="blog-card__footer">
                <Link className="text-link" href={`/blog/${post.slug}`}>
                  Read article <span aria-hidden="true">&rarr;</span>
                </Link>
                <time dateTime={post.date} className="blog-card__date">
                  {dateFormatter.format(new Date(post.date))}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
