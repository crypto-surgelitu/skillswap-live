// Core multi-tenant types for B2B SaaS

export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  customDomain?: string;
  plan: SubscriptionPlan;
  status: 'active' | 'suspended' | 'cancelled';
  maxUsers: number;
  features: string[];
  branding: {
    logo?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export type SubscriptionPlan = 'starter' | 'professional' | 'enterprise';

export interface User {
  id: string;
  tenantId: string; // Multi-tenant isolation
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  departmentId?: string;
  isExpert: boolean;
  expertProfile?: ExpertProfile;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'manager' | 'expert' | 'employee';

export interface ExpertProfile {
  userId: string;
  skills: string[];
  hourlyRate?: number; // Internal billing rate
  availability: 'available' | 'busy' | 'offline';
  bio: string;
  specializations: string[];
  rating: number;
  totalSessions: number;
  languages: string[];
}

export interface Session {
  id: string;
  tenantId: string;
  expertId: string;
  clientId: string;
  departmentId?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  topic: string;
  description?: string;
  scheduledAt?: Date;
  startedAt?: Date;
  endedAt?: Date;
  duration: number; // in minutes
  cost: number; // calculated cost
  rating?: number;
  feedback?: string;
  recordingUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  tenantId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'past_due' | 'cancelled' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  trialEnd?: Date;
  billingEmail: string;
  paymentMethod?: string;
  monthlyPrice: number;
  usageThisMonth: {
    sessions: number;
    hours: number;
    activeUsers: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  tenantId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';
  periodStart: Date;
  periodEnd: Date;
  dueDate: Date;
  paidAt?: Date;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  createdAt: Date;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Department {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  managerId?: string;
  budget?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  tenantId: string;
  userId: string;
  type: 'session_request' | 'session_started' | 'session_ended' | 'new_message' | 'system';
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: Date;
}

export interface Analytics {
  tenantId: string;
  period: {
    start: Date;
    end: Date;
  };
  metrics: {
    totalSessions: number;
    totalHours: number;
    totalCost: number;
    activeUsers: number;
    activeExperts: number;
    averageSessionDuration: number;
    averageRating: number;
    topExperts: Array<{
      expertId: string;
      name: string;
      sessions: number;
      rating: number;
    }>;
    topDepartments: Array<{
      departmentId: string;
      name: string;
      sessions: number;
      cost: number;
    }>;
    hourlyDistribution: Record<number, number>;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface WebSocketMessage {
  type: 'session_update' | 'user_status' | 'notification' | 'chat_message';
  tenantId: string;
  payload: any;
}
