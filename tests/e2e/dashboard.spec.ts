import { test, expect } from '@playwright/test'

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login')
    await page.fill('input[type="email"]', 'admin@medicare.com')
    await page.fill('input[type="password"]', 'password123')
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL('/dashboard')
  })

  test('should display dashboard with KPI cards', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Dashboard')
    await expect(page.locator('[data-testid="kpi-card"]')).toHaveCount(4)
  })

  test('should display charts', async ({ page }) => {
    await expect(page.locator('canvas')).toHaveCount(2) // Revenue and sales charts
  })

  test('should navigate to inventory page', async ({ page }) => {
    await page.click('text=Inventory')
    await expect(page).toHaveURL('/inventory')
  })

  test('should navigate to sales page', async ({ page }) => {
    await page.click('text=Sales')
    await expect(page).toHaveURL('/sales')
  })

  test('should display recent alerts', async ({ page }) => {
    await expect(page.locator('[data-testid="alert-card"]')).toBeVisible()
  })
})