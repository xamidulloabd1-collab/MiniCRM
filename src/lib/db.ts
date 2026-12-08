import Dexie, { type Table } from 'dexie';

export interface Workspace {
  id: string;
  workspaceName: string;
  businessName: string;
  businessType?: string;
  defaultCurrency: string;
  timezone: string;
  defaultLanguage: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id?: number;
  workspaceId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  companyId?: string;
  jobTitle?: string;
  phone?: string;
  email?: string;
  address?: string;
  status: 'new' | 'active' | 'returning' | 'inactive' | 'archived';
  source?: string;
  segment?: string;
  tags: string[];
  responsibleEmployeeId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  lastInteractionAt?: Date;
}

export interface Company {
  id?: number;
  workspaceId: string;
  name: string;
  industry?: string;
  size?: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  description?: string;
  responsibleEmployeeId?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Lead {
  id?: number;
  workspaceId: string;
  leadName: string;
  contactName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'unqualified' | 'converted' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimatedValue?: number;
  currency: string;
  responsibleEmployeeId?: string;
  interestDescription?: string;
  nextFollowUpDate?: Date;
  tags: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  conversionDate?: Date;
  convertedCustomerId?: string;
  convertedDealId?: string;
}

export interface Pipeline {
  id: string;
  workspaceId: string;
  name: string;
  isDefault: boolean;
}

export interface PipelineStage {
  id: string;
  pipelineId: string;
  name: string;
  color: string;
  displayOrder: number;
  defaultProbability: number;
  stageType: 'open' | 'won' | 'lost';
  active: boolean;
}

export interface Deal {
  id?: number;
  workspaceId: string;
  dealTitle: string;
  customerId?: string;
  companyId?: string;
  sourceLeadId?: string;
  pipelineId: string;
  stageId: string;
  responsibleEmployeeId?: string;
  estimatedValue: number;
  currency: string;
  probability: number;
  expectedClosingDate?: Date;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'won' | 'lost' | 'archived';
  notes?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  closedAt?: Date;
  lostReason?: string;
  position: number;
}

export interface Product {
  id?: number;
  workspaceId: string;
  name: string;
  sku?: string;
  category?: string;
  description?: string;
  sellingPrice: number;
  costPrice?: number;
  currency: string;
  unit?: string;
  availableQuantity?: number;
  status: 'active' | 'archived';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  id?: number;
  workspaceId: string;
  name: string;
  code?: string;
  category?: string;
  description?: string;
  pricingType: 'fixed' | 'hourly' | 'daily' | 'per_unit' | 'custom';
  basePrice: number;
  currency: string;
  estimatedDuration?: number;
  available: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id?: number;
  orderId: number;
  itemType: 'product' | 'service' | 'custom';
  itemId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id?: number;
  workspaceId: string;
  orderNumber: string;
  customerId?: string;
  companyId?: string;
  sourceDealId?: string;
  responsibleEmployeeId?: string;
  currency: string;
  subtotal: number;
  discountAmount: number;
  discountPercent: number;
  taxAmount: number;
  additionalCharges: number;
  grandTotal: number;
  status: 'draft' | 'confirmed' | 'in_progress' | 'ready' | 'completed' | 'cancelled';
  paymentStatus: 'unpaid' | 'partially_paid' | 'paid' | 'refunded' | 'partially_refunded';
  orderDate: Date;
  expectedCompletionDate?: Date;
  completedDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentRecord {
  id?: number;
  orderId: number;
  customerId?: string;
  amount: number;
  currency: string;
  method: 'cash' | 'bank_card' | 'bank_transfer' | 'other';
  paymentDate: Date;
  reference?: string;
  notes?: string;
  recordType: 'payment' | 'refund';
  createdAt: Date;
}

export interface Task {
  id?: number;
  workspaceId: string;
  title: string;
  description?: string;
  taskType: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  responsibleEmployeeId?: string;
  customerId?: string;
  dealId?: number;
  orderId?: number;
  leadId?: number;
  startDate?: Date;
  dueDate?: Date;
  completedAt?: Date;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Employee {
  id?: number;
  workspaceId: string;
  displayName: string;
  jobTitle?: string;
  departmentId?: string;
  workEmail?: string;
  workPhone?: string;
  role: string;
  status: 'active' | 'inactive' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface Department {
  id?: number;
  workspaceId: string;
  name: string;
  description?: string;
  color?: string;
  managerId?: string;
  active: boolean;
}

export interface CommunicationEntry {
  id?: number;
  workspaceId: string;
  customerId?: string;
  companyId?: string;
  leadId?: number;
  dealId?: number;
  responsibleEmployeeId?: string;
  type: string;
  subject?: string;
  summary?: string;
  outcome?: string;
  duration?: number;
  interactionAt: Date;
  nextFollowUpDate?: Date;
  createdAt: Date;
}

export interface Tag {
  id?: number;
  workspaceId: string;
  name: string;
  color: string;
  description?: string;
  entityType: string;
  createdAt: Date;
}

export interface SavedView {
  id?: number;
  workspaceId: string;
  entityType: string;
  name: string;
  filters: string;
  createdAt: Date;
}

export interface ActivityRecord {
  id?: number;
  workspaceId: string;
  entityType: string;
  entityId: string;
  actionType: string;
  actorId?: string;
  summary: string;
  metadata?: string;
  timestamp: Date;
}

export interface NotificationRecord {
  id?: number;
  workspaceId: string;
  type: string;
  title: string;
  message: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
  read: boolean;
  createdAt: Date;
}

class MiniCRMDatabase extends Dexie {
  workspaces!: Table<Workspace>;
  customers!: Table<Customer>;
  companies!: Table<Company>;
  leads!: Table<Lead>;
  pipelines!: Table<Pipeline>;
  pipelineStages!: Table<PipelineStage>;
  deals!: Table<Deal>;
  products!: Table<Product>;
  services!: Table<Service>;
  orders!: Table<Order>;
  orderItems!: Table<OrderItem>;
  payments!: Table<PaymentRecord>;
  tasks!: Table<Task>;
  employees!: Table<Employee>;
  departments!: Table<Department>;
  communications!: Table<CommunicationEntry>;
  tags!: Table<Tag>;
  savedViews!: Table<SavedView>;
  activity!: Table<ActivityRecord>;
  notifications!: Table<NotificationRecord>;

  constructor() {
    super('MiniCRMDB');
    this.version(1).stores({
      workspaces: 'id, workspaceName, businessName',
      customers: '++id, workspaceId, displayName, email, phone, status, companyId, responsibleEmployeeId, createdAt',
      companies: '++id, workspaceId, name, industry, createdAt',
      leads: '++id, workspaceId, leadName, status, priority, source, responsibleEmployeeId, createdAt',
      pipelines: 'id, workspaceId, name',
      pipelineStages: 'id, pipelineId, displayOrder, stageType',
      deals: '++id, workspaceId, dealTitle, customerId, companyId, pipelineId, stageId, status, responsibleEmployeeId, createdAt',
      products: '++id, workspaceId, name, sku, category, status',
      services: '++id, workspaceId, name, code, category, available',
      orders: '++id, workspaceId, orderNumber, customerId, companyId, status, paymentStatus, orderDate, createdAt',
      orderItems: '++id, orderId, itemType, itemId',
      payments: '++id, orderId, customerId, recordType, paymentDate',
      tasks: '++id, workspaceId, title, status, priority, responsibleEmployeeId, dueDate, customerId, dealId, createdAt',
      employees: '++id, workspaceId, displayName, departmentId, status',
      departments: '++id, workspaceId, name, active',
      communications: '++id, workspaceId, customerId, companyId, leadId, dealId, type, interactionAt',
      tags: '++id, workspaceId, name, entityType',
      savedViews: '++id, workspaceId, entityType, name',
      activity: '++id, workspaceId, entityType, entityId, actionType, timestamp',
      notifications: '++id, workspaceId, type, read, createdAt',
    });
  }
}

export const db = new MiniCRMDatabase();

export async function getOrCreateDefaultWorkspace(): Promise<Workspace> {
  const existing = await db.workspaces.toCollection().first();
  if (existing) return existing;

  const workspace: Workspace = {
    id: crypto.randomUUID(),
    workspaceName: 'Mening ish maydonim',
    businessName: 'MiniCRM Biznes',
    businessType: 'other',
    defaultCurrency: 'UZS',
    timezone: 'Asia/Tashkent',
    defaultLanguage: 'uz',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  await db.workspaces.add(workspace);

  // Default pipeline va bosqichlar
  const pipelineId = crypto.randomUUID();
  await db.pipelines.add({
    id: pipelineId,
    workspaceId: workspace.id,
    name: 'Asosiy sotuv voronkasi',
    isDefault: true,
  });

  const stages: PipelineStage[] = [
    { id: crypto.randomUUID(), pipelineId, name: 'Yangi imkoniyat', color: '#2563EB', displayOrder: 1, defaultProbability: 10, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Birinchi aloqa', color: '#4F46E5', displayOrder: 2, defaultProbability: 20, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Saralash', color: '#06B6D4', displayOrder: 3, defaultProbability: 40, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Taklif yuborildi', color: '#10B981', displayOrder: 4, defaultProbability: 60, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Muzokara', color: '#F59E0B', displayOrder: 5, defaultProbability: 75, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Qaror kutilmoqda', color: '#8B5CF6', displayOrder: 6, defaultProbability: 85, stageType: 'open', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Muvaffaqiyatli', color: '#10B981', displayOrder: 7, defaultProbability: 100, stageType: 'won', active: true },
    { id: crypto.randomUUID(), pipelineId, name: 'Yo\'qotilgan', color: '#EF4444', displayOrder: 8, defaultProbability: 0, stageType: 'lost', active: true },
  ];
  await db.pipelineStages.bulkAdd(stages);

  return workspace;
}
