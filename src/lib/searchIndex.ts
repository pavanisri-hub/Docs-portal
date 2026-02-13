import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Index } from 'flexsearch';

/**
 * Build search index from _docs
 * Runs ONLY on server
 */
export function buildSearchIndex() {
  const index = new Index({ tokenize: 'forward' });
  const docs: { id: number; title: string; content: string; url: string }[] = [];

  const baseDir = path.join(process.cwd(), '_docs');
  let id = 0;

  const locales = fs.readdirSync(baseDir);

  for (const locale of locales) {
    const versions = fs.readdirSync(path.join(baseDir, locale));

    for (const version of versions) {
      const files = fs.readdirSync(path.join(baseDir, locale, version));

      for (const file of files) {
        const slug = file.replace('.md', '');
        const fullPath = path.join(baseDir, locale, version, file);
        const raw = fs.readFileSync(fullPath, 'utf8');
        const { content, data } = matter(raw);

        index.add(id, content);

        docs.push({
          id,
          title: data.title || slug,
          content,
          url: `/${locale}/docs/${version}/${slug}`,
        });

        id++;
      }
    }
  }

  return { index, docs };
}
