'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Package,
  AlertTriangle,
  Calendar,
  Filter
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { ProductWithStock } from '@/types'

interface DataTableProps {
  data: ProductWithStock[]
  onAdd?: () => void
  onEdit?: (product: ProductWithStock) => void
  onDelete?: (product: ProductWithStock) => void
}

export function InventoryDataTable({ data, onAdd, onEdit, onDelete }: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState<'all' | 'low_stock' | 'expiring'>('all')

  const filteredData = data.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.genericName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.barcode?.includes(searchTerm)

    const matchesFilter = 
      filter === 'all' ||
      (filter === 'low_stock' && item.lowStock) ||
      (filter === 'expiring' && item.expiringSoon)

    return matchesSearch && matchesFilter
  })

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Inventory</CardTitle>
          <Button onClick={onAdd} className="flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="all">All Products</option>
              <option value="low_stock">Low Stock</option>
              <option value="expiring">Expiring Soon</option>
            </select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Product</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Brand</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Category</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Stock</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Unit Price</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">MRP</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900">{product.name}</div>
                      {product.genericName && (
                        <div className="text-sm text-gray-500">{product.genericName}</div>
                      )}
                      {product.barcode && (
                        <div className="text-xs text-gray-400">Barcode: {product.barcode}</div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {product.brand || '-'}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {product.category || '-'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <Package className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm font-medium">
                        {product.totalStock} {product.unit}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {formatCurrency(product.unitPrice)}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {formatCurrency(product.mrp)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col space-y-1">
                      {product.lowStock && (
                        <Badge variant="destructive" className="text-xs">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Low Stock
                        </Badge>
                      )}
                      {product.expiringSoon && (
                        <Badge variant="outline" className="text-xs border-orange-200 text-orange-700">
                          <Calendar className="h-3 w-3 mr-1" />
                          Expiring Soon
                        </Badge>
                      )}
                      {!product.lowStock && !product.expiringSoon && (
                        <Badge variant="secondary" className="text-xs">
                          In Stock
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit?.(product)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete?.(product)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No products found matching your criteria.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}