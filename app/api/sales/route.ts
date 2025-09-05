import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth, createApiSuccess, createApiError } from '@/lib/api'
import { saleSchema } from '@/lib/validations'
import { generateInvoiceNumber } from '@/lib/utils'

export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')

    const where: any = {
      organizationId: user.organizationId,
    }

    if (dateFrom && dateTo) {
      where.createdAt = {
        gte: new Date(dateFrom),
        lte: new Date(dateTo),
      }
    }

    const [sales, total] = await Promise.all([
      prisma.sale.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            include: {
              product: true,
            },
          },
          user: true,
          branch: true,
        },
      }),
      prisma.sale.count({ where }),
    ])

    return createApiSuccess(
      sales,
      'Sales retrieved successfully',
      {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      }
    )
  } catch (error: any) {
    console.error('Error fetching sales:', error)
    return createApiError('Failed to fetch sales', 500)
  }
})

export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    const body = await request.json()
    const data = saleSchema.parse(body)

    // Calculate totals
    const subtotal = data.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)
    const tax = subtotal * 0.18 // 18% GST
    const total = subtotal + tax - (data.discount || 0)

    // Create sale with items in a transaction
    const sale = await prisma.$transaction(async (tx) => {
      // Create the sale
      const newSale = await tx.sale.create({
        data: {
          invoiceNumber: generateInvoiceNumber(),
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          subtotal,
          tax,
          discount: data.discount || 0,
          total,
          paymentMethod: data.paymentMethod,
          paymentStatus: 'COMPLETED',
          organizationId: user.organizationId,
          branchId: user.branchId || 'default-branch',
          userId: user.id,
        },
      })

      // Create sale items and update stock
      for (const item of data.items) {
        // Create sale item
        await tx.saleItem.create({
          data: {
            saleId: newSale.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.quantity * item.unitPrice,
          },
        })

        // Update stock (find and update the oldest stock first - FIFO)
        const stockItems = await tx.stockItem.findMany({
          where: { productId: item.productId },
          orderBy: { expiryDate: 'asc' },
        })

        let remainingQuantity = item.quantity
        for (const stockItem of stockItems) {
          if (remainingQuantity <= 0) break

          const deductQuantity = Math.min(remainingQuantity, stockItem.quantity)
          await tx.stockItem.update({
            where: { id: stockItem.id },
            data: {
              quantity: stockItem.quantity - deductQuantity,
            },
          })

          remainingQuantity -= deductQuantity
        }

        if (remainingQuantity > 0) {
          throw new Error(`Insufficient stock for product ${item.productId}`)
        }
      }

      return newSale
    })

    return createApiSuccess(sale, 'Sale completed successfully')
  } catch (error: any) {
    console.error('Error creating sale:', error)
    if (error.message.includes('Insufficient stock')) {
      return createApiError(error.message, 400)
    }
    if (error.name === 'ZodError') {
      return createApiError('Invalid sale data', 400)
    }
    return createApiError('Failed to create sale', 500)
  }
})