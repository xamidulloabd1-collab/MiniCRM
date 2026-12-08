'use client';
import { use } from 'react';
import { CustomerForm } from '@/components/customers/customer-form';

export default function EditCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Mijozni tahrirlash</h1>
      <CustomerForm customerId={Number(id)} />
    </div>
  );
}
