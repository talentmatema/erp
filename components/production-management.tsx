"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Users, Hammer, Target, Clock, MapPin, Shield, FileText, Send } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface ProductionManagementProps {
  user: LoginUser
}

export default function ProductionManagement({ user }: ProductionManagementProps) {
  const [selectedShift, setSelectedShift] = useState("current")
  const [selectedArea, setSelectedArea] = useState("all")
  const [issueReport, setIssueReport] = useState({
    title: "",
    description: "",
    priority: "",
    location: "",
    equipment: "",
    shift: "",
  })
  const [workInstruction, setWorkInstruction] = useState({
    title: "",
    description: "",
    assignedTo: "",
    shift: "",
    priority: "",
    deadline: "",
    location: "",
  })

  // Production data
  const productionData = {
    daily: {
      target: 3000,
      actual: 2847,
      percentage: 94.9,
    },
    shifts: [
      { id: "morning", name: "Morning Shift", time: "06:00 - 14:00", production: 1124, target: 1000, status: "active" },
      {
        id: "afternoon",
        name: "Afternoon Shift",
        time: "14:00 - 22:00",
        production: 987,
        target: 1000,
        status: "completed",
      },
      { id: "night", name: "Night Shift", time: "22:00 - 06:00", production: 736, target: 1000, status: "upcoming" },
    ],
    areas: [
      { id: "shaft-a", name: "Shaft A", production: 1245, target: 1200, efficiency: 103.8, status: "optimal" },
      { id: "shaft-b", name: "Shaft B", production: 892, target: 900, efficiency: 99.1, status: "good" },
      { id: "shaft-c", name: "Shaft C", production: 710, target: 900, efficiency: 78.9, status: "below-target" },
    ],
    equipment: [
      { id: "drill-001", name: "Drill Rig 001", status: "operational", efficiency: 96, location: "Shaft A" },
      { id: "drill-002", name: "Drill Rig 002", status: "maintenance", efficiency: 0, location: "Shaft B" },
      { id: "loader-001", name: "Loader 001", status: "operational", efficiency: 89, location: "Shaft A" },
      { id: "loader-002", name: "Loader 002", status: "operational", efficiency: 94, location: "Shaft C" },
      { id: "truck-001", name: "Haul Truck 001", status: "operational", efficiency: 91, location: "Surface" },
      { id: "truck-002", name: "Haul Truck 002", status: "operational", efficiency: 87, location: "Surface" },
    ],
    issues: [
      {
        id: "ISS-001",
        title: "Conveyor Belt Malfunction",
        description: "Belt stopped working during morning shift",
        priority: "high",
        status: "open",
        reportedBy: "MINER-001",
        reportedAt: "2024-01-15 08:30",
        location: "Shaft A",
      },
      {
        id: "ISS-002",
        title: "Ventilation System Issue",
        description: "Reduced airflow in tunnel section B-12",
        priority: "medium",
        status: "in-progress",
        reportedBy: "MINER-003",
        reportedAt: "2024-01-15 10:15",
        location: "Shaft B",
      },
    ],
    workInstructions: [
      {
        id: "WI-001",
        title: "Drill Pattern Setup - Shaft A",
        description: "Set up new drill pattern for blast holes in section A-15",
        assignedTo: "Morning Shift Team",
        priority: "high",
        status: "pending",
        createdBy: "CAPTAIN-001",
        deadline: "2024-01-16 12:00",
        location: "Shaft A",
      },
      {
        id: "WI-002",
        title: "Equipment Inspection",
        description: "Perform daily inspection on all haul trucks",
        assignedTo: "All Shifts",
        priority: "medium",
        status: "completed",
        createdBy: "CAPTAIN-002",
        deadline: "2024-01-15 18:00",
        location: "Surface",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "bg-green-100 text-green-800"
      case "good":
        return "bg-blue-100 text-blue-800"
      case "below-target":
        return "bg-red-100 text-red-800"
      case "operational":
        return "bg-green-100 text-green-800"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "open":
        return "bg-red-100 text-red-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "pending":
        return "bg-orange-100 text-orange-800"
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const canManageProduction =
    user.permissions.includes("production_full") || user.role === "Manager" || user.role === "Mine Captain"
  const canReportIssues = user.role === "Miner" || user.role === "Supervisor" || canManageProduction
  const canCreateInstructions = user.role === "Mine Captain" || user.role === "Manager"

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Issue reported:", issueReport)
    setIssueReport({
      title: "",
      description: "",
      priority: "",
      location: "",
      equipment: "",
      shift: "",
    })
    alert("Issue reported successfully!")
  }

  const handleInstructionSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Work instruction created:", workInstruction)
    setWorkInstruction({
      title: "",
      description: "",
      assignedTo: "",
      shift: "",
      priority: "",
      deadline: "",
      location: "",
    })
    alert("Work instruction created successfully!")
  }

  return (
    <div className="space-y-6">
      {/* Production Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Daily Production</p>
                <p className="text-2xl font-bold text-gray-900">{productionData.daily.actual} tons</p>
                <p className="text-sm text-green-600">Target: {productionData.daily.target} tons</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <div className="mt-4">
              <Progress value={productionData.daily.percentage} className="h-2" />
              <p className="text-xs text-gray-500 mt-1">{productionData.daily.percentage}% of target</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Miners</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
                <p className="text-sm text-blue-600">Across 3 shifts</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Equipment Efficiency</p>
                <p className="text-2xl font-bold text-gray-900">91.2%</p>
                <p className="text-sm text-green-600">+2.1% from yesterday</p>
              </div>
              <Hammer className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Safety Score</p>
                <p className="text-2xl font-bold text-gray-900">98.5%</p>
                <p className="text-sm text-green-600">0 incidents today</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="shifts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="shifts">Shift Management</TabsTrigger>
          <TabsTrigger value="areas">Production Areas</TabsTrigger>
          <TabsTrigger value="equipment">Equipment Status</TabsTrigger>
          {canReportIssues && <TabsTrigger value="issues">Issue Reporting</TabsTrigger>}
          {canCreateInstructions && <TabsTrigger value="instructions">Work Instructions</TabsTrigger>}
          {canManageProduction && <TabsTrigger value="planning">Production Planning</TabsTrigger>}
        </TabsList>

        {/* Shift Management */}
        <TabsContent value="shifts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shift Performance</CardTitle>
              <CardDescription>Current and recent shift production data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productionData.shifts.map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{shift.name}</h3>
                        <p className="text-sm text-gray-500">{shift.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{shift.production} tons</p>
                      <p className="text-sm text-gray-500">Target: {shift.target} tons</p>
                    </div>
                    <Badge className={getStatusColor(shift.status)}>{shift.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Production Areas */}
        <TabsContent value="areas" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Production Areas</CardTitle>
              <CardDescription>Performance by mining area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {productionData.areas.map((area) => (
                  <Card key={area.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{area.name}</h3>
                        <Badge className={getStatusColor(area.status)}>{area.status}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Production:</span>
                          <span className="font-medium">{area.production} tons</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Target:</span>
                          <span className="text-sm">{area.target} tons</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Efficiency:</span>
                          <span
                            className={`font-medium ${area.efficiency >= 100 ? "text-green-600" : area.efficiency >= 90 ? "text-blue-600" : "text-red-600"}`}
                          >
                            {area.efficiency}%
                          </span>
                        </div>
                      </div>
                      <Progress value={area.efficiency} className="h-2 mt-3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Equipment Status */}
        <TabsContent value="equipment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Equipment Status</CardTitle>
              <CardDescription>Real-time equipment monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productionData.equipment.map((equipment) => (
                  <div key={equipment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Hammer className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{equipment.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {equipment.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{equipment.efficiency}% efficiency</p>
                      <Badge className={getStatusColor(equipment.status)}>{equipment.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Issue Reporting */}
        {canReportIssues && (
          <TabsContent value="issues" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Report New Issue</CardTitle>
                  <CardDescription>Report problems or incidents during your shift</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleIssueSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="issue-title">Issue Title *</Label>
                      <Input
                        id="issue-title"
                        value={issueReport.title}
                        onChange={(e) => setIssueReport((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Brief description of the issue"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="issue-description">Detailed Description *</Label>
                      <Textarea
                        id="issue-description"
                        value={issueReport.description}
                        onChange={(e) => setIssueReport((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Provide detailed information about the issue"
                        rows={3}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="issue-priority">Priority *</Label>
                        <Select
                          value={issueReport.priority}
                          onValueChange={(value) => setIssueReport((prev) => ({ ...prev, priority: value }))}
                        >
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
                        <Label htmlFor="issue-location">Location *</Label>
                        <Select
                          value={issueReport.location}
                          onValueChange={(value) => setIssueReport((prev) => ({ ...prev, location: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select location" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="shaft-a">Shaft A</SelectItem>
                            <SelectItem value="shaft-b">Shaft B</SelectItem>
                            <SelectItem value="shaft-c">Shaft C</SelectItem>
                            <SelectItem value="surface">Surface</SelectItem>
                            <SelectItem value="processing">Processing Plant</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="issue-equipment">Equipment Involved</Label>
                      <Select
                        value={issueReport.equipment}
                        onValueChange={(value) => setIssueReport((prev) => ({ ...prev, equipment: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select equipment (if applicable)" />
                        </SelectTrigger>
                        <SelectContent>
                          {productionData.equipment.map((equipment) => (
                            <SelectItem key={equipment.id} value={equipment.id}>
                              {equipment.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" className="w-full flex items-center space-x-2">
                      <Send className="w-4 h-4" />
                      <span>Submit Issue Report</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Issues</CardTitle>
                  <CardDescription>Latest reported issues and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {productionData.issues.map((issue) => (
                      <div key={issue.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">{issue.title}</h4>
                          <div className="flex space-x-2">
                            <Badge className={getStatusColor(issue.priority)}>{issue.priority}</Badge>
                            <Badge className={getStatusColor(issue.status)}>{issue.status}</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{issue.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Reported by: {issue.reportedBy}</span>
                          <span>{issue.reportedAt}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {issue.location}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        {/* Work Instructions */}
        {canCreateInstructions && (
          <TabsContent value="instructions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create Work Instruction</CardTitle>
                  <CardDescription>Assign tasks and instructions to shift teams</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleInstructionSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="instruction-title">Instruction Title *</Label>
                      <Input
                        id="instruction-title"
                        value={workInstruction.title}
                        onChange={(e) => setWorkInstruction((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter instruction title"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="instruction-description">Detailed Instructions *</Label>
                      <Textarea
                        id="instruction-description"
                        value={workInstruction.description}
                        onChange={(e) => setWorkInstruction((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Provide detailed work instructions"
                        rows={4}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="instruction-assigned">Assign To *</Label>
                        <Select
                          value={workInstruction.assignedTo}
                          onValueChange={(value) => setWorkInstruction((prev) => ({ ...prev, assignedTo: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select team/shift" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning-shift">Morning Shift Team</SelectItem>
                            <SelectItem value="afternoon-shift">Afternoon Shift Team</SelectItem>
                            <SelectItem value="night-shift">Night Shift Team</SelectItem>
                            <SelectItem value="all-shifts">All Shifts</SelectItem>
                            <SelectItem value="maintenance-team">Maintenance Team</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="instruction-priority">Priority *</Label>
                        <Select
                          value={workInstruction.priority}
                          onValueChange={(value) => setWorkInstruction((prev) => ({ ...prev, priority: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="instruction-location">Location</Label>
                        <Select
                          value={workInstruction.location}
                          onValueChange={(value) => setWorkInstruction((prev) => ({ ...prev, location: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select location" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="shaft-a">Shaft A</SelectItem>
                            <SelectItem value="shaft-b">Shaft B</SelectItem>
                            <SelectItem value="shaft-c">Shaft C</SelectItem>
                            <SelectItem value="surface">Surface</SelectItem>
                            <SelectItem value="processing">Processing Plant</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="instruction-deadline">Deadline</Label>
                        <Input
                          id="instruction-deadline"
                          type="datetime-local"
                          value={workInstruction.deadline}
                          onChange={(e) => setWorkInstruction((prev) => ({ ...prev, deadline: e.target.value }))}
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full flex items-center space-x-2">
                      <FileText className="w-4 h-4" />
                      <span>Create Work Instruction</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Work Instructions</CardTitle>
                  <CardDescription>Current instructions and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {productionData.workInstructions.map((instruction) => (
                      <div key={instruction.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">{instruction.title}</h4>
                          <div className="flex space-x-2">
                            <Badge className={getStatusColor(instruction.priority)}>{instruction.priority}</Badge>
                            <Badge className={getStatusColor(instruction.status)}>{instruction.status}</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{instruction.description}</p>
                        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 mb-2">
                          <div>
                            <span className="font-medium">Assigned to:</span> {instruction.assignedTo}
                          </div>
                          <div>
                            <span className="font-medium">Deadline:</span> {instruction.deadline}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Created by: {instruction.createdBy}</span>
                          <span>
                            <MapPin className="w-3 h-3 inline mr-1" />
                            {instruction.location}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        {/* Production Planning */}
        {canManageProduction && (
          <TabsContent value="planning" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Production Planning</CardTitle>
                <CardDescription>Set targets and manage production schedules</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">Daily Targets</h3>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="shaft-a-target">Shaft A Target (tons)</Label>
                        <Input id="shaft-a-target" type="number" defaultValue="1200" />
                      </div>
                      <div>
                        <Label htmlFor="shaft-b-target">Shaft B Target (tons)</Label>
                        <Input id="shaft-b-target" type="number" defaultValue="900" />
                      </div>
                      <div>
                        <Label htmlFor="shaft-c-target">Shaft C Target (tons)</Label>
                        <Input id="shaft-c-target" type="number" defaultValue="900" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">Shift Assignments</h3>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="morning-crew">Morning Shift Crew Size</Label>
                        <Select defaultValue="52">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="48">48 miners</SelectItem>
                            <SelectItem value="52">52 miners</SelectItem>
                            <SelectItem value="56">56 miners</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="afternoon-crew">Afternoon Shift Crew Size</Label>
                        <Select defaultValue="50">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="46">46 miners</SelectItem>
                            <SelectItem value="50">50 miners</SelectItem>
                            <SelectItem value="54">54 miners</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="night-crew">Night Shift Crew Size</Label>
                        <Select defaultValue="54">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="50">50 miners</SelectItem>
                            <SelectItem value="54">54 miners</SelectItem>
                            <SelectItem value="58">58 miners</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button>Update Targets</Button>
                  <Button variant="outline">Schedule Maintenance</Button>
                  <Button variant="outline">Generate Report</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
