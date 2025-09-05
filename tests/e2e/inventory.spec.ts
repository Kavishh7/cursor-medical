import { test, expect } from '@playwright/test'

test.describe('Inventory Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@medicare.com')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await page.goto('/inventory')
  })

  test('should display inventory table', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Inventory Management')
    await expect(page.locator('table')).toBeVisible()
  })

  test('should search products', async ({ page }) => {
    await page.fill('input[placeholder*="Search products"]', 'Paracetamol')
    await expect(page.locator('tbody tr')).toHaveCount(1)
  })

  test('should filter by low stock', async ({ page }) => {
    await page.selectOption('select', 'low_stock')
    // Should show only low stock items
    await expect(page.locator('tbody tr')).toHaveCount(1)
  })

  test('should open add product modal', async ({ page }) => {
    await page.click('text=Add Product')
    await expect(page.locator('[role="dialog"]')).toBeVisible()
  })
})