'use client';
import { use } from 'react';
import { useTranslations } from 'next-intl';
import { CompanyForm } from '@/components/companies/company-form';

export default function EditCompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations('companies');
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">{t('editCompany')}</h1>
      <CompanyForm companyId={Number(id)} />
    </div>
  );
}
