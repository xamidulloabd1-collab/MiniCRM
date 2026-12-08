'use client';

import { useEffect, useState, useCallback } from 'react';
import { customerRepository } from '@/lib/repositories/customer-repository';
import { getOrCreateDefaultWorkspace, type Customer } from '@/lib/db';
import { CustomersTable } from '@/components/customers/customers-table';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const w = await getOrCreateDefaultWorkspace();
    const data = await customerRepository.getAll(w.id);
    setCustomers(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Mijozlar</h1>
      {loading ? <div className="h-64 bg-muted animate-pulse rounded-xl" /> : <CustomersTable customers={customers} onRefresh={load} />}
    </div>
  );
}
