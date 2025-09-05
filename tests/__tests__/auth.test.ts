import { hashPassword, verifyPassword, hasPermission } from '@/lib/auth'
import { UserRole } from '@/types'

describe('Auth Utils', () => {
  describe('hashPassword', () => {
    it('should hash password correctly', async () => {
      const password = 'testpassword123'
      const hashed = await hashPassword(password)
      
      expect(hashed).toBeDefined()
      expect(hashed).not.toBe(password)
      expect(hashed.length).toBeGreaterThan(0)
    })
  })

  describe('verifyPassword', () => {
    it('should verify correct password', async () => {
      const password = 'testpassword123'
      const hashed = await hashPassword(password)
      
      const isValid = await verifyPassword(password, hashed)
      expect(isValid).toBe(true)
    })

    it('should reject incorrect password', async () => {
      const password = 'testpassword123'
      const wrongPassword = 'wrongpassword'
      const hashed = await hashPassword(password)
      
      const isValid = await verifyPassword(wrongPassword, hashed)
      expect(isValid).toBe(false)
    })
  })

  describe('hasPermission', () => {
    it('should allow higher role to access lower role resources', () => {
      expect(hasPermission(UserRole.SUPER_ADMIN, UserRole.CASHIER)).toBe(true)
      expect(hasPermission(UserRole.ADMIN, UserRole.MANAGER)).toBe(true)
      expect(hasPermission(UserRole.MANAGER, UserRole.CASHIER)).toBe(true)
    })

    it('should deny lower role to access higher role resources', () => {
      expect(hasPermission(UserRole.CASHIER, UserRole.ADMIN)).toBe(false)
      expect(hasPermission(UserRole.MANAGER, UserRole.SUPER_ADMIN)).toBe(false)
      expect(hasPermission(UserRole.VIEWER, UserRole.CASHIER)).toBe(false)
    })

    it('should allow same role to access same role resources', () => {
      expect(hasPermission(UserRole.CASHIER, UserRole.CASHIER)).toBe(true)
      expect(hasPermission(UserRole.ADMIN, UserRole.ADMIN)).toBe(true)
    })
  })
})