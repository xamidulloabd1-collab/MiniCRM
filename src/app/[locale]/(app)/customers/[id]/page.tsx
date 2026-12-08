'use client';

import { useEffect, useState, use } from 'react';
import { customerRepository } from '@/lib/repositories/customer-repository';
import type { Customer } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { Pencil, Phone, Mail, MapPin } from 'lucide-react';

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    customerRepository.getById(Number(id)).then((c) => { setCustomer(c ?? null); setLoading(false); });
  }, [id]);

  if (loading) return <div className="p-6"><div className="h-64 bg-muted animate-pulse rounded-xl" /></div>;
  if (!customer) return <div className="p-6">Mijoz topilmadi</div>;

  const initials = `${customer.firstName[0] || ''}${customer.lastName[0] || ''}`.toUpperCase();

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">{initials}</div>
          <div>
            <h1 className="text-2xl font-semibold">{customer.displayName}</h1>
            <p className="text-sm text-muted-foreground">{customer.jobTitle || 'Mijoz'} • <span className="capitalize">{customer.status}</span></p>
          </div>
        </div>
        <Link href={`/customers/${customer.id}/edit`}>
          <Button variant="outline" size="sm"><Pencil className="h-4 w-4 mr-1" /> Tahrirlash</Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-card p-4 space-y-3">
          <h3 className="font-medium">Aloqa ma'lumotlari</h3>
          <div className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-muted-foreground" /><span>{customer.phone || '—'}</span></div>
          <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-muted-foreground" /><span>{customer.email || '—'}</span></div>
          <div className="flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-muted-foreground" /><span>{customer.address || '—'}</span></div>
        </div>
        <div className="rounded-xl border bg-card p-4 space-y-3">
          <h3 className="font-medium">Qo'shimcha</h3>
          <div className="text-sm"><span className="text-muted-foreground">Manba:</span> <span>{customer.source || '—'}</span></div>
          <div className="text-sm"><span className="text-muted-foreground">Yaratilgan:</span> <span>{new Date(customer.createdAt).toLocaleDateString()}</span></div>
          {customer.notes && <div className="text-sm"><span className="text-muted-foreground">Izoh:</span><p className="mt-1">{customer.notes}</p></div>}
        </div>
      </div>
    </div>
  );
}
