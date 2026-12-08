'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { Customer } from '@/lib/db';
import { Search, Plus, Pencil, Archive } from 'lucide-react';
import { customerRepository } from '@/lib/repositories/customer-repository';
import { toast } from 'sonner';

export function CustomersTable({ customers, onRefresh }: { customers: Customer[]; onRefresh: () => void }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = customers.filter((c) => {
    if (statusFilter && c.status !== statusFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return c.displayName.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.phone?.includes(query);
  });

  async function handleArchive(id: number) {
    if (!confirm('Arxivlashni tasdiqlaysizmi?')) return;
    await customerRepository.archive(id);
    toast.success('Arxivlandi');
    onRefresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Qidirish..." className="w-full h-9 pl-9 pr-3 rounded-md border bg-background text-sm" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 px-3 rounded-md border bg-background text-sm">
          <option value="">Barcha holatlar</option>
          <option value="new">Yangi</option>
          <option value="active">Faol</option>
          <option value="returning">Qaytgan</option>
          <option value="inactive">Nofaol</option>
          <option value="archived">Arxivlangan</option>
        </select>
        <Link href="/customers/new" className="inline-flex items-center gap-2 h-9 px-4 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 ml-auto">
          <Plus className="h-4 w-4" /> Yangi mijoz
        </Link>
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-muted-foreground mb-4">Ma'lumot yo'q</p>
          <Link href="/customers/new" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
            <Plus className="h-4 w-4" /> Yangi mijoz
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Ism</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Telefon</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Email</th>
                <th className="text-left px-4 py-3 font-medium">Holat</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Manba</th>
                <th className="text-right px-4 py-3 font-medium">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-accent/50">
                  <td className="px-4 py-3"><Link href={`/customers/${c.id}`} className="font-medium hover:text-primary">{c.displayName}</Link></td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{c.phone || '—'}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{c.email || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                      c.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      c.status === 'new' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                      c.status === 'archived' ? 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200' :
                      'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                    }`}>{c.status}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground">{c.source || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Link href={`/customers/${c.id}/edit`} className="p-1.5 rounded hover:bg-accent"><Pencil className="h-4 w-4" /></Link>
                      <button onClick={() => c.id && handleArchive(c.id)} className="p-1.5 rounded hover:bg-accent"><Archive className="h-4 w-4" /></button>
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
