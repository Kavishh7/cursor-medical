'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { SalesInterface } from '@/components/sales/sales-interface'
import { useToast } from '@/hooks/use-toast'

export default function SalesPage() {
  const { toast } = useToast()

  const handleCompleteSale = async (sale: any) => {
    try {
      // TODO: Implement actual API call
      console.log('Completing sale:', sale)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: 'Sale completed successfully!',
        description: `Invoice #INV-${Date.now().toString().slice(-6)} generated`,
      })
    } catch (error) {
      toast({
        title: 'Error completing sale',
        description: 'Please try again',
        variant: 'destructive',
      })
    }
  }

  return (
    <MainLayout>
      <div className="px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Point of Sale</h1>
          <p className="text-gray-600">Process sales and manage transactions.</p>
        </div>

        {/* Sales Interface */}
        <SalesInterface onCompleteSale={handleCompleteSale} />
      </div>
    </MainLayout>
  )
}