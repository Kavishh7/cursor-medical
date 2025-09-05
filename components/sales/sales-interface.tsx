'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote,
  Smartphone,
  Printer,
  ShoppingCart
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Product, PaymentMethod } from '@/types'

interface CartItem {
  product: Product
  quantity: number
  unitPrice: number
  total: number
}

interface SalesInterfaceProps {
  onCompleteSale?: (sale: any) => void
}

export function SalesInterface({ onCompleteSale }: SalesInterfaceProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH')
  const [discount, setDiscount] = useState(0)

  // Mock products for search
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      brand: 'Tylenol',
      barcode: '1234567890123',
      category: 'Pain Relief',
      unit: 'tablets',
      unitPrice: 2.50,
      mrp: 3.00,
      organizationId: 'org-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      brand: 'Amoxil',
      barcode: '1234567890124',
      category: 'Antibiotic',
      unit: 'capsules',
      unitPrice: 15.00,
      mrp: 18.00,
      organizationId: 'org-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ])

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.barcode?.includes(searchQuery)
  )

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.product.id === product.id)
    if (existingItem) {
      updateQuantity(product.id, existingItem.quantity + 1)
    } else {
      setCart([...cart, {
        product,
        quantity: 1,
        unitPrice: product.unitPrice,
        total: product.unitPrice
      }])
    }
    setSearchQuery('')
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(cart.map(item => 
      item.product.id === productId 
        ? { ...item, quantity, total: item.unitPrice * quantity }
        : item
    ))
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0)
  const tax = subtotal * 0.18 // 18% GST
  const total = subtotal + tax - discount

  const handleCompleteSale = () => {
    if (cart.length === 0) return

    const sale = {
      customerName: customerName || undefined,
      customerPhone: customerPhone || undefined,
      items: cart.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
      paymentMethod,
      discount,
      subtotal,
      tax,
      total,
    }

    onCompleteSale?.(sale)
    
    // Reset form
    setCart([])
    setCustomerName('')
    setCustomerPhone('')
    setDiscount(0)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Product Search */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Product Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="search">Search by name, brand, or barcode</Label>
                <Input
                  id="search"
                  placeholder="Scan barcode or type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => addToCart(product)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-sm">{product.name}</h4>
                        <p className="text-xs text-gray-500">{product.brand}</p>
                        <p className="text-xs text-gray-400">{product.barcode}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">{formatCurrency(product.unitPrice)}</p>
                        <p className="text-xs text-gray-500">MRP: {formatCurrency(product.mrp)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cart */}
      <div className="space-y-4">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Cart ({cart.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col h-full">
            <div className="flex-1 space-y-3 overflow-y-auto">
              {cart.map(item => (
                <div key={item.product.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.product.name}</h4>
                      <p className="text-xs text-gray-500">{item.product.brand}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">
                        {formatCurrency(item.total)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {cart.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No items in cart</p>
                  <p className="text-sm">Search and add products to get started</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Summary */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Customer Info */}
            <div className="space-y-3">
              <div>
                <Label htmlFor="customerName">Customer Name (Optional)</Label>
                <Input
                  id="customerName"
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="customerPhone">Phone (Optional)</Label>
                <Input
                  id="customerPhone"
                  placeholder="Enter phone number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <Label>Payment Method</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Button
                  variant={paymentMethod === 'CASH' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPaymentMethod('CASH')}
                >
                  <Banknote className="h-4 w-4 mr-1" />
                  Cash
                </Button>
                <Button
                  variant={paymentMethod === 'CARD' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPaymentMethod('CARD')}
                >
                  <CreditCard className="h-4 w-4 mr-1" />
                  Card
                </Button>
                <Button
                  variant={paymentMethod === 'UPI' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPaymentMethod('UPI')}
                >
                  <Smartphone className="h-4 w-4 mr-1" />
                  UPI
                </Button>
                <Button
                  variant={paymentMethod === 'NET_BANKING' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPaymentMethod('NET_BANKING')}
                >
                  <Banknote className="h-4 w-4 mr-1" />
                  Net Banking
                </Button>
              </div>
            </div>

            {/* Discount */}
            <div>
              <Label htmlFor="discount">Discount (₹)</Label>
              <Input
                id="discount"
                type="number"
                placeholder="0"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
              />
            </div>

            {/* Summary */}
            <div className="space-y-2 pt-4 border-t">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (18%):</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount:</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                <span>Total:</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            {/* Complete Sale Button */}
            <Button
              className="w-full"
              size="lg"
              onClick={handleCompleteSale}
              disabled={cart.length === 0}
            >
              <Printer className="h-4 w-4 mr-2" />
              Complete Sale & Print Receipt
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}