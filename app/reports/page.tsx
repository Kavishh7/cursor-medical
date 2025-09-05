'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Chart } from '@/components/dashboard/chart'
import { 
  Calendar, 
  Download, 
  FileText, 
  BarChart3,
  TrendingUp,
  DollarSign,
  Package
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

interface ReportData {
  revenue: number
  sales: number
  products: number
  growth: number
}

export default function ReportsPage() {
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  useEffect(() => {
    // Set default date range (last 30 days)
    const today = new Date()
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
    
    setDateFrom(thirtyDaysAgo.toISOString().split('T')[0])
    setDateTo(today.toISOString().split('T')[0])

    // Simulate API call
    const fetchReportData = async () => {
      try {
        // Mock data
        const mockData: ReportData = {
          revenue: 125430,
          sales: 1247,
          products: 156,
          growth: 12.5,
        }
        setReportData(mockData)
      } catch (error) {
        console.error('Failed to fetch report data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchReportData()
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

  const productSalesData = {
    labels: ['Paracetamol', 'Amoxicillin', 'Ibuprofen', 'Omeprazole', 'Metformin'],
    datasets: [
      {
        label: 'Sales Volume',
        data: [120, 85, 95, 70, 60],
        backgroundColor: [
          'rgba(15, 185, 177, 0.8)',
          'rgba(56, 103, 214, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
        ],
      },
    ],
  }

  const handleExport = (format: 'pdf' | 'excel') => {
    // TODO: Implement export functionality
    console.log(`Exporting ${format} report for ${dateFrom} to ${dateTo}`)
  }

  const handleGenerateReport = () => {
    // TODO: Implement report generation
    console.log('Generating report for:', { dateFrom, dateTo })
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
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Analyze your pharmacy performance and generate reports.</p>
        </div>

        {/* Date Range Selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Report Period
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end space-x-4">
              <div className="flex-1">
                <Label htmlFor="dateFrom">From Date</Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="dateTo">To Date</Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                />
              </div>
              <Button onClick={handleGenerateReport}>
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(reportData?.revenue || 0)}</div>
              <p className="text-xs text-muted-foreground">
                +{reportData?.growth}% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Sales
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportData?.sales.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Products Sold
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportData?.products}</div>
              <p className="text-xs text-muted-foreground">
                +2.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Growth Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+{reportData?.growth}%</div>
              <p className="text-xs text-muted-foreground">
                Revenue growth
              </p>
            </CardContent>
          </Card>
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

        {/* Product Sales Chart */}
        <div className="mb-8">
          <Chart
            title="Top Selling Products"
            type="bar"
            data={productSalesData}
          />
        </div>

        {/* Export Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Export Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => handleExport('pdf')}
                className="flex items-center"
              >
                <FileText className="h-4 w-4 mr-2" />
                Export as PDF
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExport('excel')}
                className="flex items-center"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Export as Excel
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Reports will be generated for the selected date range: {formatDate(dateFrom)} to {formatDate(dateTo)}
            </p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}