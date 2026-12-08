'use client';
import { CustomerForm } from '@/components/customers/customer-form';
export default function NewCustomerPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Yangi mijoz</h1>
      <CustomerForm />
    </div>
  );
}
