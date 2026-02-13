'use client';

import { useEffect, useState } from 'react';
import { Index } from 'flexsearch';
import { usePathname } from 'next/navigation';

type Doc = {
  id: number;
  title: string;
  body: string;
  url: string;
};

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Doc[]>([]);
  const [noResults, setNoResults] = useState(false);

  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const docs: Doc[] = [
    {
      id: 1,
      title: 'Introduction',
      body: 'Introduction Welcome to the documentation portal. Getting Started overview.',
      url: `/${locale}/docs/v1/introduction`,
    },
    {
      id: 2,
      title: 'Getting Started',
      body: 'Getting Started guide. This section helps you get started quickly.',
      url: `/${locale}/docs/v1/getting-started`,
    },
  ];

  const index = new Index({ tokenize: 'forward' });
  docs.forEach(d => index.add(d.id, `${d.title} ${d.body}`));

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setNoResults(false);
      return;
    }

    const matches = index.search(query) as number[];
    const found = docs.filter(d => matches.includes(d.id));

    setResults(found);
    setNoResults(found.length === 0);
  }, [query]);

  return (
    <div className="relative z-50 w-72">
      <input
        data-testid="search-input"
        placeholder="Search documentation…"
        className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      {results.length > 0 && (
        <div
          data-testid="search-results"
          className="absolute mt-1 w-full rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg"
        >
          {results.map(r => (
            <a
              key={r.id}
              href={r.url}
              className="block px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {r.title}
            </a>
          ))}
        </div>
      )}

      {noResults && (
        <div
          data-testid="search-no-results"
          className="absolute mt-1 w-full rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 shadow-lg"
        >
          No results found
        </div>
      )}
    </div>
  );
}
