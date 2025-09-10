"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wrench, AlertTriangle, CheckCircle, Calendar, MapPin, Search, Settings, DollarSign } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface AssetTrackingProps {
  user: LoginUser
}

export default function AssetTracking({ user }: AssetTrackingProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Asset data
  const assetData = {
    summary: {
      totalAssets: 156,
      operational: 142,
      maintenance: 8,
      outOfService: 6,
      totalValue: 15600000,
    },
    categories: [
      { id: "drilling", name: "Drilling Equipment", count: 45, operational: 41, value: 6800000 },
      { id: "hauling", name: "Hauling Vehicles", count: 28, operational: 26, value: 4200000 },
      { id: "processing", name: "Processing Equipment", count: 32, operational: 29, value: 2800000 },
      { id: "support", name: "Support Equipment", count: 51, operational: 46, value: 1800000 },
    ],
    assets: [
      {
        id: "DRL-001",
        name: "Drill Rig Alpha",
        category: "drilling",
        status: "operational",
        location: "Shaft A",
        efficiency: 94,
        lastMaintenance: "2024-01-10",
        nextMaintenance: "2024-02-10",
        value: 850000,
      },
      {
        id: "DRL-002",
        name: "Drill Rig Beta",
        category: "drilling",
        status: "maintenance",
        location: "Workshop",
        efficiency: 0,
        lastMaintenance: "2024-01-15",
        nextMaintenance: "2024-01-20",
        value: 820000,
      },
      {
        id: "TRK-001",
        name: "Haul Truck 001",
        category: "hauling",
        status: "operational",
        location: "Surface",
        efficiency: 89,
        lastMaintenance: "2024-01-12",
        nextMaintenance: "2024-02-12",
        value: 450000,
      },
      {
        id: "TRK-002",
        name: "Haul Truck 002",
        category: "hauling",
        status: "operational",
        location: "Shaft B",
        efficiency: 91,
        lastMaintenance: "2024-01-08",
        nextMaintenance: "2024-02-08",
        value: 465000,
      },
      {
        id: "CNV-001",
        name: "Conveyor System A",
        category: "processing",
        status: "operational",
        location: "Processing Plant",
        efficiency: 96,
        lastMaintenance: "2024-01-05",
        nextMaintenance: "2024-02-05",
        value: 320000,
      },
      {
        id: "CNV-002",
        name: "Conveyor System B",
        category: "processing",
        status: "out-of-service",
        location: "Processing Plant",
        efficiency: 0,
        lastMaintenance: "2024-01-01",
        nextMaintenance: "2024-01-25",
        value: 315000,
      },
      {
        id: "GEN-001",
        name: "Generator Unit 1",
        category: "support",
        status: "operational",
        location: "Power Station",
        efficiency: 88,
        lastMaintenance: "2024-01-14",
        nextMaintenance: "2024-02-14",
        value: 125000,
      },
      {
        id: "CMP-001",
        name: "Air Compressor 1",
        category: "support",
        status: "operational",
        location: "Compressor Room",
        efficiency: 92,
        lastMaintenance: "2024-01-11",
        nextMaintenance: "2024-02-11",
        value: 85000,
      },
    ],
    maintenance: [
      {
        id: "MNT-001",
        asset: "DRL-002",
        type: "Scheduled",
        priority: "high",
        description: "Engine overhaul",
        assignedTo: "Mike Wilson",
        startDate: "2024-01-15",
        estimatedCompletion: "2024-01-20",
        status: "in-progress",
      },
      {
        id: "MNT-002",
        asset: "CNV-002",
        type: "Emergency",
        priority: "critical",
        description: "Belt replacement",
        assignedTo: "Sarah Johnson",
        startDate: "2024-01-16",
        estimatedCompletion: "2024-01-25",
        status: "pending",
      },
      {
        id: "MNT-003",
        asset: "TRK-001",
        type: "Preventive",
        priority: "medium",
        description: "Oil change and inspection",
        assignedTo: "Tom Brown",
        startDate: "2024-01-18",
        estimatedCompletion: "2024-01-18",
        status: "scheduled",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "out-of-service":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-orange-100 text-orange-800"
      case "scheduled":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return "text-green-600"
    if (efficiency >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const canManageAssets =
    user.permissions.includes("production_full") || user.role === "Manager" || user.role === "Mine Captain"

  const filteredAssets = assetData.assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || asset.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || asset.status === selectedStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Asset Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Assets</p>
                <p className="text-2xl font-bold text-gray-900">{assetData.summary.totalAssets}</p>
                <p className="text-sm text-blue-600">All equipment</p>
              </div>
              <Wrench className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Operational</p>
                <p className="text-2xl font-bold text-gray-900">{assetData.summary.operational}</p>
                <p className="text-sm text-green-600">Active units</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Maintenance</p>
                <p className="text-2xl font-bold text-gray-900">{assetData.summary.maintenance}</p>
                <p className="text-sm text-yellow-600">Under repair</p>
              </div>
              <Settings className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Out of Service</p>
                <p className="text-2xl font-bold text-gray-900">{assetData.summary.outOfService}</p>
                <p className="text-sm text-red-600">Critical issues</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${(assetData.summary.totalValue / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-green-600">Asset portfolio</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="assets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="assets">Asset Inventory</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          {canManageAssets && <TabsTrigger value="management">Asset Management</TabsTrigger>}
        </TabsList>

        {/* Asset Inventory */}
        <TabsContent value="assets" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Asset Inventory</CardTitle>
              <CardDescription>Track and monitor all mining assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search assets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="drilling">Drilling Equipment</SelectItem>
                    <SelectItem value="hauling">Hauling Vehicles</SelectItem>
                    <SelectItem value="processing">Processing Equipment</SelectItem>
                    <SelectItem value="support">Support Equipment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="out-of-service">Out of Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredAssets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Wrench className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{asset.name}</h3>
                        <p className="text-sm text-gray-500">ID: {asset.id}</p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {asset.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className={`font-medium ${getEfficiencyColor(asset.efficiency)}`}>{asset.efficiency}%</p>
                      <p className="text-sm text-gray-500">Efficiency</p>
                      <Progress value={asset.efficiency} className="h-2 w-20 mt-1" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{asset.nextMaintenance}</p>
                      <p className="text-sm text-gray-500">Next Maintenance</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(asset.status)}>{asset.status}</Badge>
                      <p className="text-sm text-gray-500 mt-1">${(asset.value / 1000).toFixed(0)}K</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories */}
        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assetData.categories.map((category) => (
              <Card key={category.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{category.name}</h3>
                    <Badge variant="outline">{category.count} assets</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Operational:</span>
                      <span className="font-medium">
                        {category.operational}/{category.count}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Value:</span>
                      <span className="font-medium">${(category.value / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${(category.operational / category.count) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">
                      {Math.round((category.operational / category.count) * 100)}% operational
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Maintenance */}
        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Schedule</CardTitle>
              <CardDescription>Track maintenance activities and schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assetData.maintenance.map((maintenance) => (
                  <div key={maintenance.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Settings className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{maintenance.asset}</h3>
                        <p className="text-sm text-gray-500">{maintenance.type} Maintenance</p>
                        <p className="text-sm text-gray-600">{maintenance.description}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{maintenance.assignedTo}</p>
                      <p className="text-sm text-gray-500">Assigned Technician</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{maintenance.estimatedCompletion}</p>
                      <p className="text-sm text-gray-500">Est. Completion</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getPriorityColor(maintenance.priority)}>{maintenance.priority}</Badge>
                      <div className="mt-1">
                        <Badge className={getStatusColor(maintenance.status)}>{maintenance.status}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Asset Management */}
        {canManageAssets && (
          <TabsContent value="management" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Schedule Maintenance</CardTitle>
                  <CardDescription>Plan maintenance activities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="asset-select">Select Asset</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose an asset" />
                      </SelectTrigger>
                      <SelectContent>
                        {assetData.assets.map((asset) => (
                          <SelectItem key={asset.id} value={asset.id}>
                            {asset.name} ({asset.id})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="maintenance-type">Maintenance Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preventive">Preventive</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="scheduled-date">Scheduled Date</Label>
                    <Input id="scheduled-date" type="date" />
                  </div>
                  <Button className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Maintenance
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Asset Analytics</CardTitle>
                  <CardDescription>Performance insights and trends</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Overall Equipment Effectiveness</h4>
                    <div className="text-2xl font-bold text-green-600">87.3%</div>
                    <p className="text-sm text-gray-600">+2.1% from last month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Average Downtime</h4>
                    <div className="text-2xl font-bold text-yellow-600">4.2 hrs</div>
                    <p className="text-sm text-gray-600">Per asset per month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Maintenance Cost</h4>
                    <div className="text-2xl font-bold text-blue-600">$45K</div>
                    <p className="text-sm text-gray-600">This month</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
