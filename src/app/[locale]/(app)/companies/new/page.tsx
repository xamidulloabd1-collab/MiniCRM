'use client';
import { useTranslations } from 'next-intl';
import { CompanyForm } from '@/components/companies/company-form';

export default function NewCompanyPage() {
  const t = useTranslations('companies');
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">{t('newCompany')}</h1>
      <CompanyForm />
    </div>
  );
}
