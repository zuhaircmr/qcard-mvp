'use client'

import { useState, useEffect } from 'react'
import { CreditCard, Users, TrendingUp, DollarSign, Plus, Bell } from 'lucide-react'
import Link from 'next/link'

interface DashboardData {
  overview: {
    totalCards: number
    activeCards: number
    totalUsers: number
    monthlyTransactions: number
    totalSpendThisMonth: number
  }
  recentTransactions: Array<{
    id: string
    amount: number
    currency: string
    description: string
    merchantName: string
    userName: string
    cardNumber: string
    createdAt: string
  }>
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for MVP
    setTimeout(() => {
      setData({
        overview: {
          totalCards: 12,
          activeCards: 10,
          totalUsers: 8,
          monthlyTransactions: 45,
          totalSpendThisMonth: 12500
        },
        recentTransactions: [
          {
            id: '1',
            amount: 250.00,
            currency: 'QAR',
            description: 'Office Supplies',
            merchantName: 'Jarir Bookstore',
            userName: 'Ahmed Al-Mansoori',
            cardNumber: '4532',
            createdAt: new Date().toISOString()
          },
          {
            id: '2',
            amount: 450.00,
            currency: 'QAR',
            description: 'Team Lunch',
            merchantName: 'Al Mourjan Restaurant',
            userName: 'Fatima Al-Kuwari',
            cardNumber: '8765',
            createdAt: new Date().toISOString()
          },
          {
            id: '3',
            amount: 120.00,
            currency: 'QAR',
            description: 'Fuel',
            merchantName: 'Woqod Station',
            userName: 'Omar Hassan',
            cardNumber: '2341',
            createdAt: new Date().toISOString()
          }
        ]
      })
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-primary-600">QCard</div>
              <div className="hidden md:block text-sm text-gray-500">
                Corporate Cards for Qatar
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-5 h-5" />
              </button>
              <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">ZA</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome back! Here's what's happening with your corporate cards.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CreditCard className="w-8 h-8 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active Cards</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {data?.overview.activeCards}/{data?.overview.totalCards}
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Team Members</p>
                <p className="text-2xl font-semibold text-gray-900">{data?.overview.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">This Month</p>
                <p className="text-2xl font-semibold text-gray-900">{data?.overview.monthlyTransactions} txns</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="w-8 h-8 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Spend</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {data?.overview.totalSpendThisMonth?.toLocaleString()} QAR
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Issue New Card</span>
          </button>
          <button className="btn-secondary">View All Cards</button>
          <button className="btn-secondary">Expense Report</button>
        </div>

        {/* Recent Transactions */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
              <Link href="/transactions" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View all
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {data?.recentTransactions.map((transaction) => (
              <div key={transaction.id} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-gray-600" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{transaction.merchantName}</p>
                      <p className="text-sm text-gray-500">{transaction.description}</p>
                      <p className="text-xs text-gray-400">
                        {transaction.userName} • •••• {transaction.cardNumber}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      -{transaction.amount.toFixed(2)} {transaction.currency}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}