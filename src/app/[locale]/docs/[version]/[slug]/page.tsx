import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

import Sidebar from '@/components/Sidebar';
import Search from '@/components/Search';
import TOC from '@/components/TOC';
import Feedback from '@/components/Feedback';


import LanguageSwitcher from '@/components/LanguageSwitcher';
import VersionSelector from '@/components/VersionSelector';
import ThemeToggle from '@/components/ThemeToggle';

export const revalidate = 60;

export async function generateStaticParams() {
  return [
    { locale: 'en', version: 'v1', slug: 'introduction' },
    { locale: 'es', version: 'v1', slug: 'introduction' },
    { locale: 'fr', version: 'v1', slug: 'introduction' },
    { locale: 'de', version: 'v1', slug: 'introduction' },
  ];
}

function extractHeadings(htmlContent: string) {
  const regex = /<h2 id="([^"]+)">([^<]+)<\/h2>/g;
  const result: { id: string; text: string }[] = [];
  let match;
  while ((match = regex.exec(htmlContent)) !== null) {
    result.push({ id: match[1], text: match[2] });
  }
  return result;
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ locale: string; version: string; slug: string }>;
}) {
  const { locale, version, slug } = await params;

  const filePath = path.join(process.cwd(), '_docs', locale, version, `${slug}.md`);
  const file = fs.readFileSync(filePath, 'utf8');
  const { content } = matter(file);

  const processed = await remark().use(html).process(content);
  const htmlContent = processed.toString();
  const headings = extractHeadings(htmlContent);

  return (
    <>
     <header className="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-gray-900/80 border-b px-6 py-3 flex items-center gap-6">
  {/* Logo / Title */}
  <div className="font-bold text-lg tracking-tight">
    Docs Portal
  </div>

  {/* Language Switcher */}
  <div className="flex gap-3 text-sm font-medium">
    <LanguageSwitcher />
  </div>

  {/* Version Switcher */}
  <div className="flex gap-3 text-sm font-medium">
    <VersionSelector />
  </div>

  {/* Right controls */}
  <div className="ml-auto flex items-center gap-4">
    <Search />
    <ThemeToggle />
  </div>
</header>


      {/* MAIN LAYOUT */}
      <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-[260px_1fr_220px] gap-6">
        <aside data-testid="sidebar" className="bg-white dark:bg-gray-800 rounded-xl p-4 sticky top-24">
          <Sidebar locale={locale} version={version} />
        </aside>

        <main
          data-testid="doc-content"
          className="prose dark:prose-invert max-w-none bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        <aside className="sticky top-24">
          <TOC headings={headings} />
        </aside>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-10">
        <Feedback />
      </div>
    </>
  );
}
