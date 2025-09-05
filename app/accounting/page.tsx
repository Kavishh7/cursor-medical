'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Plus, 
  Calculator, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Receipt
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { AccountingType } from '@/types'

interface AccountingEntry {
  id: string
  type: AccountingType
  category: string
  description: string
  amount: number
  createdAt: string
}

export default function AccountingPage() {
  const [entries, setEntries] = useState<AccountingEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newEntry, setNewEntry] = useState({
    type: 'INCOME' as AccountingType,
    category: '',
    description: '',
    amount: 0,
  })

  useEffect(() => {
    // Simulate API call
    const fetchEntries = async () => {
      try {
        // Mock data
        const mockEntries: AccountingEntry[] = [
          {
            id: '1',
            type: 'INCOME',
            category: 'Sales',
            description: 'Daily sales revenue',
            amount: 25000,
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            type: 'EXPENSE',
            category: 'Rent',
            description: 'Monthly rent payment',
            amount: 5000,
            createdAt: new Date().toISOString(),
          },
          {
            id: '3',
            type: 'EXPENSE',
            category: 'Utilities',
            description: 'Electricity and water bills',
            amount: 1500,
            createdAt: new Date().toISOString(),
          },
          {
            id: '4',
            type: 'INCOME',
            category: 'Other',
            description: 'Consultation fees',
            amount: 5000,
            createdAt: new Date().toISOString(),
          },
        ]
        setEntries(mockEntries)
      } catch (error) {
        console.error('Failed to fetch accounting entries:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEntries()
  }, [])

  const incomeEntries = entries.filter(entry => entry.type === 'INCOME')
  const expenseEntries = entries.filter(entry => entry.type === 'EXPENSE')

  const totalIncome = incomeEntries.reduce((sum, entry) => sum + entry.amount, 0)
  const totalExpense = expenseEntries.reduce((sum, entry) => sum + entry.amount, 0)
  const netProfit = totalIncome - totalExpense

  const handleAddEntry = () => {
    if (!newEntry.category || !newEntry.description || newEntry.amount <= 0) {
      return
    }

    const entry: AccountingEntry = {
      id: Date.now().toString(),
      ...newEntry,
      createdAt: new Date().toISOString(),
    }

    setEntries([entry, ...entries])
    setNewEntry({
      type: 'INCOME',
      category: '',
      description: '',
      amount: 0,
    })
    setShowAddForm(false)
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
          <h1 className="text-3xl font-bold text-gray-900">Accounting</h1>
          <p className="text-gray-600">Track income, expenses, and financial performance.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Income
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(totalIncome)}
              </div>
              <p className="text-xs text-muted-foreground">
                {incomeEntries.length} entries
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Expenses
              </CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {formatCurrency(totalExpense)}
              </div>
              <p className="text-xs text-muted-foreground">
                {expenseEntries.length} entries
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Net Profit
              </CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netProfit)}
              </div>
              <p className="text-xs text-muted-foreground">
                {netProfit >= 0 ? 'Profit' : 'Loss'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Add Entry Form */}
        {showAddForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Add Accounting Entry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={newEntry.type}
                    onChange={(e) => setNewEntry({ ...newEntry, type: e.target.value as AccountingType })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="INCOME">Income</option>
                    <option value="EXPENSE">Expense</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="e.g., Sales, Rent, Utilities"
                    value={newEntry.category}
                    onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Enter description"
                    value={newEntry.description}
                    onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={newEntry.amount}
                    onChange={(e) => setNewEntry({ ...newEntry, amount: Number(e.target.value) })}
                  />
                </div>
                <div className="flex items-end space-x-2">
                  <Button onClick={handleAddEntry}>
                    Add Entry
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Entries Tabs */}
        <Tabs defaultValue="income" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="income" className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                Income ({incomeEntries.length})
              </TabsTrigger>
              <TabsTrigger value="expenses" className="flex items-center">
                <TrendingDown className="h-4 w-4 mr-2" />
                Expenses ({expenseEntries.length})
              </TabsTrigger>
            </TabsList>
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Entry
            </Button>
          </div>

          {/* Income Entries */}
          <TabsContent value="income">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Receipt className="h-5 w-5 mr-2" />
                  Income Entries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {incomeEntries.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Calculator className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No income entries found</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {incomeEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <div>
                              <h4 className="font-medium">{entry.category}</h4>
                              <p className="text-sm text-gray-500">{entry.description}</p>
                              <p className="text-xs text-gray-400">{formatDate(entry.createdAt)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">
                            +{formatCurrency(entry.amount)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Expense Entries */}
          <TabsContent value="expenses">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Receipt className="h-5 w-5 mr-2" />
                  Expense Entries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {expenseEntries.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Calculator className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No expense entries found</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {expenseEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <div>
                              <h4 className="font-medium">{entry.category}</h4>
                              <p className="text-sm text-gray-500">{entry.description}</p>
                              <p className="text-xs text-gray-400">{formatDate(entry.createdAt)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-red-600">
                            -{formatCurrency(entry.amount)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}