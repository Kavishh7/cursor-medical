'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  AlertTriangle, 
  Calendar, 
  Package, 
  Eye, 
  X,
  Clock
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Alert {
  id: string
  type: 'low_stock' | 'expiry'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  productName: string
  productId: string
  currentStock?: number
  expiryDate?: string
  acknowledged: boolean
  createdAt: string
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchAlerts = async () => {
      try {
        // Mock data
        const mockAlerts: Alert[] = [
          {
            id: '1',
            type: 'low_stock',
            severity: 'high',
            title: 'Low Stock Alert',
            message: 'Paracetamol 500mg is running low',
            productName: 'Paracetamol 500mg',
            productId: '1',
            currentStock: 5,
            acknowledged: false,
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            type: 'expiry',
            severity: 'medium',
            title: 'Expiry Alert',
            message: 'Amoxicillin 250mg expires soon',
            productName: 'Amoxicillin 250mg',
            productId: '2',
            expiryDate: '2024-02-15',
            acknowledged: false,
            createdAt: new Date().toISOString(),
          },
          {
            id: '3',
            type: 'low_stock',
            severity: 'critical',
            title: 'Critical Stock Alert',
            message: 'Ibuprofen 400mg is out of stock',
            productName: 'Ibuprofen 400mg',
            productId: '3',
            currentStock: 0,
            acknowledged: false,
            createdAt: new Date().toISOString(),
          },
        ]
        setAlerts(mockAlerts)
      } catch (error) {
        console.error('Failed to fetch alerts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()
  }, [])

  const lowStockAlerts = alerts.filter(alert => alert.type === 'low_stock')
  const expiryAlerts = alerts.filter(alert => alert.type === 'expiry')

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId 
        ? { ...alert, acknowledged: true }
        : alert
    ))
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive'
      case 'high': return 'destructive'
      case 'medium': return 'outline'
      case 'low': return 'secondary'
      default: return 'secondary'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴'
      case 'high': return '🟠'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Stock Alerts</h1>
          <p className="text-gray-600">Monitor low stock and expiry alerts for your inventory.</p>
        </div>

        {/* Alerts Tabs */}
        <Tabs defaultValue="low-stock" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="low-stock" className="flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Low Stock ({lowStockAlerts.length})
            </TabsTrigger>
            <TabsTrigger value="expiry" className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Expiry Soon ({expiryAlerts.length})
            </TabsTrigger>
          </TabsList>

          {/* Low Stock Alerts */}
          <TabsContent value="low-stock" className="space-y-4">
            {lowStockAlerts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Low Stock Alerts</h3>
                  <p className="text-gray-500">All your products are well stocked.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {lowStockAlerts.map((alert) => (
                  <Card key={alert.id} className={`${alert.acknowledged ? 'opacity-60' : ''} ${alert.severity === 'critical' ? 'border-red-200 bg-red-50' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="text-2xl">{getSeverityIcon(alert.severity)}</div>
                          <div>
                            <CardTitle className="text-lg">{alert.title}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                          {alert.currentStock !== undefined && (
                            <Badge variant="outline">
                              {alert.currentStock} units left
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Package className="h-4 w-4 mr-1" />
                            {alert.productName}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {formatDate(alert.createdAt)}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Product
                          </Button>
                          {!alert.acknowledged && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => acknowledgeAlert(alert.id)}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Expiry Alerts */}
          <TabsContent value="expiry" className="space-y-4">
            {expiryAlerts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Expiry Alerts</h3>
                  <p className="text-gray-500">No products are expiring soon.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {expiryAlerts.map((alert) => (
                  <Card key={alert.id} className={`${alert.acknowledged ? 'opacity-60' : ''} ${alert.severity === 'critical' ? 'border-orange-200 bg-orange-50' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="text-2xl">{getSeverityIcon(alert.severity)}</div>
                          <div>
                            <CardTitle className="text-lg">{alert.title}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                          {alert.expiryDate && (
                            <Badge variant="outline">
                              Expires: {formatDate(alert.expiryDate)}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Package className="h-4 w-4 mr-1" />
                            {alert.productName}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {formatDate(alert.createdAt)}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Product
                          </Button>
                          {!alert.acknowledged && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => acknowledgeAlert(alert.id)}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}