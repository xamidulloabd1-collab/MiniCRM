import { db, type Company } from '@/lib/db';

export class CompanyRepository {
  async getAll(workspaceId: string): Promise<Company[]> {
    const list = await db.companies.where('workspaceId').equals(workspaceId).toArray();
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  async getById(id: number): Promise<Company | undefined> {
    return db.companies.get(id);
  }
  async create(data: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    return db.companies.add({ ...data, createdAt: new Date(), updatedAt: new Date() });
  }
  async update(id: number, changes: Partial<Company>): Promise<number> {
    return db.companies.update(id, { ...changes, updatedAt: new Date() });
  }
  async delete(id: number): Promise<void> {
    await db.companies.delete(id);
  }
}
export const companyRepository = new CompanyRepository();
