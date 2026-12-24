import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const directory = join(process.cwd(), 'blog');

export function slugs() {
  return readdirSync(directory)
    .filter(file => file.endsWith('.json'))
    .map(file => file.slice(0, -5));
}

export function readPost(slug) {
  return JSON.parse(readFileSync(join(directory, `${slug}.json`), 'utf8'));
}
