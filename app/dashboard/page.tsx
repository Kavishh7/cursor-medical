'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { KPICard } from '@/components/dashboard/kpi-card'
import { Chart } from '@/components/dashboard/chart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  Package, 
  AlertTriangle, 
  DollarSign,
  ShoppingCart,
  Users,
  Activity,
  ArrowUpRight
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { DashboardStats } from '@/types'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchStats = async () => {
      try {
        // Mock data for now
        const mockStats: DashboardStats = {
          totalSales: 1247,
          totalRevenue: 125430,
          totalProducts: 156,
          lowStockItems: 12,
          expiringItems: 8,
          todaySales: 23,
          todayRevenue: 3450,
          monthlyRevenue: 125430,
          monthlyGrowth: 12.5,
        }
        setStats(mockStats)
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const revenueChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [85000, 92000, 78000, 105000, 98000, 125430],
        backgroundColor: 'rgba(15, 185, 177, 0.1)',
        borderColor: '#0FB9B1',
        fill: true,
      },
    ],
  }

  const salesChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Sales Count',
        data: [45, 52, 38, 67, 59, 43, 23],
        backgroundColor: 'rgba(56, 103, 214, 0.8)',
        borderColor: '#3867D6',
      },
    ],
  }

  const recentAlerts = [
    { id: 1, type: 'low_stock', message: 'Paracetamol 500mg - Low stock (5 units)', severity: 'high' },
    { id: 2, type: 'expiry', message: 'Amoxicillin 250mg - Expires in 7 days', severity: 'medium' },
    { id: 3, type: 'low_stock', message: 'Ibuprofen 400mg - Low stock (8 units)', severity: 'high' },
  ]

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
    <MainLayout notifications={3}>
      <div className="px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your pharmacy.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Sales"
            value={stats?.totalSales.toLocaleString() || '0'}
            change={{ value: 12.5, type: 'increase' }}
            icon={ShoppingCart}
          />
          <KPICard
            title="Total Revenue"
            value={formatCurrency(stats?.totalRevenue || 0)}
            change={{ value: 8.2, type: 'increase' }}
            icon={DollarSign}
          />
          <KPICard
            title="Total Products"
            value={stats?.totalProducts || '0'}
            change={{ value: 2.1, type: 'increase' }}
            icon={Package}
          />
          <KPICard
            title="Low Stock Items"
            value={stats?.lowStockItems || '0'}
            change={{ value: 15.3, type: 'increase' }}
            icon={AlertTriangle}
            className="border-red-200 bg-red-50"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Chart
            title="Revenue Trend"
            type="line"
            data={revenueChartData}
          />
          <Chart
            title="Daily Sales"
            type="bar"
            data={salesChartData}
          />
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      alert.severity === 'high' ? 'bg-red-500' : 
                      alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{alert.message}</p>
                      <div className="flex items-center mt-1">
                        <Badge 
                          variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
                          className="text-xs"
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4">
                  View All Alerts
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-primary" />
                Today's Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sales Today</span>
                  <span className="font-semibold">{stats?.todaySales}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Revenue Today</span>
                  <span className="font-semibold">{formatCurrency(stats?.todayRevenue || 0)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Expiring Soon</span>
                  <span className="font-semibold text-orange-600">{stats?.expiringItems}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Monthly Growth</span>
                  <span className="font-semibold text-green-600 flex items-center">
                    +{stats?.monthlyGrowth}%
                    <ArrowUpRight className="h-4 w-4 ml-1" />
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  New Sale
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Package className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Manage Users
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}