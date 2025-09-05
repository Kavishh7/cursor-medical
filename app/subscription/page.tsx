'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CreditCard, 
  Check, 
  X, 
  Star,
  Calendar,
  Users,
  Package,
  BarChart3
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { SubscriptionPlan, SubscriptionStatus } from '@/types'

interface Plan {
  id: string
  name: SubscriptionPlan
  displayName: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  popular?: boolean
  current?: boolean
}

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState<{
    plan: SubscriptionPlan
    status: SubscriptionStatus
    currentPeriodEnd: string
    nextBillingDate: string
  } | null>(null)
  const [loading, setLoading] = useState(true)

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'FREE',
      displayName: 'Free',
      price: 0,
      interval: 'month',
      features: [
        'Up to 100 products',
        'Basic inventory management',
        'Basic reporting',
        'Email support',
      ],
    },
    {
      id: 'basic',
      name: 'BASIC',
      displayName: 'Basic',
      price: 29,
      interval: 'month',
      features: [
        'Up to 1,000 products',
        'Advanced inventory management',
        'Sales analytics',
        'Barcode scanning',
        'Email support',
        'Basic integrations',
      ],
    },
    {
      id: 'professional',
      name: 'PROFESSIONAL',
      displayName: 'Professional',
      price: 79,
      interval: 'month',
      features: [
        'Unlimited products',
        'Advanced analytics & reporting',
        'Multi-branch support',
        'User management',
        'Accounting integration',
        'API access',
        'Priority support',
        'Custom branding',
      ],
      popular: true,
      current: true,
    },
    {
      id: 'enterprise',
      name: 'ENTERPRISE',
      displayName: 'Enterprise',
      price: 199,
      interval: 'month',
      features: [
        'Everything in Professional',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 phone support',
        'Custom training',
        'SLA guarantee',
        'Advanced security',
        'White-label solution',
      ],
    },
  ]

  useEffect(() => {
    // Simulate API call
    const fetchCurrentPlan = async () => {
      try {
        // Mock data
        const mockPlan = {
          plan: 'PROFESSIONAL' as SubscriptionPlan,
          status: 'ACTIVE' as SubscriptionStatus,
          currentPeriodEnd: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
          nextBillingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        }
        setCurrentPlan(mockPlan)
      } catch (error) {
        console.error('Failed to fetch current plan:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCurrentPlan()
  }, [])

  const getStatusColor = (status: SubscriptionStatus) => {
    switch (status) {
      case 'ACTIVE': return 'status-active'
      case 'TRIAL': return 'status-pending'
      case 'PAST_DUE': return 'status-inactive'
      case 'CANCELED': return 'status-inactive'
      case 'UNPAID': return 'status-inactive'
      default: return 'status-inactive'
    }
  }

  const handleUpgrade = (planId: string) => {
    // TODO: Implement Stripe checkout
    console.log('Upgrade to plan:', planId)
  }

  const handleCancel = () => {
    // TODO: Implement cancellation
    console.log('Cancel subscription')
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
          <h1 className="text-3xl font-bold text-gray-900">Subscription</h1>
          <p className="text-gray-600">Manage your subscription and billing.</p>
        </div>

        {/* Current Plan */}
        {currentPlan && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Current Plan</span>
                <Badge className={getStatusColor(currentPlan.status)}>
                  {currentPlan.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-primary">
                    {plans.find(p => p.name === currentPlan.plan)?.displayName} Plan
                  </h3>
                  <p className="text-gray-600">
                    {formatCurrency(plans.find(p => p.name === currentPlan.plan)?.price || 0)}/month
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Next billing date</p>
                  <p className="font-medium">{formatDate(currentPlan.nextBillingDate)}</p>
                </div>
              </div>
              <div className="mt-4 flex space-x-2">
                <Button variant="outline" onClick={handleCancel}>
                  Cancel Subscription
                </Button>
                <Button>
                  Update Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Available Plans */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''} ${plan.current ? 'bg-primary/5' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-white">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                {plan.current && (
                  <div className="absolute -top-3 right-4">
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <Check className="h-3 w-3 mr-1" />
                      Current Plan
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-center">
                    {plan.displayName}
                  </CardTitle>
                  <div className="text-center">
                    <span className="text-3xl font-bold">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-gray-500">/{plan.interval}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    disabled={plan.current}
                    onClick={() => handleUpgrade(plan.id)}
                  >
                    {plan.current ? 'Current Plan' : `Upgrade to ${plan.displayName}`}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Billing History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Professional Plan</h4>
                    <p className="text-sm text-gray-500">Monthly subscription</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(79)}</p>
                  <p className="text-sm text-gray-500">Jan 15, 2024</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Professional Plan</h4>
                    <p className="text-sm text-gray-500">Monthly subscription</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(79)}</p>
                  <p className="text-sm text-gray-500">Dec 15, 2023</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}