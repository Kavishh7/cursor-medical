import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withAuth, createApiSuccess, createApiError } from '@/lib/api'
import { productSchema } from '@/lib/validations'

export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const lowStock = searchParams.get('lowStock') === 'true'

    const where: any = {
      organizationId: user.organizationId,
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { genericName: { contains: search, mode: 'insensitive' } },
        { barcode: { contains: search } },
      ]
    }

    if (category) {
      where.category = category
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          stockItems: true,
        },
      }),
      prisma.product.count({ where }),
    ])

    // Calculate total stock and low stock status
    const productsWithStock = products.map(product => {
      const totalStock = product.stockItems.reduce((sum, item) => sum + item.quantity, 0)
      const lowStock = totalStock <= 10 // Default threshold
      const expiringSoon = product.stockItems.some(item => {
        const daysUntilExpiry = Math.ceil((item.expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
        return daysUntilExpiry <= 30
      })

      return {
        ...product,
        totalStock,
        lowStock,
        expiringSoon,
      }
    })

    // Filter by low stock if requested
    const filteredProducts = lowStock 
      ? productsWithStock.filter(p => p.lowStock)
      : productsWithStock

    return createApiSuccess(
      filteredProducts,
      'Products retrieved successfully',
      {
        page,
        limit,
        total: filteredProducts.length,
        totalPages: Math.ceil(total / limit),
      }
    )
  } catch (error: any) {
    console.error('Error fetching products:', error)
    return createApiError('Failed to fetch products', 500)
  }
})

export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    const body = await request.json()
    const data = productSchema.parse(body)

    const product = await prisma.product.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    })

    return createApiSuccess(product, 'Product created successfully')
  } catch (error: any) {
    console.error('Error creating product:', error)
    if (error.name === 'ZodError') {
      return createApiError('Invalid product data', 400)
    }
    return createApiError('Failed to create product', 500)
  }
})