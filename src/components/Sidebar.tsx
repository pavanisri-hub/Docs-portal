import Link from 'next/link';

export default function Sidebar({
  locale,
  version,
}: {
  locale: string;
  version: string;
}) {
  const pages = ['introduction', 'getting-started'];


  return (
    <nav data-testid="sidebar" className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
        Documentation
      </p>

      <ul className="space-y-1">
        {pages.map(slug => (
          <li key={slug}>
            <Link
              href={`/${locale}/docs/${version}/${slug}`}
              data-testid={`sidebar-nav-link-${slug}`}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
            >
              📄 {slug.charAt(0).toUpperCase() + slug.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
