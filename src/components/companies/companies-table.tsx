'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import type { Company } from '@/lib/db';
import { Search, Plus, Pencil, Archive } from 'lucide-react';
import { companyRepository } from '@/lib/repositories/company-repository';
import { toast } from 'sonner';

export function CompaniesTable({ companies, onRefresh }: { companies: Company[]; onRefresh: () => void }) {
  const t = useTranslations('companies');
  const tc = useTranslations('common');
  const [query, setQuery] = useState('');

  const filtered = companies.filter((c) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.phone?.includes(query);
  });

  async function handleDelete(id: number) {
    if (!confirm(t('confirmArchive'))) return;
    await companyRepository.delete(id);
    toast.success(t('archived'));
    onRefresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} className="w-full h-9 pl-9 pr-3 rounded-md border bg-background text-sm" />
        </div>
        <Link href="/companies/new" className="inline-flex items-center gap-2 h-9 px-4 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 ml-auto">
          <Plus className="h-4 w-4" /> {t('newCompany')}
        </Link>
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-muted-foreground mb-4">{t('noData')}</p>
          <Link href="/companies/new" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
            <Plus className="h-4 w-4" /> {t('newCompany')}
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium">{t('name')}</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">{t('industry')}</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">{t('phone')}</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">{t('email')}</th>
                <th className="text-right px-4 py-3 font-medium">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-accent/50">
                  <td className="px-4 py-3"><Link href={`/companies/${c.id}`} className="font-medium hover:text-primary">{c.name}</Link></td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{c.industry || '—'}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{c.phone || '—'}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{c.email || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Link href={`/companies/${c.id}/edit`} className="p-1.5 rounded hover:bg-accent"><Pencil className="h-4 w-4" /></Link>
                      <button onClick={() => c.id && handleDelete(c.id)} className="p-1.5 rounded hover:bg-accent"><Archive className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
