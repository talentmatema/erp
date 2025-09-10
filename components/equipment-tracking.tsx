"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Hammer, MapPin, Clock, AlertTriangle, CheckCircle, Wrench, Calendar } from "lucide-react"

export default function EquipmentTracking() {
  const equipmentData = [
    {
      id: "EQ-001",
      name: "Excavator CAT 390F",
      type: "Heavy Machinery",
      location: "Pit A - Section 12",
      status: "operational",
      efficiency: 94,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      operatingHours: 1247,
      fuelLevel: 78,
      operator: "John Smith",
    },
    {
      id: "EQ-002",
      name: "Haul Truck Komatsu 930E",
      type: "Transport",
      location: "Haul Road B",
      status: "operational",
      efficiency: 89,
      lastMaintenance: "2024-01-08",
      nextMaintenance: "2024-02-08",
      operatingHours: 2156,
      fuelLevel: 45,
      operator: "Maria Garcia",
    },
    {
      id: "EQ-003",
      name: "Drill Rig Atlas Copco",
      type: "Drilling",
      location: "Maintenance Bay",
      status: "maintenance",
      efficiency: 0,
      lastMaintenance: "2024-01-15",
      nextMaintenance: "2024-01-16",
      operatingHours: 3421,
      fuelLevel: 0,
      operator: "Under Maintenance",
    },
    {
      id: "EQ-004",
      name: "Loader CAT 994K",
      type: "Loading",
      location: "Pit C - Section 8",
      status: "warning",
      efficiency: 76,
      lastMaintenance: "2023-12-20",
      nextMaintenance: "2024-01-20",
      operatingHours: 1876,
      fuelLevel: 23,
      operator: "David Chen",
    },
    {
      id: "EQ-005",
      name: "Crusher Primary",
      type: "Processing",
      location: "Processing Plant",
      status: "operational",
      efficiency: 92,
      lastMaintenance: "2024-01-12",
      nextMaintenance: "2024-02-12",
      operatingHours: 987,
      fuelLevel: 100,
      operator: "Processing Team",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "warning":
        return "bg-orange-100 text-orange-800"
      case "offline":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "maintenance":
        return <Wrench className="w-4 h-4 text-yellow-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-orange-600" />
      case "offline":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      default:
        return <CheckCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const maintenanceSchedule = [
    {
      equipmentId: "EQ-003",
      equipmentName: "Drill Rig Atlas Copco",
      type: "Scheduled Maintenance",
      date: "2024-01-16",
      duration: "4 hours",
      technician: "Mike Johnson",
      priority: "high",
    },
    {
      equipmentId: "EQ-004",
      equipmentName: "Loader CAT 994K",
      type: "Preventive Maintenance",
      date: "2024-01-20",
      duration: "6 hours",
      technician: "Sarah Wilson",
      priority: "medium",
    },
    {
      equipmentId: "EQ-001",
      equipmentName: "Excavator CAT 390F",
      type: "Routine Inspection",
      date: "2024-02-10",
      duration: "2 hours",
      technician: "Tom Brown",
      priority: "low",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Equipment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Equipment</p>
                <p className="text-2xl font-bold text-gray-900">{equipmentData.length}</p>
                <p className="text-sm text-blue-600">Active units</p>
              </div>
              <Hammer className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Operational</p>
                <p className="text-2xl font-bold text-gray-900">
                  {equipmentData.filter((eq) => eq.status === "operational").length}
                </p>
                <p className="text-sm text-green-600">Running normally</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Under Maintenance</p>
                <p className="text-2xl font-bold text-gray-900">
                  {equipmentData.filter((eq) => eq.status === "maintenance").length}
                </p>
                <p className="text-sm text-yellow-600">Scheduled work</p>
              </div>
              <Wrench className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Efficiency</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(equipmentData.reduce((acc, eq) => acc + eq.efficiency, 0) / equipmentData.length)}%
                </p>
                <p className="text-sm text-green-600">Fleet performance</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="equipment" className="space-y-4">
        <TabsList>
          <TabsTrigger value="equipment">Equipment Status</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance Schedule</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="equipment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Equipment Fleet Status</CardTitle>
              <CardDescription>Real-time monitoring of all mining equipment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {equipmentData.map((equipment) => (
                  <div key={equipment.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Hammer className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{equipment.name}</h3>
                          <p className="text-sm text-gray-600">
                            {equipment.type} • ID: {equipment.id}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center mt-1">
                            <MapPin className="w-3 h-3 mr-1" />
                            {equipment.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(equipment.status)}
                        <Badge className={getStatusColor(equipment.status)}>{equipment.status}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Efficiency:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={equipment.efficiency} className="flex-1 h-2" />
                          <span className="text-sm font-bold">{equipment.efficiency}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Fuel Level:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={equipment.fuelLevel} className="flex-1 h-2" />
                          <span className="text-sm font-bold">{equipment.fuelLevel}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Operating Hours:</span>
                        <div className="text-lg font-bold">{equipment.operatingHours}h</div>
                      </div>
                      <div>
                        <span className="font-medium">Operator:</span>
                        <div className="text-sm">{equipment.operator}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>Last Maintenance: {equipment.lastMaintenance}</span>
                        <span>Next Due: {equipment.nextMaintenance}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Button size="sm">Schedule Maintenance</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Schedule</CardTitle>
              <CardDescription>Upcoming maintenance activities and schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {maintenanceSchedule.map((maintenance, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{maintenance.equipmentName}</h4>
                          <p className="text-sm text-gray-600">{maintenance.type}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          maintenance.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : maintenance.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }
                      >
                        {maintenance.priority} priority
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>
                        <div className="flex items-center mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {maintenance.date}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span>
                        <div className="mt-1">{maintenance.duration}</div>
                      </div>
                      <div>
                        <span className="font-medium">Technician:</span>
                        <div className="mt-1">{maintenance.technician}</div>
                      </div>
                      <div>
                        <span className="font-medium">Equipment ID:</span>
                        <div className="mt-1">{maintenance.equipmentId}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Equipment Utilization</CardTitle>
                <CardDescription>Average utilization rates by equipment type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Heavy Machinery</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={94} className="w-20 h-2" />
                      <span className="text-sm font-medium">94%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Transport</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={89} className="w-20 h-2" />
                      <span className="text-sm font-medium">89%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Drilling</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={76} className="w-20 h-2" />
                      <span className="text-sm font-medium">76%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Processing</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={92} className="w-20 h-2" />
                      <span className="text-sm font-medium">92%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Costs</CardTitle>
                <CardDescription>Monthly maintenance expenditure breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Preventive Maintenance</span>
                    <span className="text-sm font-medium">$45,200</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Emergency Repairs</span>
                    <span className="text-sm font-medium">$12,800</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Parts & Materials</span>
                    <span className="text-sm font-medium">$28,500</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Labor Costs</span>
                    <span className="text-sm font-medium">$34,100</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Monthly Cost</span>
                      <span>$120,600</span>
                    </div>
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
