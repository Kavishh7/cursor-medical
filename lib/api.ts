import { NextRequest, NextResponse } from 'next/server'
import { ZodSchema } from 'zod'
import { ApiResponse } from '@/types'
import { createAuditLog } from './auth'

export function createApiResponse<T>(
  data?: T,
  message?: string,
  pagination?: any
): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    pagination,
  }
}

export function createApiError(message: string, status = 400): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status }
  )
}

export function createApiSuccess<T>(
  data?: T,
  message?: string,
  pagination?: any
): NextResponse {
  return NextResponse.json(createApiResponse(data, message, pagination))
}

export async function validateRequest<T>(
  request: NextRequest,
  schema: ZodSchema<T>
): Promise<{ data: T; error?: NextResponse }> {
  try {
    const body = await request.json()
    const data = schema.parse(body)
    return { data }
  } catch (error: any) {
    return {
      data: {} as T,
      error: createApiError(
        error.errors?.[0]?.message || 'Invalid request data',
        400
      ),
    }
  }
}

export function withAuth(
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return async (request: NextRequest) => {
    try {
      const { getCurrentUser } = await import('./auth')
      const user = await getCurrentUser()
      
      if (!user) {
        return createApiError('Authentication required', 401)
      }

      return await handler(request, user)
    } catch (error: any) {
      return createApiError(error.message || 'Authentication failed', 401)
    }
  }
}

export function withRole(
  allowedRoles: string[],
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(async (request, user) => {
    if (!allowedRoles.includes(user.role)) {
      return createApiError('Insufficient permissions', 403)
    }
    return await handler(request, user)
  })
}

export function withOrganization(
  handler: (request: NextRequest, user: any, organizationId: string) => Promise<NextResponse>
) {
  return withAuth(async (request, user) => {
    const { searchParams } = new URL(request.url)
    const organizationId = searchParams.get('organizationId') || user.organizationId

    if (user.organizationId !== organizationId) {
      return createApiError('Access denied to organization', 403)
    }

    return await handler(request, user, organizationId)
  })
}

export function withAuditLog(
  action: string,
  entityType: string,
  handler: (request: NextRequest, user: any) => Promise<NextResponse>
) {
  return withAuth(async (request, user) => {
    const response = await handler(request, user)
    
    // Create audit log for successful operations
    if (response.status < 400) {
      const url = new URL(request.url)
      const entityId = url.pathname.split('/').pop() || 'unknown'
      
      await createAuditLog(
        action,
        entityType,
        entityId,
        null,
        null,
        user.id,
        user.organizationId,
        request
      )
    }

    return response
  })
}

export function paginate<T>(
  data: T[],
  page: number,
  limit: number
): { data: T[]; pagination: any } {
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedData = data.slice(startIndex, endIndex)

  return {
    data: paginatedData,
    pagination: {
      page,
      limit,
      total: data.length,
      totalPages: Math.ceil(data.length / limit),
    },
  }
}

export function sortData<T>(
  data: T[],
  sortBy: string,
  sortOrder: 'asc' | 'desc' = 'asc'
): T[] {
  return data.sort((a, b) => {
    const aValue = (a as any)[sortBy]
    const bValue = (b as any)[sortBy]

    if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
    if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
    return 0
  })
}

export function filterData<T>(
  data: T[],
  filters: Record<string, any>
): T[] {
  return data.filter(item => {
    return Object.entries(filters).every(([key, value]) => {
      if (value === undefined || value === null || value === '') return true
      
      const itemValue = (item as any)[key]
      if (typeof itemValue === 'string') {
        return itemValue.toLowerCase().includes(value.toLowerCase())
      }
      
      return itemValue === value
    })
  })
}

export function searchData<T>(
  data: T[],
  searchTerm: string,
  searchFields: string[]
): T[] {
  if (!searchTerm) return data

  const term = searchTerm.toLowerCase()
  return data.filter(item => {
    return searchFields.some(field => {
      const value = (item as any)[field]
      return value && value.toString().toLowerCase().includes(term)
    })
  })
}

export function generateIdempotencyKey(): string {
  return `idempotency_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function validateIdempotencyKey(key: string): boolean {
  return /^idempotency_\d+_[a-z0-9]+$/.test(key)
}