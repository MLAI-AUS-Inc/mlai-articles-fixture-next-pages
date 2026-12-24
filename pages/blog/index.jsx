import Head from 'next/head';
import Link from 'next/link';
import { readPost, slugs } from '../../blog/posts';
import styles from '../../blog/blog.module.css';

export function getStaticProps() {
  const posts = slugs().map(slug => {
    const { title, date, description, author } = readPost(slug);
    return { slug, title, date, description, author: author.name };
  });
  posts.sort((a, b) => b.date.localeCompare(a.date));
  return { props: { posts } };
}

export default function Blog({ posts }) {
  return (
    <main className={styles.page}>
      <Head><title>Blog | MLAI framework sandbox</title></Head>
      <Link href="/">Home</Link>
      <h1>Blog</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map(({ slug, title, date, description, author }) => (
        <article key={slug}>
          <h2><Link href={`/blog/${slug}/`}>{title}</Link></h2>
          <time dateTime={date}>{date}</time> · {author}
          <p>{description}</p>
        </article>
      ))}
    </main>
  );
}
