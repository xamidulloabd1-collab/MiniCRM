'use client';

import { useEffect, useState, use } from 'react';
import { useTranslations } from 'next-intl';
import { companyRepository } from '@/lib/repositories/company-repository';
import type { Company } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { Pencil, Phone, Mail, MapPin, Globe } from 'lucide-react';

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations('companies');
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    companyRepository.getById(Number(id)).then((c) => { setCompany(c ?? null); setLoading(false); });
  }, [id]);

  if (loading) return <div className="p-6"><div className="h-64 bg-muted animate-pulse rounded-xl" /></div>;
  if (!company) return <div className="p-6">{t('notFound')}</div>;

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{company.name}</h1>
          <p className="text-sm text-muted-foreground">{company.industry || '—'}</p>
        </div>
        <Link href={`/companies/${company.id}/edit`}>
          <Button variant="outline" size="sm"><Pencil className="h-4 w-4 mr-1" /> {t('editCompany')}</Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-card p-4 space-y-3">
          <h3 className="font-medium">{t('phone')} / {t('email')}</h3>
          <div className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-muted-foreground" /><span>{company.phone || '—'}</span></div>
          <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-muted-foreground" /><span>{company.email || '—'}</span></div>
          <div className="flex items-center gap-2 text-sm"><Globe className="h-4 w-4 text-muted-foreground" /><span>{company.website || '—'}</span></div>
          <div className="flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-muted-foreground" /><span>{company.address || '—'}</span></div>
        </div>
        <div className="rounded-xl border bg-card p-4 space-y-3">
          <h3 className="font-medium">{t('description')}</h3>
          <p className="text-sm text-muted-foreground">{company.description || '—'}</p>
        </div>
      </div>
    </div>
  );
}
