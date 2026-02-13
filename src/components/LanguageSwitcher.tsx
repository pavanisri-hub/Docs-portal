'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
];

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const pathWithoutLocale = pathname.replace(/^\/(en|es|fr|de)/, '');

  return (
    <nav data-testid="language-switcher" className="flex gap-3">
      {languages.map(lang => (
        <Link
          key={lang.code}
          href={`/${lang.code}${pathWithoutLocale}`}
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
        >
          {lang.label}
        </Link>
      ))}
    </nav>
  );
}
