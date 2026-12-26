import fs from 'node:fs';
import path from 'node:path';

const directory = path.join(process.cwd(), 'articles');

export function articleSlugs() {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter(file => file.endsWith('.json'))
    .map(file => file.slice(0, -5));
}

export function readArticle(slug) {
  return JSON.parse(fs.readFileSync(path.join(directory, `${slug}.json`), 'utf8'));
}

export function articleSummaries() {
  return articleSlugs().map(slug => {
    const { title, description, date, displayDate } = readArticle(slug);
    return { slug, title, description, date, displayDate };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
