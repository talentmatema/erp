"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Users, Package, Shield, AlertTriangle, Eye, EyeOff } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface LoginInterfaceProps {
  onLogin: (user: LoginUser) => void
}

export default function LoginInterface({ onLogin }: LoginInterfaceProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<"production" | "inventory">("production")
  const [credentials, setCredentials] = useState({ id: "", password: "" })
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showDemo, setShowDemo] = useState(true)

  // Predefined users with roles and permissions
  const users: LoginUser[] = [
    // Production Department
    {
      id: "MANAGER-001",
      name: "John Smith",
      role: "Manager",
      department: "Production",
      password: "manager123",
      permissions: ["production_full", "inventory_view", "reports_full", "settings_full"],
    },
    {
      id: "CAPTAIN-001",
      name: "Sarah Johnson",
      role: "Mine Captain",
      department: "Production",
      password: "captain123",
      permissions: ["production_full", "inventory_view", "reports_view", "safety_full"],
    },
    {
      id: "CAPTAIN-002",
      name: "Mike Wilson",
      role: "Mine Captain",
      department: "Production",
      password: "captain456",
      permissions: ["production_full", "inventory_view", "reports_view", "safety_full"],
    },
    {
      id: "SUPERVISOR-001",
      name: "David Chen",
      role: "Supervisor",
      department: "Production",
      password: "super123",
      permissions: ["production_view", "inventory_view", "reports_view", "safety_view"],
    },
    {
      id: "SUPERVISOR-002",
      name: "Lisa Garcia",
      role: "Supervisor",
      department: "Production",
      password: "super456",
      permissions: ["production_view", "inventory_view", "reports_view", "safety_view"],
    },
    {
      id: "MINER-001",
      name: "Robert Brown",
      role: "Miner",
      department: "Production",
      password: "miner123",
      permissions: ["production_limited", "safety_view"],
    },
    {
      id: "MINER-002",
      name: "James Davis",
      role: "Miner",
      department: "Production",
      password: "miner456",
      permissions: ["production_limited", "safety_view"],
    },
    {
      id: "MINER-003",
      name: "Maria Rodriguez",
      role: "Miner",
      department: "Production",
      password: "miner789",
      permissions: ["production_limited", "safety_view"],
    },
    // Inventory Department
    {
      id: "MAG-MASTER-001",
      name: "Thomas Anderson",
      role: "Magazine Master",
      department: "Inventory",
      password: "magazine123",
      permissions: ["inventory_full", "explosives_full", "reports_view", "safety_view"],
    },
    {
      id: "MAG-MASTER-002",
      name: "Jennifer Lee",
      role: "Magazine Master",
      department: "Inventory",
      password: "magazine456",
      permissions: ["inventory_full", "explosives_full", "reports_view", "safety_view"],
    },
    {
      id: "STORES-001",
      name: "Michael Taylor",
      role: "Stores Man",
      department: "Inventory",
      password: "stores123",
      permissions: ["inventory_limited", "reports_view"],
    },
    {
      id: "STORES-002",
      name: "Amanda White",
      role: "Stores Man",
      department: "Inventory",
      password: "stores456",
      permissions: ["inventory_limited", "reports_view"],
    },
    {
      id: "STORES-003",
      name: "Carlos Martinez",
      role: "Stores Man",
      department: "Inventory",
      password: "stores789",
      permissions: ["inventory_limited", "reports_view"],
    },
  ]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!credentials.id || !credentials.password) {
      setError("Please enter both ID and password")
      return
    }

    const user = users.find(
      (u) =>
        u.id === credentials.id &&
        u.password === credentials.password &&
        u.department === (selectedDepartment === "production" ? "Production" : "Inventory"),
    )

    if (user) {
      onLogin(user)
    } else {
      setError("Invalid credentials or wrong department selected")
    }
  }

  const getDepartmentUsers = (dept: "production" | "inventory") => {
    return users.filter((u) => u.department === (dept === "production" ? "Production" : "Inventory"))
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Manager":
        return <Shield className="w-4 h-4" />
      case "Mine Captain":
        return <Users className="w-4 h-4" />
      case "Supervisor":
        return <AlertTriangle className="w-4 h-4" />
      case "Miner":
        return <Users className="w-4 h-4" />
      case "Magazine Master":
        return <Package className="w-4 h-4" />
      case "Stores Man":
        return <Package className="w-4 h-4" />
      default:
        return <Users className="w-4 h-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Manager":
        return "bg-purple-100 text-purple-800"
      case "Mine Captain":
        return "bg-blue-100 text-blue-800"
      case "Supervisor":
        return "bg-green-100 text-green-800"
      case "Miner":
        return "bg-gray-100 text-gray-800"
      case "Magazine Master":
        return "bg-orange-100 text-orange-800"
      case "Stores Man":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Washington Mine ERP</h1>
          <p className="text-blue-200">Enterprise Resource Planning System</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Login Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white/95 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Department Login</CardTitle>
                <CardDescription className="text-center">
                  Select your department and enter your credentials
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Department Selection */}
                <Tabs
                  value={selectedDepartment}
                  onValueChange={(value) => setSelectedDepartment(value as "production" | "inventory")}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="production" className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Production</span>
                    </TabsTrigger>
                    <TabsTrigger value="inventory" className="flex items-center space-x-2">
                      <Package className="w-4 h-4" />
                      <span>Inventory</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="production" className="mt-6">
                    <div className="text-center mb-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-2">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-lg">Production Department</h3>
                      <p className="text-sm text-gray-600">
                        Mining operations, shift management, and production planning
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="inventory" className="mt-6">
                    <div className="text-center mb-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-2">
                        <Package className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="font-semibold text-lg">Inventory Department</h3>
                      <p className="text-sm text-gray-600">
                        Stock management, explosives handling, and supply coordination
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="user-id">User ID</Label>
                    <Input
                      id="user-id"
                      type="text"
                      value={credentials.id}
                      onChange={(e) => setCredentials((prev) => ({ ...prev, id: e.target.value.toUpperCase() }))}
                      placeholder="Enter your user ID"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Password</Label>
                    <div className="relative mt-1">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={credentials.password}
                        onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter your password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-800">{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Login to System
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Demo Credentials */}
          <div className="space-y-4">
            <Card className="bg-white/95 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Demo Credentials
                  <Button variant="ghost" size="sm" onClick={() => setShowDemo(!showDemo)}>
                    {showDemo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </CardTitle>
                <CardDescription>Use these credentials to test the system</CardDescription>
              </CardHeader>
              {showDemo && (
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {selectedDepartment === "production" ? "Production Department" : "Inventory Department"}
                    </h4>
                    <div className="space-y-2">
                      {getDepartmentUsers(selectedDepartment).map((user) => (
                        <div
                          key={user.id}
                          className="p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => setCredentials({ id: user.id, password: user.password })}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{user.name}</span>
                            <Badge className={getRoleColor(user.role)}>
                              {getRoleIcon(user.role)}
                              <span className="ml-1">{user.role}</span>
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-600">
                            <div>ID: {user.id}</div>
                            <div>Password: {user.password}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            <Card className="bg-white/95 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">System Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>Role-based access control</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Multi-department support</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Package className="w-4 h-4 text-orange-600" />
                  <span>Inventory management</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  <span>Safety monitoring</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-blue-200 text-sm">
          <p>© 2024 Washington Mine ERP System. All rights reserved.</p>
          <p className="mt-1">Secure mining operations management platform</p>
        </div>
      </div>
    </div>
  )
}
