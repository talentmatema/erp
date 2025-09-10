"use client"

import { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import ERPDashboard from "@/components/erp-dashboard"
import InventoryManagement from "@/components/inventory-management"
import ProductionManagement from "@/components/production-management"
import OrganizationalCoordination from "@/components/organizational-coordination"
import SupplyChainManagement from "@/components/supply-chain-management"
import AssetTracking from "@/components/asset-tracking"
import WorkflowManagement from "@/components/workflow-management"
import ReportsAnalytics from "@/components/reports-analytics"
import SystemSettings from "@/components/system-settings"
import LoginInterface from "@/components/login-interface"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

export default function WashingtonMineERP() {
  const [activeModule, setActiveModule] = useState("dashboard")
  const [currentUser, setCurrentUser] = useState<LoginUser | null>(null)

  const handleLogin = (user: LoginUser) => {
    setCurrentUser(user)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActiveModule("dashboard")
  }

  const getModuleName = (moduleId: string) => {
    const moduleNames: Record<string, string> = {
      dashboard: "Dashboard",
      production: "Production Management",
      inventory: "Inventory Management",
      coordination: "Organizational Coordination",
      "supply-chain": "Supply Chain Management",
      assets: "Asset Tracking",
      workflows: "Workflow Management",
      reports: "Reports & Analytics",
      settings: "System Settings",
    }
    return moduleNames[moduleId] || "Dashboard"
  }

  const renderActiveModule = () => {
    if (!currentUser) return null

    switch (activeModule) {
      case "dashboard":
        return <ERPDashboard user={currentUser} onLogout={handleLogout} />
      case "production":
        return <ProductionManagement user={currentUser} />
      case "inventory":
        return <InventoryManagement user={currentUser} />
      case "coordination":
        return <OrganizationalCoordination user={currentUser} />
      case "supply-chain":
        return <SupplyChainManagement user={currentUser} />
      case "assets":
        return <AssetTracking user={currentUser} />
      case "workflows":
        return <WorkflowManagement user={currentUser} />
      case "reports":
        return <ReportsAnalytics user={currentUser} />
      case "settings":
        return <SystemSettings user={currentUser} />
      default:
        return <ERPDashboard user={currentUser} onLogout={handleLogout} />
    }
  }

  if (!currentUser) {
    return <LoginInterface onLogin={handleLogin} />
  }

  return (
    <SidebarProvider>
      <AppSidebar
        user={currentUser}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        onLogout={handleLogout}
      />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">Washington Mine ERP</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>{getModuleName(activeModule)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">{renderActiveModule()}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
