import Head from 'next/head';
import Link from 'next/link';
import { articleSummaries } from '../../lib/articles';
import styles from './blog.module.css';

export function getStaticProps() {
  return { props: { articles: articleSummaries() } };
}

export default function Blog({ articles }) {
  return (
    <main className={styles.page}>
      <Head><title>Blog | MLAI framework sandbox</title></Head>
      <Link href="/">Home</Link>
      <h1>Blog</h1>
      {articles.length === 0 && <p>No articles have been published yet.</p>}
      {articles.map(({ slug, title, date, displayDate, description }) => (
        <article key={slug} className={styles.summary}>
          <h2><Link href={`/blog/${slug}`}>{title}</Link></h2>
          <time dateTime={date}>{displayDate}</time>
          <p>{description}</p>
        </article>
      ))}
    </main>
  );
}
