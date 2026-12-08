'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { Globe } from 'lucide-react';

const locales = [
  { code: 'uz', label: 'Oʻzbek' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent text-sm">
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{locales.find((l) => l.code === locale)?.label}</span>
      </button>
      <div className="absolute right-0 mt-1 w-40 bg-card border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        {locales.map((l) => (
          <button
            key={l.code}
            onClick={() => router.replace(pathname, { locale: l.code })}
            className={`block w-full text-left px-3 py-2 text-sm hover:bg-accent ${l.code === locale ? 'bg-accent font-semibold' : ''}`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
