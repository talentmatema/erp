"use client"

import type * as React from "react"
import {
  Package,
  Users,
  BarChart3,
  Settings,
  Shield,
  Building,
  Truck,
  Wrench,
  FileText,
  Home,
  Bell,
  Search,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: LoginUser
  activeModule: string
  onModuleChange: (module: string) => void
  onLogout: () => void
}

export function AppSidebar({ user, activeModule, onModuleChange, onLogout, ...props }: AppSidebarProps) {
  // Define navigation items based on user permissions
  const getNavigationItems = () => {
    const allItems = [
      {
        id: "dashboard",
        title: "Dashboard",
        url: "#",
        icon: Home,
        permission: "dashboard_view",
      },
      {
        id: "production",
        title: "Production Management",
        url: "#",
        icon: Building,
        permission: "production_view",
      },
      {
        id: "inventory",
        title: "Inventory Management",
        url: "#",
        icon: Package,
        permission: "inventory_view",
      },
      {
        id: "coordination",
        title: "Organizational Coordination",
        url: "#",
        icon: Users,
        permission: "staff_view",
      },
      {
        id: "supply-chain",
        title: "Supply Chain Management",
        url: "#",
        icon: Truck,
        permission: "supply_view",
      },
      {
        id: "assets",
        title: "Asset Tracking",
        url: "#",
        icon: Wrench,
        permission: "assets_view",
      },
      {
        id: "workflows",
        title: "Workflow Management",
        url: "#",
        icon: FileText,
        permission: "workflow_view",
      },
      {
        id: "reports",
        title: "Reports & Analytics",
        url: "#",
        icon: BarChart3,
        permission: "reports_view",
      },
      {
        id: "settings",
        title: "System Settings",
        url: "#",
        icon: Settings,
        permission: "settings_view",
      },
    ]

    return allItems.filter((item) => {
      // Always show dashboard
      if (item.id === "dashboard") return true

      // Check department-specific access
      if (item.id === "production" && user.department !== "Production" && user.role !== "Manager") {
        return false
      }
      if (item.id === "inventory" && user.department !== "Inventory" && user.role !== "Manager") {
        return false
      }

      // Check if user has permission for the module
      return user.permissions.some(
        (permission) =>
          permission.includes(item.permission.split("_")[0]) ||
          permission === item.permission ||
          user.role === "Manager",
      )
    })
  }

  const navigationItems = getNavigationItems()

  // Get user initials for avatar
  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-blue-600 text-sidebar-primary-foreground">
            <Shield className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">Washington Mine</span>
            <span className="truncate text-xs">ERP System</span>
          </div>
        </div>

        {/* Search */}
        <SidebarGroup className="py-0">
          <SidebarGroupContent className="relative">
            <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
            <SidebarInput placeholder="Search modules..." className="pl-8" />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarHeader>

      <SidebarContent>
        {/* User Info */}
        <SidebarGroup>
          <SidebarGroupLabel>User Information</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="flex items-center gap-2 px-2 py-2">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <span className="text-xs font-medium">{getUserInitials(user.name)}</span>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">{user.role}</span>
              </div>
              <Badge variant="outline" className="text-xs">
                {user.department}
              </Badge>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild isActive={activeModule === item.id} tooltip={item.title}>
                    <button onClick={() => onModuleChange(item.id)}>
                      <item.icon />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Actions */}
        <SidebarGroup>
          <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Notifications">
                  <button className="relative">
                    <Bell />
                    <span>Notifications</span>
                    <Badge className="absolute -top-1 -right-1 size-4 p-0 text-xs">3</Badge>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Button
              variant="ghost"
              onClick={onLogout}
              className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <Settings />
              <span>Logout</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
