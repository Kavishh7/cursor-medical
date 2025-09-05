'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { InventoryDataTable } from '@/components/inventory/data-table'
import { ProductWithStock } from '@/types'

export default function InventoryPage() {
  const [products, setProducts] = useState<ProductWithStock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      try {
        // Mock data for now
        const mockProducts: ProductWithStock[] = [
          {
            id: '1',
            name: 'Paracetamol 500mg',
            genericName: 'Acetaminophen',
            brand: 'Tylenol',
            barcode: '1234567890123',
            category: 'Pain Relief',
            unit: 'tablets',
            unitPrice: 2.50,
            mrp: 3.00,
            organizationId: 'org-1',
            createdAt: new Date(),
            updatedAt: new Date(),
            stockItems: [],
            totalStock: 150,
            lowStock: false,
            expiringSoon: false,
          },
          {
            id: '2',
            name: 'Amoxicillin 250mg',
            genericName: 'Amoxicillin',
            brand: 'Amoxil',
            barcode: '1234567890124',
            category: 'Antibiotic',
            unit: 'capsules',
            unitPrice: 15.00,
            mrp: 18.00,
            organizationId: 'org-1',
            createdAt: new Date(),
            updatedAt: new Date(),
            stockItems: [],
            totalStock: 5,
            lowStock: true,
            expiringSoon: false,
          },
          {
            id: '3',
            name: 'Ibuprofen 400mg',
            genericName: 'Ibuprofen',
            brand: 'Advil',
            barcode: '1234567890125',
            category: 'Pain Relief',
            unit: 'tablets',
            unitPrice: 5.00,
            mrp: 6.00,
            organizationId: 'org-1',
            createdAt: new Date(),
            updatedAt: new Date(),
            stockItems: [],
            totalStock: 200,
            lowStock: false,
            expiringSoon: true,
          },
          {
            id: '4',
            name: 'Omeprazole 20mg',
            genericName: 'Omeprazole',
            brand: 'Prilosec',
            barcode: '1234567890126',
            category: 'Digestive',
            unit: 'capsules',
            unitPrice: 8.00,
            mrp: 10.00,
            organizationId: 'org-1',
            createdAt: new Date(),
            updatedAt: new Date(),
            stockItems: [],
            totalStock: 80,
            lowStock: false,
            expiringSoon: false,
          },
          {
            id: '5',
            name: 'Metformin 500mg',
            genericName: 'Metformin',
            brand: 'Glucophage',
            barcode: '1234567890127',
            category: 'Diabetes',
            unit: 'tablets',
            unitPrice: 12.00,
            mrp: 15.00,
            organizationId: 'org-1',
            createdAt: new Date(),
            updatedAt: new Date(),
            stockItems: [],
            totalStock: 120,
            lowStock: false,
            expiringSoon: false,
          },
        ]
        setProducts(mockProducts)
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleAdd = () => {
    // TODO: Open add product modal
    console.log('Add product')
  }

  const handleEdit = (product: ProductWithStock) => {
    // TODO: Open edit product modal
    console.log('Edit product:', product)
  }

  const handleDelete = (product: ProductWithStock) => {
    // TODO: Show delete confirmation
    console.log('Delete product:', product)
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600">Manage your pharmacy inventory and stock levels.</p>
        </div>

        {/* Data Table */}
        <InventoryDataTable
          data={products}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </MainLayout>
  )
}