'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getOrCreateDefaultWorkspace } from '@/lib/db';
import { formatCurrency } from '@/lib/format';
import { Users, Target, TrendingUp, ClipboardList } from 'lucide-react';

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    getOrCreateDefaultWorkspace().then((w) => setWorkspaceId(w.id));
  }, []);

  const customerCount = useLiveQuery(
    () => (workspaceId ? db.customers.where('workspaceId').equals(workspaceId).count() : 0),
    [workspaceId]
  );
  const openDeals = useLiveQuery(
    () => (workspaceId ? db.deals.where('status').equals('open').count() : 0),
    [workspaceId]
  );
  const pipelineValue = useLiveQuery(
    async () => {
      if (!workspaceId) return 0;
      const deals = await db.deals.where('status').equals('open').toArray();
      return deals.reduce((s, d) => s + d.estimatedValue, 0);
    },
    [workspaceId]
  );
  const overdueTasks = useLiveQuery(
    async () => {
      if (!workspaceId) return 0;
      const tasks = await db.tasks.where('status').noneOf(['completed', 'cancelled']).toArray();
      return tasks.filter((t) => t.dueDate && new Date(t.dueDate) < new Date()).length;
    },
    [workspaceId]
  );

  if (!mounted) {
    return (
      <div className="p-6 space-y-6">
        <div className="h-8 w-48 bg-muted animate-pulse rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    { title: t('totalCustomers'), value: String(customerCount ?? 0), icon: Users, color: 'text-blue-600' },
    { title: t('openDeals'), value: String(openDeals ?? 0), icon: Target, color: 'text-indigo-600' },
    { title: t('pipelineValue'), value: formatCurrency(pipelineValue ?? 0), icon: TrendingUp, color: 'text-cyan-600' },
    { title: t('overdueTasks'), value: String(overdueTasks ?? 0), icon: ClipboardList, color: 'text-amber-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.title} className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
