import { z } from 'zod'
import { UserRole, PaymentMethod, AccountingType } from '@/types'

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  organizationName: z.string().min(2, 'Organization name must be at least 2 characters'),
})

export const resetPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
})

// Product schemas
export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  genericName: z.string().optional(),
  brand: z.string().optional(),
  barcode: z.string().optional(),
  category: z.string().optional(),
  unit: z.string().min(1, 'Unit is required'),
  unitPrice: z.number().min(0, 'Unit price must be non-negative'),
  mrp: z.number().min(0, 'MRP must be non-negative'),
})

export const stockItemSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  batchNumber: z.string().min(1, 'Batch number is required'),
  expiryDate: z.string().min(1, 'Expiry date is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  unitPrice: z.number().min(0, 'Unit price must be non-negative'),
})

// Sale schemas
export const saleItemSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  unitPrice: z.number().min(0, 'Unit price must be non-negative'),
})

export const saleSchema = z.object({
  customerName: z.string().optional(),
  customerPhone: z.string().optional(),
  items: z.array(saleItemSchema).min(1, 'At least one item is required'),
  paymentMethod: z.nativeEnum(PaymentMethod),
  discount: z.number().min(0).optional(),
})

// Accounting schemas
export const accountingEntrySchema = z.object({
  type: z.nativeEnum(AccountingType),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(1, 'Description is required'),
  amount: z.number().min(0.01, 'Amount must be greater than 0'),
})

// User schemas
export const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  role: z.nativeEnum(UserRole),
  branchId: z.string().optional(),
  isActive: z.boolean().default(true),
})

export const inviteUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  role: z.nativeEnum(UserRole),
  branchId: z.string().optional(),
})

// Settings schemas
export const settingsSchema = z.object({
  organizationName: z.string().min(1, 'Organization name is required'),
  currency: z.string().min(3, 'Currency code must be at least 3 characters'),
  lowStockThreshold: z.number().min(1, 'Low stock threshold must be at least 1'),
  expiryAlertDays: z.number().min(1, 'Expiry alert days must be at least 1'),
  taxRate: z.number().min(0).max(100, 'Tax rate must be between 0 and 100'),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email('Invalid email address').optional(),
})

// Pagination schemas
export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  search: z.string().optional(),
})

// Filter schemas
export const productFiltersSchema = z.object({
  category: z.string().optional(),
  brand: z.string().optional(),
  lowStock: z.boolean().optional(),
  expiringSoon: z.boolean().optional(),
})

export const saleFiltersSchema = z.object({
  paymentMethod: z.nativeEnum(PaymentMethod).optional(),
  paymentStatus: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
})

export const accountingFiltersSchema = z.object({
  type: z.nativeEnum(AccountingType).optional(),
  category: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
})

// Barcode schema
export const barcodeSchema = z.object({
  barcode: z.string().min(1, 'Barcode is required'),
})

// Notification schemas
export const notificationSchema = z.object({
  type: z.enum(['info', 'warning', 'error', 'success']),
  title: z.string().min(1, 'Title is required'),
  message: z.string().min(1, 'Message is required'),
  actionUrl: z.string().optional(),
})

// Alert schemas
export const alertSchema = z.object({
  type: z.enum(['low_stock', 'expiry', 'payment', 'system']),
  severity: z.enum(['low', 'medium', 'high', 'critical']),
  title: z.string().min(1, 'Title is required'),
  message: z.string().min(1, 'Message is required'),
  data: z.record(z.any()).optional(),
})

// Export all schemas
export const schemas = {
  auth: {
    login: loginSchema,
    register: registerSchema,
    resetPassword: resetPasswordSchema,
    changePassword: changePasswordSchema,
  },
  product: {
    product: productSchema,
    stockItem: stockItemSchema,
    filters: productFiltersSchema,
  },
  sale: {
    sale: saleSchema,
    saleItem: saleItemSchema,
    filters: saleFiltersSchema,
  },
  accounting: {
    entry: accountingEntrySchema,
    filters: accountingFiltersSchema,
  },
  user: {
    user: userSchema,
    invite: inviteUserSchema,
  },
  settings: {
    settings: settingsSchema,
  },
  common: {
    pagination: paginationSchema,
    barcode: barcodeSchema,
    notification: notificationSchema,
    alert: alertSchema,
  },
}