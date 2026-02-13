'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const versions = ['v1', 'v2', 'v3'];

export default function VersionSelector() {
  const pathname = usePathname();

  return (
    <div data-testid="version-selector" className="flex gap-3">
      {versions.map(v => (
        <Link
          key={v}
          data-testid={`version-option-${v}`}
          href={pathname.replace(/\/v[1-3]\//, `/${v}/`)}
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
        >
          Version {v.replace('v', '')}
        </Link>
      ))}
    </div>
  );
}
