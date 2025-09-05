import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { AuthUser, UserRole } from '@/types'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-key')

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createToken(payload: AuthUser): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(JWT_SECRET)
}

export async function createRefreshToken(payload: { userId: string; organizationId: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as AuthUser
  } catch {
    return null
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth-token')?.value

    if (!token) return null

    return await verifyToken(token)
  } catch {
    return null
  }
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Authentication required')
  }
  return user
}

export async function requireRole(allowedRoles: UserRole[]): Promise<AuthUser> {
  const user = await requireAuth()
  if (!allowedRoles.includes(user.role)) {
    throw new Error('Insufficient permissions')
  }
  return user
}

export async function requireOrganizationAccess(organizationId: string): Promise<AuthUser> {
  const user = await requireAuth()
  if (user.organizationId !== organizationId) {
    throw new Error('Access denied to organization')
  }
  return user
}

export async function requireBranchAccess(branchId: string): Promise<AuthUser> {
  const user = await requireAuth()
  if (user.branchId && user.branchId !== branchId) {
    throw new Error('Access denied to branch')
  }
  return user
}

export function hasPermission(userRole: UserRole, requiredRole: UserRole): boolean {
  const roleHierarchy = {
    SUPER_ADMIN: 5,
    ADMIN: 4,
    MANAGER: 3,
    CASHIER: 2,
    VIEWER: 1,
  }
  
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole]
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser | null> {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        organization: true,
        branch: true,
      },
    })

    if (!user || !user.password || !user.isActive) {
      return null
    }

    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      return null
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    })

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      organizationId: user.organizationId,
      branchId: user.branchId,
      isActive: user.isActive,
    }
  } catch {
    return null
  }
}

export async function createAuditLog(
  action: string,
  entityType: string,
  entityId: string,
  oldValues: any = null,
  newValues: any = null,
  userId?: string,
  organizationId?: string,
  request?: NextRequest
) {
  try {
    await prisma.auditLog.create({
      data: {
        action,
        entityType,
        entityId,
        oldValues,
        newValues,
        userId,
        organizationId,
        ipAddress: request?.ip || request?.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request?.headers.get('user-agent') || 'unknown',
      },
    })
  } catch (error) {
    console.error('Failed to create audit log:', error)
  }
}