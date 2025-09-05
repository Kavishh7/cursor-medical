import { formatCurrency, formatDate, generateInvoiceNumber } from '@/lib/utils'

describe('Utils', () => {
  describe('formatCurrency', () => {
    it('should format currency correctly', () => {
      expect(formatCurrency(100)).toBe('₹100.00')
      expect(formatCurrency(1234.56)).toBe('₹1,234.56')
      expect(formatCurrency(0)).toBe('₹0.00')
    })

    it('should format currency with different currency codes', () => {
      expect(formatCurrency(100, 'USD')).toBe('$100.00')
      expect(formatCurrency(100, 'EUR')).toBe('€100.00')
    })
  })

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15T10:30:00Z')
      expect(formatDate(date)).toBe('15 Jan 2024')
    })

    it('should format date string correctly', () => {
      expect(formatDate('2024-01-15T10:30:00Z')).toBe('15 Jan 2024')
    })
  })

  describe('generateInvoiceNumber', () => {
    it('should generate invoice number with correct format', () => {
      const invoiceNumber = generateInvoiceNumber()
      expect(invoiceNumber).toMatch(/^INV-\d{6}\d{3}$/)
    })

    it('should generate unique invoice numbers', () => {
      const invoice1 = generateInvoiceNumber()
      const invoice2 = generateInvoiceNumber()
      expect(invoice1).not.toBe(invoice2)
    })
  })
})