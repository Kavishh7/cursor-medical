import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth, createApiSuccess, createApiError } from '@/lib/api'

export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)

    // Get today's sales
    const todaySales = await prisma.sale.findMany({
      where: {
        organizationId: user.organizationId,
        createdAt: {
          gte: today,
        },
      },
    })

    const todayRevenue = todaySales.reduce((sum, sale) => sum + Number(sale.total), 0)
    const todaySalesCount = todaySales.length

    // Get this month's sales
    const thisMonthSales = await prisma.sale.findMany({
      where: {
        organizationId: user.organizationId,
        createdAt: {
          gte: thisMonth,
        },
      },
    })

    const monthlyRevenue = thisMonthSales.reduce((sum, sale) => sum + Number(sale.total), 0)

    // Get last month's sales for growth calculation
    const lastMonthSales = await prisma.sale.findMany({
      where: {
        organizationId: user.organizationId,
        createdAt: {
          gte: lastMonth,
          lt: thisMonth,
        },
      },
    })

    const lastMonthRevenue = lastMonthSales.reduce((sum, sale) => sum + Number(sale.total), 0)
    const monthlyGrowth = lastMonthRevenue > 0 
      ? ((monthlyRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 
      : 0

    // Get total sales and revenue
    const totalSales = await prisma.sale.findMany({
      where: {
        organizationId: user.organizationId,
      },
    })

    const totalRevenue = totalSales.reduce((sum, sale) => sum + Number(sale.total), 0)
    const totalSalesCount = totalSales.length

    // Get product count
    const totalProducts = await prisma.product.count({
      where: {
        organizationId: user.organizationId,
      },
    })

    // Get low stock items
    const products = await prisma.product.findMany({
      where: {
        organizationId: user.organizationId,
      },
      include: {
        stockItems: true,
      },
    })

    const lowStockItems = products.filter(product => {
      const totalStock = product.stockItems.reduce((sum, item) => sum + item.quantity, 0)
      return totalStock <= 10
    }).length

    // Get expiring items
    const expiringItems = products.filter(product => {
      return product.stockItems.some(item => {
        const daysUntilExpiry = Math.ceil((item.expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        return daysUntilExpiry <= 30
      })
    }).length

    const stats = {
      totalSales: totalSalesCount,
      totalRevenue,
      totalProducts,
      lowStockItems,
      expiringItems,
      todaySales: todaySalesCount,
      todayRevenue,
      monthlyRevenue,
      monthlyGrowth: Math.round(monthlyGrowth * 100) / 100,
    }

    return createApiSuccess(stats, 'Dashboard stats retrieved successfully')
  } catch (error: any) {
    console.error('Error fetching dashboard stats:', error)
    return createApiError('Failed to fetch dashboard stats', 500)
  }
})