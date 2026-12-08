'use client';

import { useState, useEffect } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { companyRepository } from '@/lib/repositories/company-repository';
import { getOrCreateDefaultWorkspace } from '@/lib/db';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function CompanyForm({ companyId }: { companyId?: number }) {
  const router = useRouter();
  const t = useTranslations('companies');
  const tc = useTranslations('common');
  const [loading, setLoading] = useState(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '', industry: '', size: '', phone: '', email: '',
    website: '', address: '', description: '',
  });

  useEffect(() => {
    getOrCreateDefaultWorkspace().then((w) => setWorkspaceId(w.id));
    if (companyId) {
      companyRepository.getById(companyId).then((c) => {
        if (c) setForm({
          name: c.name, industry: c.industry || '', size: c.size || '',
          phone: c.phone || '', email: c.email || '', website: c.website || '',
          address: c.address || '', description: c.description || '',
        });
      });
    }
  }, [companyId]);

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = t('validationName');
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t('validationEmail');
    if (form.phone && !/^[\d\s+()-]{7,}$/.test(form.phone)) errs.phone = t('validationPhone');
    if (form.website && !/^https?:\/\/.+/.test(form.website)) errs.website = t('validationWebsite');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !workspaceId) return;
    setLoading(true);
    try {
      const data = {
        workspaceId, name: form.name.trim(),
        industry: form.industry || undefined, size: form.size || undefined,
        phone: form.phone || undefined, email: form.email || undefined,
        website: form.website || undefined, address: form.address || undefined,
        description: form.description || undefined, tags: [],
      };
      if (companyId) {
        await companyRepository.update(companyId, data);
        toast.success(t('updated'));
      } else {
        await companyRepository.create(data);
        toast.success(t('created'));
      }
      router.push('/companies');
    } catch (err) {
      toast.error('Xatolik: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const inp = "w-full h-9 px-3 rounded-md border bg-background text-sm";
  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1 md:col-span-2">
          <label className="text-sm font-medium">{t('name')} *</label>
          <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inp} />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">{t('industry')}</label>
          <input type="text" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className={inp} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">{t('size')}</label>
          <input type="text" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} placeholder="1-10, 11-50..." className={inp} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">{t('phone')}</label>
          <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inp} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">{t('email')}</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inp} />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-sm font-medium">{t('website')}</label>
          <input type="url" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://example.uz" className={inp} />
          {errors.website && <p className="text-xs text-destructive">{errors.website}</p>}
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-sm font-medium">{t('address')}</label>
          <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inp} />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-sm font-medium">{t('description')}</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="w-full px-3 py-2 rounded-md border bg-background text-sm" />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={loading}>{loading ? tc('loading') : tc('save')}</Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>{tc('cancel')}</Button>
      </div>
    </form>
  );
}
