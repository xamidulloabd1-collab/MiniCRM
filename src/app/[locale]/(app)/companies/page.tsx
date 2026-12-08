'use client';

import { useEffect, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { companyRepository } from '@/lib/repositories/company-repository';
import { getOrCreateDefaultWorkspace, type Company } from '@/lib/db';
import { CompaniesTable } from '@/components/companies/companies-table';

export default function CompaniesPage() {
  const t = useTranslations('companies');
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const w = await getOrCreateDefaultWorkspace();
    const data = await companyRepository.getAll(w.id);
    setCompanies(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      {loading ? <div className="h-64 bg-muted animate-pulse rounded-xl" /> : <CompaniesTable companies={companies} onRefresh={load} />}
    </div>
  );
}
