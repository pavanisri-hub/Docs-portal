'use client';

import { useEffect, useState } from 'react';

export default function TOC({ headings }: { headings: { id: string; text: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && setActive(e.target.id));
    });
    headings.forEach(h => {
      const el = document.getElementById(h.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [headings]);

  return (
    <nav data-testid="table-of-contents" className="rounded-xl bg-white dark:bg-gray-800 p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
        On this page
      </p>

      {headings.map(h => (
        <a
          key={h.id}
          href={`#${h.id}`}
          data-testid={`toc-link-${h.id}`}
          data-active={active === h.id ? 'true' : 'false'}
          className={`block border-l-2 pl-3 py-1 text-sm ${
            active === h.id ? 'border-blue-500 text-blue-600' : 'border-transparent'
          }`}
        >
          {h.text}
        </a>
      ))}
    </nav>
  );
}
