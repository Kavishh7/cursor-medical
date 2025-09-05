'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Users, 
  UserPlus,
  Shield,
  Clock
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { UserRole } from '@/types'

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  branch: string
  status: 'active' | 'inactive'
  lastLogin: string
  createdAt: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Simulate API call
    const fetchUsers = async () => {
      try {
        // Mock data
        const mockUsers: User[] = [
          {
            id: '1',
            name: 'Super Admin',
            email: 'admin@medicare.com',
            role: 'SUPER_ADMIN',
            branch: 'Main Branch',
            status: 'active',
            lastLogin: new Date().toISOString(),
            createdAt: '2024-01-01T00:00:00Z',
          },
          {
            id: '2',
            name: 'Branch Manager',
            email: 'manager@medicare.com',
            role: 'MANAGER',
            branch: 'Main Branch',
            status: 'active',
            lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            createdAt: '2024-01-15T00:00:00Z',
          },
          {
            id: '3',
            name: 'Cashier',
            email: 'cashier@medicare.com',
            role: 'CASHIER',
            branch: 'Main Branch',
            status: 'active',
            lastLogin: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
            createdAt: '2024-02-01T00:00:00Z',
          },
          {
            id: '4',
            name: 'John Doe',
            email: 'john@medicare.com',
            role: 'CASHIER',
            branch: 'Branch 2',
            status: 'inactive',
            lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            createdAt: '2024-02-15T00:00:00Z',
          },
        ]
        setUsers(mockUsers)
      } catch (error) {
        console.error('Failed to fetch users:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'SUPER_ADMIN': return 'destructive'
      case 'ADMIN': return 'destructive'
      case 'MANAGER': return 'default'
      case 'CASHIER': return 'secondary'
      case 'VIEWER': return 'outline'
      default: return 'outline'
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'status-active' : 'status-inactive'
  }

  const handleAddUser = () => {
    // TODO: Open add user modal
    console.log('Add user')
  }

  const handleEditUser = (user: User) => {
    // TODO: Open edit user modal
    console.log('Edit user:', user)
  }

  const handleDeleteUser = (user: User) => {
    // TODO: Show delete confirmation
    console.log('Delete user:', user)
  }

  const handleInviteUser = () => {
    // TODO: Open invite user modal
    console.log('Invite user')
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
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage users, roles, and permissions for your pharmacy.</p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleInviteUser}>
              <UserPlus className="h-4 w-4 mr-2" />
              Invite User
            </Button>
            <Button onClick={handleAddUser}>
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Users ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-500">User</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Branch</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Last Login</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={getRoleColor(user.role)}>
                          <Shield className="h-3 w-3 mr-1" />
                          {user.role.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {user.branch}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(user.status)}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatDate(user.lastLogin)}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditUser(user)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteUser(user)}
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
              {filteredUsers.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No users found matching your search.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Activity Log Sidebar */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">User logged in</p>
                  <p className="text-xs text-gray-500">admin@medicare.com - 2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">User role updated</p>
                  <p className="text-xs text-gray-500">john@medicare.com - 1 hour ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">User invited</p>
                  <p className="text-xs text-gray-500">jane@medicare.com - 3 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}