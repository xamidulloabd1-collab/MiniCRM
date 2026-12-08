'use client';

import { useState, useEffect } from 'react';
import { useRouter } from '@/i18n/navigation';
import { customerRepository } from '@/lib/repositories/customer-repository';
import { getOrCreateDefaultWorkspace, type Customer } from '@/lib/db';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function CustomerForm({ customerId }: { customerId?: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    firstName: '', lastName: '', jobTitle: '', phone: '', email: '',
    address: '', status: 'new' as Customer['status'], source: '', notes: '',
  });

  useEffect(() => {
    getOrCreateDefaultWorkspace().then((w) => setWorkspaceId(w.id));
    if (customerId) {
      customerRepository.getById(customerId).then((c) => {
        if (c) setForm({
          firstName: c.firstName, lastName: c.lastName, jobTitle: c.jobTitle || '',
          phone: c.phone || '', email: c.email || '', address: c.address || '',
          status: c.status, source: c.source || '', notes: c.notes || '',
        });
      });
    }
  }, [customerId]);

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = 'Ism majburiy';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Email noto\'g\'ri';
    if (form.phone && !/^[\d\s+()-]{7,}$/.test(form.phone)) errs.phone = 'Telefon noto\'g\'ri';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !workspaceId) return;
    setLoading(true);
    try {
      const displayName = `${form.firstName} ${form.lastName}`.trim();
      const data = {
        workspaceId, firstName: form.firstName.trim(), lastName: form.lastName.trim(), displayName,
        jobTitle: form.jobTitle || undefined, phone: form.phone || undefined,
        email: form.email || undefined, address: form.address || undefined,
        status: form.status, source: form.source || undefined, notes: form.notes || undefined, tags: [],
      };
      if (customerId) {
        await customerRepository.update(customerId, data);
        toast.success('Mijoz yangilandi');
      } else {
        await customerRepository.create(data);
        toast.success('Mijoz yaratildi');
      }
      router.push('/customers');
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
        <div className="space-y-1">
          <label className="text-sm font-medium">Ism *</label>
          <input type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={inp} />
          {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Familiya</label>
          <input type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className={inp} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Telefon</label>
          <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+998 90 123 45 67" className={inp} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="example@mail.uz" className={inp} />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Lavozim</label>
          <input type="text" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className={inp} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Manzil</label>
          <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inp} />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Holat</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Customer['status'] })} className={inp}>
            <option value="new">Yangi</option>
            <option value="active">Faol</option>
            <option value="returning">Qaytgan</option>
            <option value="inactive">Nofaol</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Manba</label>
          <input type="text" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Instagram, Telegram..." className={inp} />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-sm font-medium">Izohlar</label>
        <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={4} className="w-full px-3 py-2 rounded-md border bg-background text-sm" />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={loading}>{loading ? 'Saqlanmoqda...' : 'Saqlash'}</Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>Bekor qilish</Button>
      </div>
    </form>
  );
}
