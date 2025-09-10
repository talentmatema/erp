"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Search, Plus, Wrench, CalendarIcon, Clock, AlertTriangle, CheckCircle } from 'lucide-react'
import { format } from "date-fns"

export default function MaintenanceScheduling() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [date, setDate] = useState<Date>()

  const maintenanceSchedule = [
    {
      id: "MAINT-001",
      equipment: "Excavator CAT 390F",
      equipmentId: "EQ-001",
      type: "Preventive",
      description: "Hydraulic system inspection and oil change",
      scheduledDate: "2024-01-18",
      estimatedDuration: "4 hours",
      assignedTechnician: "Mike Johnson",
      priority: "High",
      status: "Scheduled",
      lastMaintenance: "2023-12-18",
      cost: 850.00
    },
    {
      id: "MAINT-002",
      equipment: "Haul Truck KOM 930E",
      equipmentId: "EQ-002",
      type: "Corrective",
      description: "Engine diagnostic and repair",
      scheduledDate: "2024-01-16",
      estimatedDuration: "8 hours",
      assignedTechnician: "Robert Brown",
      priority: "Critical",
      status: "In Progress",
      lastMaintenance: "2023-11-20",
      cost: 2400.00
    },
    {
      id: "MAINT-003",
      equipment: "Drill Rig Atlas Copco",
      equipmentId: "EQ-003",
      type: "Preventive",
      description: "Drill bit replacement and calibration",
      scheduledDate: "2024-01-20",
      estimatedDuration: "3 hours",
      assignedTechnician: "Sarah Wilson",
      priority: "Medium",
      status: "Scheduled",
      lastMaintenance: "2024-01-05",
      cost: 650.00
    },
    {
      id: "MAINT-004",
      equipment: "Bulldozer CAT D11T",
      equipmentId: "EQ-004",
      type: "Emergency",
      description: "Track replacement due to damage",
      scheduledDate: "2024-01-17",
      estimatedDuration: "12 hours",
      assignedTechnician: "Mike Johnson",
      priority: "Critical",
      status: "Completed",
      lastMaintenance: "2024-01-17",
      cost: 4500.00
    },
    {
      id: "MAINT-005",
      equipment: "Loader CAT 994K",
      equipmentId: "EQ-005",
      type: "Preventive",
      description: "Tire inspection and rotation",
      scheduledDate: "2024-01-22",
      estimatedDuration: "2 hours",
      assignedTechnician: "Lisa Davis",
      priority: "Low",
      status: "Scheduled",
      lastMaintenance: "2023-12-22",
      cost: 300.00
    }
  ]

  const technicians = [
    {
      id: "TECH-001",
      name: "Mike Johnson",
      specialization: "Heavy Equipment",
      currentWorkload: 75,
      certifications: ["Hydraulics", "Engine Repair", "Electrical Systems"],
      availability: "Available"
    },
    {
      id: "TECH-002",
      name: "Robert Brown",
      specialization: "Diesel Engines",
      currentWorkload: 90,
      certifications: ["Engine Diagnostics", "Transmission Repair"],
      availability: "Busy"
    },
    {
      id: "TECH-003",
      name: "Sarah Wilson",
      specialization: "Drilling Equipment",
      currentWorkload: 60,
      certifications: ["Drilling Systems", "Pneumatics"],
      availability: "Available"
    },
    {
      id: "TECH-004",
      name: "Lisa Davis",
      specialization: "General Maintenance",
      currentWorkload: 45,
      certifications: ["Basic Maintenance", "Safety Procedures"],
      availability: "Available"
    }
  ]

  const maintenanceHistory = [
    {
      date: "2024-01-15",
      equipment: "Conveyor Belt System",
      type: "Preventive",
      cost: 1200.00,
      technician: "Mike Johnson",
      duration: "6 hours"
    },
    {
      date: "2024-01-12",
      equipment: "Crusher Unit",
      type: "Corrective",
      cost: 3500.00,
      technician: "Robert Brown",
      duration: "10 hours"
    },
    {
      date: "2024-01-10",
      equipment: "Water Pump System",
      type: "Emergency",
      cost: 800.00,
      technician: "Sarah Wilson",
      duration: "4 hours"
    }
  ]

  const statusOptions = ["all", "Scheduled", "In Progress", "Completed", "Overdue", "Cancelled"]

  const filteredSchedule = maintenanceSchedule.filter(item => {
    const matchesSearch = item.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.assignedTechnician.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || item.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
      case "In Progress":
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>
      case "Completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "Overdue":
        return <Badge variant="destructive">Overdue</Badge>
      case "Cancelled":
        return <Badge variant="secondary">Cancelled</Badge>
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

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Preventive":
        return <Badge className="bg-blue-100 text-blue-800">Preventive</Badge>
      case "Corrective":
        return <Badge className="bg-orange-100 text-orange-800">Corrective</Badge>
      case "Emergency":
        return <Badge variant="destructive">Emergency</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const scheduledCount = maintenanceSchedule.filter(item => item.status === "Scheduled").length
  const inProgressCount = maintenanceSchedule.filter(item => item.status === "In Progress").length
  const totalCost = maintenanceSchedule.reduce((sum, item) => sum + item.cost, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold">Maintenance Scheduling</h2>
          <p className="text-muted-foreground">Schedule and track equipment maintenance activities</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Schedule Maintenance
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Schedule New Maintenance</DialogTitle>
              <DialogDescription>Create a new maintenance schedule for equipment.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="equipment">Equipment</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select equipment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eq-001">Excavator CAT 390F</SelectItem>
                      <SelectItem value="eq-002">Haul Truck KOM 930E</SelectItem>
                      <SelectItem value="eq-003">Drill Rig Atlas Copco</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="type">Maintenance Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="preventive">Preventive</SelectItem>
                      <SelectItem value="corrective">Corrective</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the maintenance work..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Scheduled Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="duration">Estimated Duration</Label>
                  <Input id="duration" placeholder="e.g., 4 hours" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="technician">Assigned Technician</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select technician" />
                    </SelectTrigger>
                    <SelectContent>
                      {technicians.map(tech => (
                        <SelectItem key={tech.id} value={tech.id}>
                          {tech.name} - {tech.specialization}
                        </SelectItem>
                      ))}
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
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="cost">Estimated Cost ($)</Label>
                <Input id="cost" type="number" step="0.01" />
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit">Schedule Maintenance</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <CalendarIcon className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{scheduledCount}</div>
            <p className="text-xs text-muted-foreground">Upcoming maintenance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Wrench className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{inProgressCount}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCost.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Techs</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {technicians.filter(tech => tech.availability === "Available").length}
            </div>
            <p className="text-xs text-muted-foreground">Ready for assignment</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Maintenance Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Maintenance Schedule</CardTitle>
            <CardDescription>Upcoming and ongoing maintenance activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search maintenance..."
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

            <div className="space-y-4">
              {filteredSchedule.map((item) => (
                <div key={item.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium">{item.equipment}</h4>
                      <p className="text-sm text-muted-foreground">{item.id}</p>
                    </div>
                    <div className="flex space-x-2">
                      {getStatusBadge(item.status)}
                      {getPriorityBadge(item.priority)}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <div className="mt-1">{getTypeBadge(item.type)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Scheduled:</span>
                      <p className="font-medium">{item.scheduledDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <p className="font-medium">{item.estimatedDuration}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Technician:</span>
                      <p className="font-medium">{item.assignedTechnician}</p>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <span className="text-muted-foreground text-sm">Description:</span>
                    <p className="text-sm">{item.description}</p>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Cost: ${item.cost.toLocaleString()}</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button size="sm">View Details</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technician Availability */}
        <Card>
          <CardHeader>
            <CardTitle>Technician Availability</CardTitle>
            <CardDescription>Current technician status and workload</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {technicians.map((tech, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{tech.name}</h4>
                      <p className="text-sm text-muted-foreground">{tech.specialization}</p>
                    </div>
                    <Badge variant={tech.availability === "Available" ? "default" : "secondary"}>
                      {tech.availability}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Workload:</span>
                      <span>{tech.currentWorkload}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          tech.currentWorkload >= 90 ? 'bg-red-500' : 
                          tech.currentWorkload >= 70 ? 'bg-orange-500' : 
                          'bg-green-500'
                        }`}
                        style={{ width: `${tech.currentWorkload}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <span className="text-xs text-muted-foreground">Certifications:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {tech.certifications.slice(0, 2).map((cert, certIndex) => (
                        <Badge key={certIndex} variant="outline" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                      {tech.certifications.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{tech.certifications.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Maintenance History</CardTitle>
          <CardDescription>Recently completed maintenance activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceHistory.map((history, index) => (
                  <TableRow key={index}>
                    <TableCell>{history.date}</TableCell>
                    <TableCell className="font-medium">{history.equipment}</TableCell>
                    <TableCell>{getTypeBadge(history.type)}</TableCell>
                    <TableCell>{history.technician}</TableCell>
                    <TableCell>{history.duration}</TableCell>
                    <TableCell>${history.cost.toLocaleString()}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">View Report</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
