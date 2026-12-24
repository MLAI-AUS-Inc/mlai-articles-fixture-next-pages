import Head from 'next/head';
import Link from 'next/link';
import { readPost, slugs } from '../../blog/posts';
import styles from '../../blog/blog.module.css';

export function getStaticPaths() {
  const paths = slugs().map(slug => ({ params: { slug } }));
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { post: readPost(params.slug) } };
}

export default function Post({ post }) {
  const { title, seoTitle, description, date, updated, author, main, html } = post;
  return (
    <main className={styles.page}>
      <Head>
        <title>{seoTitle || title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {main && <meta property="og:image" content={new URL(main.url, 'https://mlai-aus-inc.github.io').href} />}
      </Head>
      <nav><Link href="/">Home</Link> / <Link href="/blog/">Blog</Link></nav>
      <article>
        <h1>{title}</h1>
        <div className={styles.byline}>
          {author.picture && <img src={author.picture} width="48" height="48" alt={author.name} />}
          <div>
            By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
            {author.role && `, ${author.role}`}
            <br />
            <time dateTime={date}>{date}</time>
            {updated && <> · Updated <time dateTime={updated}>{updated}</time></>}
          </div>
        </div>
        <p>{description}</p>
        {main && (
          <figure>
            <img src={main.url} width={main.width} height={main.height} alt={main.alt} />
            {main.caption && <figcaption>{main.caption}</figcaption>}
          </figure>
        )}
        <div dangerouslySetInnerHTML={{ __html: html }} />
        {author.bio && <footer><hr /><p>{author.bio}</p></footer>}
      </article>
    </main>
  );
}
