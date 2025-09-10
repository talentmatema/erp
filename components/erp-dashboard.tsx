"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, Package, Settings, LogOut, Bell, Search, Menu, Home } from "lucide-react"

// Import all module components
import ProductionManagement from "./production-management"
import InventoryManagement from "./inventory-management"
import DashboardOverview from "./dashboard-overview"
import ReportsAnalytics from "./reports-analytics"
import SystemSettings from "./system-settings"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface ERPDashboardProps {
  user: LoginUser
  onLogout: () => void
}

export default function ERPDashboard({ user, onLogout }: ERPDashboardProps) {
  const [activeModule, setActiveModule] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Define available modules based on user permissions
  const getAvailableModules = () => {
    const modules = [
      {
        id: "dashboard",
        name: "Dashboard",
        icon: Home,
        description: "Overview and key metrics",
        permission: "dashboard_view",
      },
      {
        id: "production",
        name: "Production Management",
        icon: Users,
        description: "Shift management and production tracking",
        permission: "production_view",
      },
      {
        id: "inventory",
        name: "Inventory Management",
        icon: Package,
        description: "Stock control and materials management",
        permission: "inventory_view",
      },
      {
        id: "reports",
        name: "Reports & Analytics",
        icon: BarChart3,
        description: "Data analysis and reporting",
        permission: "reports_view",
      },
      {
        id: "settings",
        name: "System Settings",
        icon: Settings,
        description: "System configuration and preferences",
        permission: "settings_view",
      },
    ]

    return modules.filter((module) => {
      // Always show dashboard
      if (module.id === "dashboard") return true

      // Check if user has permission for the module
      return user.permissions.some(
        (permission) => permission.includes(module.permission.split("_")[0]) || permission === module.permission,
      )
    })
  }

  const availableModules = getAvailableModules()

  const renderActiveModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <DashboardOverview user={user} />
      case "production":
        return <ProductionManagement user={user} />
      case "inventory":
        return <InventoryManagement user={user} />
      case "reports":
        return <ReportsAnalytics user={user} />
      case "settings":
        return <SystemSettings user={user} />
      default:
        return <DashboardOverview user={user} />
    }
  }

  const getActiveModuleName = () => {
    const module = availableModules.find((m) => m.id === activeModule)
    return module ? module.name : "Dashboard"
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-64" : "w-16"} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-gray-800">Washington Mine</h1>
                <p className="text-sm text-gray-600">ERP System</p>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.role}</p>
                <Badge variant="outline" className="text-xs mt-1">
                  {user.department}
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {availableModules.map((module) => {
            const Icon = module.icon
            const isActive = activeModule === module.id

            return (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{module.name}</p>
                    <p className="text-xs opacity-75 truncate">{module.description}</p>
                  </div>
                )}
              </button>
            )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{getActiveModuleName()}</h2>
              <p className="text-sm text-gray-600">
                Welcome back, {user.name} • {new Date().toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-xs">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Module Content */}
        <main className="flex-1 overflow-auto p-6">{renderActiveModule()}</main>
      </div>
    </div>
  )
}
