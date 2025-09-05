import { User, Organization, Branch, Product, StockItem, Sale, SaleItem, AccountingEntry, Subscription, AuditLog, UserRole, PaymentMethod, PaymentStatus, AccountingType, SubscriptionPlan, SubscriptionStatus } from '@prisma/client'

export type {
  User,
  Organization,
  Branch,
  Product,
  StockItem,
  Sale,
  SaleItem,
  AccountingEntry,
  Subscription,
  AuditLog,
  UserRole,
  PaymentMethod,
  PaymentStatus,
  AccountingType,
  SubscriptionPlan,
  SubscriptionStatus,
}

export interface UserWithRelations extends User {
  organization: Organization
  branch?: Branch | null
}

export interface ProductWithStock extends Product {
  stockItems: StockItem[]
  totalStock: number
  lowStock: boolean
  expiringSoon: boolean
}

export interface SaleWithItems extends Sale {
  items: (SaleItem & {
    product: Product
  })[]
  user: User
  branch: Branch
}

export interface DashboardStats {
  totalSales: number
  totalRevenue: number
  totalProducts: number
  lowStockItems: number
  expiringItems: number
  todaySales: number
  todayRevenue: number
  monthlyRevenue: number
  monthlyGrowth: number
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string | string[]
    borderWidth?: number
    fill?: boolean
  }[]
}

export interface TableColumn<T = any> {
  key: keyof T
  label: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: T) => React.ReactNode
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  search?: string
  filters?: Record<string, any>
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface AuthUser {
  id: string
  email: string
  name: string
  role: UserRole
  organizationId: string
  branchId?: string
  isActive: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  organizationName: string
}

export interface ResetPasswordData {
  email: string
}

export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
}

export interface ProductFormData {
  name: string
  genericName?: string
  brand?: string
  barcode?: string
  category?: string
  unit: string
  unitPrice: number
  mrp: number
}

export interface StockItemFormData {
  productId: string
  batchNumber: string
  expiryDate: string
  quantity: number
  unitPrice: number
}

export interface SaleFormData {
  customerName?: string
  customerPhone?: string
  items: {
    productId: string
    quantity: number
    unitPrice: number
  }[]
  paymentMethod: PaymentMethod
  discount?: number
}

export interface AccountingEntryFormData {
  type: AccountingType
  category: string
  description: string
  amount: number
}

export interface UserFormData {
  name: string
  email: string
  role: UserRole
  branchId?: string
  isActive: boolean
}

export interface SettingsFormData {
  organizationName: string
  currency: string
  lowStockThreshold: number
  expiryAlertDays: number
  taxRate: number
  address?: string
  phone?: string
  email?: string
}

export interface NotificationData {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  timestamp: Date
  read: boolean
  actionUrl?: string
}

export interface AlertData {
  id: string
  type: 'low_stock' | 'expiry' | 'payment' | 'system'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  timestamp: Date
  acknowledged: boolean
  data?: Record<string, any>
}