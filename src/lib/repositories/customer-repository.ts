import { db, type Customer } from '@/lib/db';

export class CustomerRepository {
  async getAll(workspaceId: string): Promise<Customer[]> {
    const list = await db.customers.where('workspaceId').equals(workspaceId).toArray();
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  async getById(id: number): Promise<Customer | undefined> {
    return db.customers.get(id);
  }
  async create(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    return db.customers.add({ ...data, createdAt: new Date(), updatedAt: new Date() });
  }
  async update(id: number, changes: Partial<Customer>): Promise<number> {
    return db.customers.update(id, { ...changes, updatedAt: new Date() });
  }
  async archive(id: number): Promise<number> {
    return db.customers.update(id, { status: 'archived', updatedAt: new Date() });
  }
}
export const customerRepository = new CustomerRepository();
