"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Truck, Wrench, Calendar, AlertTriangle, CheckCircle, TrendingUp, DollarSign } from 'lucide-react'

export default function AssetManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const equipmentAssets = [
    {
      id: "EQ-001",
      name: "Excavator CAT 390F",
      type: "Excavator",
      status: "Operational",
      location: "Pit A - Section 3",
      operator: "John Smith",
      hoursUsed: 2847,
      maxHours: 8000,
      utilization: 85.7,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      fuelLevel: 78,
      efficiency: 94.2,
      value: 850000,
      depreciation: 15.2
    },
    {
      id: "EQ-002",
      name: "Haul Truck KOM 930E",
      type: "Haul Truck",
      status: "Maintenance",
      location: "Maintenance Bay 2",
      operator: "Mike Johnson",
      hoursUsed: 5234,
      maxHours: 10000,
      utilization: 0,
      lastMaintenance: "2024-01-15",
      nextMaintenance: "2024-01-20",
      fuelLevel: 45,
      efficiency: 0,
      value: 1200000,
      depreciation: 22.8
    },
    {
      id: "EQ-003",
      name: "Drill Rig Atlas Copco",
      type: "Drill Rig",
      status: "Operational",
      location: "Pit B - Section 1",
      operator: "Sarah Wilson",
      hoursUsed: 1456,
      maxHours: 6000,
      utilization: 92.3,
      lastMaintenance: "2024-01-08",
      nextMaintenance: "2024-02-08",
      fuelLevel: 92,
      efficiency: 96.1,
      value: 650000,
      depreciation: 8.7
    },
    {
      id: "EQ-004",
      name: "Bulldozer CAT D11T",
      type: "Bulldozer",
      status: "Down",
      location: "Pit A - Section 1",
      operator: "Robert Brown",
      hoursUsed: 3789,
      maxHours: 8000,
      utilization: 0,
      lastMaintenance: "2024-01-05",
      nextMaintenance: "2024-01-18",
      fuelLevel: 23,
      efficiency: 0,
      value: 750000,
      depreciation: 18.9
    }
  ]

  const maintenanceSchedule = [
    {
      id: "MAINT-001",
      equipment: "Excavator CAT 390F",
      equipmentId: "EQ-001",
      type: "Preventive",
      description: "Hydraulic system inspection and oil change",
      scheduledDate: "2024-02-10",
      estimatedDuration: "4 hours",
      assignedTechnician: "Mike Johnson",
      priority: "High",
      status: "Scheduled",
      cost: 850.00
    },
    {
      id: "MAINT-002",
      equipment: "Haul Truck KOM 930E",
      equipmentId: "EQ-002",
      type: "Corrective",
      description: "Engine diagnostic and repair",
      scheduledDate: "2024-01-20",
      estimatedDuration: "8 hours",
      assignedTechnician: "Robert Brown",
      priority: "Critical",
      status: "In Progress",
      cost: 2400.00
    },
    {
      id: "MAINT-003",
      equipment: "Drill Rig Atlas Copco",
      equipmentId: "EQ-003",
      type: "Preventive",
      description: "Drill bit replacement and calibration",
      scheduledDate: "2024-02-08",
      estimatedDuration: "3 hours",
      assignedTechnician: "Sarah Wilson",
      priority: "Medium",
      status: "Scheduled",
      cost: 650.00
    }
  ]

  const assetPerformance = [
    {
      category: "Heavy Equipment",
      totalAssets: 28,
      operational: 24,
      maintenance: 3,
      down: 1,
      avgUtilization: 87.5,
      avgEfficiency: 91.2,
      totalValue: 18500000
    },
    {
      category: "Light Vehicles",
      totalAssets: 45,
      operational: 42,
      maintenance: 2,
      down: 1,
      avgUtilization: 78.3,
      avgEfficiency: 88.7,
      totalValue: 2250000
    },
    {
      category: "Processing Equipment",
      totalAssets: 15,
      operational: 14,
      maintenance: 1,
      down: 0,
      avgUtilization: 94.2,
      avgEfficiency: 96.8,
      totalValue: 12800000
    }
  ]

  const statusOptions = ["all", "Operational", "Maintenance", "Down", "Scheduled"]

  const filteredEquipment = equipmentAssets.filter(equipment => {
    const matchesSearch = equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipment.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || equipment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Operational":
        return <Badge className="bg-green-100 text-green-800">Operational</Badge>
      case "Maintenance":
        return <Badge className="bg-orange-100 text-orange-800">Maintenance</Badge>
      case "Down":
        return <Badge variant="destructive">Down</Badge>
      case "Scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
      case "In Progress":
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "Critical":
        return <Badge variant="destructive">Critical</Badge>
      case "High":
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const totalAssets = assetPerformance.reduce((sum, category) => sum + category.totalAssets, 0)
  const totalValue = assetPerformance.reduce((sum, category) => sum + category.totalValue, 0)
  const operationalAssets = assetPerformance.reduce((sum, category) => sum + category.operational, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Asset Management</h2>
        <p className="text-muted-foreground">Comprehensive equipment and asset lifecycle management</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Asset Overview</TabsTrigger>
          <TabsTrigger value="equipment">Equipment Tracking</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="performance">Performance Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
                <Truck className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalAssets}</div>
                <p className="text-xs text-muted-foreground">Active equipment units</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Operational</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{operationalAssets}</div>
                <p className="text-xs text-muted-foreground">Currently operational</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Asset Value</CardTitle>
                <DollarSign className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  ${(totalValue / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs text-muted-foreground">Total asset value</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Utilization Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {(assetPerformance.reduce((sum, cat) => sum + cat.avgUtilization, 0) / assetPerformance.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground">Average utilization</p>
              </CardContent>
            </Card>
          </div>

          {/* Asset Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Categories Overview</CardTitle>
              <CardDescription>Performance summary by asset category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {assetPerformance.map((category, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{category.category}</h4>
                        <p className="text-sm text-gray-600">
                          {category.totalAssets} total assets • ${(category.totalValue / 1000000).toFixed(1)}M value
                        </p>
                      </div>
                      <Badge variant="outline">
                        {((category.operational / category.totalAssets) * 100).toFixed(1)}% operational
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Operational:</span>
                        <p className="font-medium text-green-600">{category.operational}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Maintenance:</span>
                        <p className="font-medium text-orange-600">{category.maintenance}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Down:</span>
                        <p className="font-medium text-red-600">{category.down}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Utilization:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={category.avgUtilization} className="flex-1 h-2" />
                          <span className="text-xs">{category.avgUtilization.toFixed(1)}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500">Efficiency:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={category.avgEfficiency} className="flex-1 h-2" />
                          <span className="text-xs">{category.avgEfficiency.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Equipment Tracking</CardTitle>
              <CardDescription>Real-time equipment status and performance monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search equipment..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map(status => (
                      <SelectItem key={status} value={status}>
                        {status === "all" ? "All Status" : status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Equipment ID</TableHead>
                      <TableHead>Name & Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Operator</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead>Utilization</TableHead>
                      <TableHead>Efficiency</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEquipment.map((equipment) => (
                      <TableRow key={equipment.id}>
                        <TableCell className="font-medium">{equipment.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{equipment.name}</div>
                            <div className="text-sm text-muted-foreground">{equipment.type}</div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(equipment.status)}</TableCell>
                        <TableCell>{equipment.location}</TableCell>
                        <TableCell>{equipment.operator}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{equipment.hoursUsed}h / {equipment.maxHours}h</div>
                            <Progress 
                              value={(equipment.hoursUsed / equipment.maxHours) * 100} 
                              className="h-2" 
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            equipment.utilization >= 80 ? 'text-green-600' : 
                            equipment.utilization >= 60 ? 'text-orange-600' : 'text-red-600'
                          }`}>
                            {equipment.utilization.toFixed(1)}%
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`font-medium ${
                            equipment.efficiency >= 90 ? 'text-green-600' : 
                            equipment.efficiency >= 70 ? 'text-orange-600' : 'text-red-600'
                          }`}>
                            {equipment.efficiency.toFixed(1)}%
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>${(equipment.value / 1000).toFixed(0)}K</div>
                            <div className="text-muted-foreground">{equipment.depreciation.toFixed(1)}% dep.</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">View Details</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Schedule</CardTitle>
              <CardDescription>Upcoming and ongoing maintenance activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceSchedule.map((maintenance) => (
                  <div key={maintenance.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium">{maintenance.id}</span>
                          <Badge variant="outline">{maintenance.type}</Badge>
                        </div>
                        <h4 className="font-medium">{maintenance.equipment}</h4>
                        <p className="text-sm text-gray-600">{maintenance.description}</p>
                      </div>
                      <div className="flex space-x-2">
                        {getPriorityBadge(maintenance.priority)}
                        {getStatusBadge(maintenance.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Scheduled Date:</span>
                        <p className="font-medium">{maintenance.scheduledDate}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <p className="font-medium">{maintenance.estimatedDuration}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Technician:</span>
                        <p className="font-medium">{maintenance.assignedTechnician}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Est. Cost:</span>
                        <p className="font-medium">${maintenance.cost.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">Edit Schedule</Button>
                      <Button size="sm">View Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Asset Utilization Trends</CardTitle>
                <CardDescription>Equipment utilization over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {equipmentAssets.slice(0, 4).map((equipment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{equipment.name}</span>
                        <span className="text-sm">{equipment.utilization.toFixed(1)}%</span>
                      </div>
                      <Progress value={equipment.utilization} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Cost Analysis</CardTitle>
                <CardDescription>Monthly maintenance expenditure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Preventive Maintenance</span>
                    <span className="font-bold text-green-600">$12,450</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Corrective Maintenance</span>
                    <span className="font-bold text-orange-600">$8,750</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Emergency Repairs</span>
                    <span className="font-bold text-red-600">$3,200</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border-t-2 border-blue-500">
                    <span className="font-bold">Total Monthly Cost</span>
                    <span className="font-bold text-blue-600">$24,400</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
