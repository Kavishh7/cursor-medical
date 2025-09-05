import { test, expect } from '@playwright/test'

test.describe('Point of Sale', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@medicare.com')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await page.goto('/sales')
  })

  test('should display sales interface', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Point of Sale')
    await expect(page.locator('[data-testid="product-search"]')).toBeVisible()
    await expect(page.locator('[data-testid="cart"]')).toBeVisible()
    await expect(page.locator('[data-testid="payment-summary"]')).toBeVisible()
  })

  test('should search and add products to cart', async ({ page }) => {
    // Search for a product
    await page.fill('input[placeholder*="Search"]', 'Paracetamol')
    
    // Click on the first product
    await page.click('text=Paracetamol 500mg')
    
    // Should add to cart
    await expect(page.locator('[data-testid="cart"]')).toContainText('Paracetamol')
  })

  test('should update product quantity in cart', async ({ page }) => {
    // Add product to cart
    await page.fill('input[placeholder*="Search"]', 'Paracetamol')
    await page.click('text=Paracetamol 500mg')
    
    // Increase quantity
    await page.click('[data-testid="increase-quantity"]')
    await expect(page.locator('[data-testid="quantity"]')).toContainText('2')
  })

  test('should complete a sale', async ({ page }) => {
    // Add product to cart
    await page.fill('input[placeholder*="Search"]', 'Paracetamol')
    await page.click('text=Paracetamol 500mg')
    
    // Fill customer info
    await page.fill('input[placeholder*="Customer Name"]', 'John Doe')
    
    // Complete sale
    await page.click('text=Complete Sale')
    
    // Should show success message
    await expect(page.locator('[role="alert"]')).toContainText('Sale completed')
  })
})