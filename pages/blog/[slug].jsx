import Head from 'next/head';
import Link from 'next/link';
import { articleSlugs, readArticle } from '../../lib/articles';
import styles from './blog.module.css';

export function getStaticPaths() {
  return {
    paths: articleSlugs().map(slug => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { article: readArticle(params.slug) } };
}

export default function Article({ article }) {
  const { title, seoTitle, description, date, displayDate, author, image, html } = article;
  return (
    <main className={styles.page}>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {image && <meta property="og:image" content={image.absoluteUrl} />}
      </Head>
      <Link href="/blog">Blog</Link>
      <article>
        <h1>{title}</h1>
        <p className={styles.byline}>
          {author.picture && <img src={author.picture} width="48" height="48" alt={author.name} />}
          <span>
            By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
            {author.role && `, ${author.role}`}<br />
            <time dateTime={date}>{displayDate}</time>
          </span>
        </p>
        {image && (
          <figure className={styles.cover}>
            <img src={image.url} width={image.width} height={image.height} alt={image.alt} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        )}
        <div className={styles.body} dangerouslySetInnerHTML={{ __html: html }} />
        {author.bio && <footer><hr /><p>{author.bio}</p></footer>}
      </article>
    </main>
  );
}
