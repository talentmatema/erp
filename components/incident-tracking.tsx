"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, TrendingUp, TrendingDown, Calendar, Target, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function IncidentTracking() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [timeFilter, setTimeFilter] = useState("30days")

  const incidents = [
    {
      id: "INC-2024-008",
      type: "Near Miss",
      severity: "High",
      location: "Underground Level 3",
      description: "Worker almost struck by falling rock",
      reportedDate: "2024-01-16",
      status: "Under Investigation",
      investigator: "Sarah Johnson",
      dueDate: "2024-01-23",
      corrective_actions: 3,
      completed_actions: 1,
      reportedBy: "John Smith"
    },
    {
      id: "INC-2024-007",
      type: "Environmental",
      severity: "Medium",
      location: "Tailings Dam",
      description: "Elevated turbidity levels in monitoring well",
      reportedDate: "2024-01-15",
      status: "Corrective Actions",
      investigator: "Mike Chen",
      dueDate: "2024-01-22",
      corrective_actions: 5,
      completed_actions: 4,
      reportedBy: "Environmental Team"
    },
    {
      id: "INC-2024-006",
      type: "Health",
      severity: "Medium",
      location: "Processing Plant",
      description: "Elevated dust levels in crusher area",
      reportedDate: "2024-01-14",
      status: "Closed",
      investigator: "Dr. Lisa Park",
      dueDate: "2024-01-21",
      corrective_actions: 4,
      completed_actions: 4,
      reportedBy: "Health Officer"
    },
    {
      id: "INC-2024-005",
      type: "Safety",
      severity: "Low",
      location: "Maintenance Workshop",
      description: "Minor cut during equipment maintenance",
      reportedDate: "2024-01-12",
      status: "Closed",
      investigator: "Tom Wilson",
      dueDate: "2024-01-19",
      corrective_actions: 2,
      completed_actions: 2,
      reportedBy: "Maintenance Team"
    },
    {
      id: "INC-2024-004",
      type: "Near Miss",
      severity: "Medium",
      location: "Surface Operations",
      description: "Vehicle near collision at intersection",
      reportedDate: "2024-01-10",
      status: "Closed",
      investigator: "Sarah Johnson",
      dueDate: "2024-01-17",
      corrective_actions: 3,
      completed_actions: 3,
      reportedBy: "Security Team"
    }
  ]

  const correctiveActions = [
    {
      id: "CA-2024-015",
      incidentId: "INC-2024-008",
      action: "Install additional rock mesh in affected area",
      assignedTo: "Maintenance Team",
      dueDate: "2024-01-20",
      status: "In Progress",
      priority: "High",
      progress: 60
    },
    {
      id: "CA-2024-014",
      incidentId: "INC-2024-008",
      action: "Conduct geological assessment of tunnel stability",
      assignedTo: "Geological Team",
      dueDate: "2024-01-25",
      status: "Assigned",
      priority: "High",
      progress: 0
    },
    {
      id: "CA-2024-013",
      incidentId: "INC-2024-007",
      action: "Repair seepage in tailings dam liner",
      assignedTo: "Engineering Team",
      dueDate: "2024-01-18",
      status: "Complete",
      priority: "Critical",
      progress: 100
    },
    {
      id: "CA-2024-012",
      incidentId: "INC-2024-007",
      action: "Increase monitoring frequency for MW-03",
      assignedTo: "Environmental Team",
      dueDate: "2024-01-17",
      status: "Complete",
      priority: "Medium",
      progress: 100
    }
  ]

  const kpiData = [
    {
      title: "Total Incidents (YTD)",
      value: "34",
      change: "-15%",
      trend: "down",
      target: "< 40"
    },
    {
      title: "Open Incidents",
      value: "8",
      change: "+2",
      trend: "up",
      target: "< 5"
    },
    {
      title: "Avg. Resolution Time",
      value: "6.2 days",
      change: "-1.3 days",
      trend: "down",
      target: "< 7 days"
    },
    {
      title: "Action Completion Rate",
      value: "87%",
      change: "+5%",
      trend: "up",
      target: "> 90%"
    }
  ]

  const incidentTrends = [
    { month: "Oct", safety: 4, environmental: 2, health: 1, nearMiss: 8 },
    { month: "Nov", safety: 3, environmental: 1, health: 2, nearMiss: 12 },
    { month: "Dec", safety: 2, environmental: 3, health: 1, nearMiss: 15 },
    { month: "Jan", safety: 1, environmental: 1, health: 1, nearMiss: 5 }
  ]

  const statusOptions = ["all", "Open", "Under Investigation", "Corrective Actions", "Closed", "Overdue"]

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Open":
        return <Badge className="bg-blue-100 text-blue-800">Open</Badge>
      case "Under Investigation":
        return <Badge className="bg-orange-100 text-orange-800">Under Investigation</Badge>
      case "Corrective Actions":
        return <Badge className="bg-purple-100 text-purple-800">Corrective Actions</Badge>
      case "Closed":
        return <Badge className="bg-green-100 text-green-800">Closed</Badge>
      case "Overdue":
        return <Badge variant="destructive">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "High":
        return <Badge variant="destructive">High</Badge>
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Incident Tracking & Analytics</h2>
        <p className="text-muted-foreground">Monitor incident trends and track corrective actions</p>
      </div>

      <Tabs defaultValue="tracking" className="space-y-6">
        <TabsList>
          <TabsTrigger value="tracking">Incident Tracking</TabsTrigger>
          <TabsTrigger value="actions">Corrective Actions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics & Trends</TabsTrigger>
          <TabsTrigger value="kpi">KPI Dashboard</TabsTrigger>
        </TabsList>

        <TabsContent value="tracking" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {kpiData.map((kpi, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                  {kpi.trend === "up" ? (
                    <TrendingUp className={`h-4 w-4 ${kpi.title.includes("Open") ? "text-red-500" : "text-green-500"}`} />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-green-500" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpi.value}</div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <span className={kpi.trend === "up" && kpi.title.includes("Open") ? "text-red-500" : "text-green-500"}>
                      {kpi.change}
                    </span>
                    <span>from last month</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Target: {kpi.target}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Incident Tracking Table */}
          <Card>
            <CardHeader>
              <CardTitle>Incident Status Tracking</CardTitle>
              <CardDescription>Monitor all incidents from reporting to closure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search incidents..."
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
                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Time period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="90days">Last 90 days</SelectItem>
                    <SelectItem value="ytd">Year to date</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Incident ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions Progress</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredIncidents.map((incident) => (
                      <TableRow key={incident.id}>
                        <TableCell className="font-medium">{incident.id}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{incident.type}</Badge>
                        </TableCell>
                        <TableCell>{getSeverityBadge(incident.severity)}</TableCell>
                        <TableCell>{incident.location}</TableCell>
                        <TableCell className="max-w-xs truncate">{incident.description}</TableCell>
                        <TableCell>{getStatusBadge(incident.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress 
                              value={(incident.completed_actions / incident.corrective_actions) * 100} 
                              className="w-16 h-2" 
                            />
                            <span className="text-xs">
                              {incident.completed_actions}/{incident.corrective_actions}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{incident.dueDate}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="actions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Corrective Actions Tracking</CardTitle>
              <CardDescription>Monitor implementation of corrective and preventive actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {correctiveActions.map((action) => (
                  <div key={action.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-sm">{action.id}</span>
                          <Badge variant="outline">Related: {action.incidentId}</Badge>
                        </div>
                        <h4 className="font-medium">{action.action}</h4>
                      </div>
                      <div className="flex space-x-2">
                        {getPriorityBadge(action.priority)}
                        {getStatusBadge(action.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Assigned to:</span>
                        <p className="font-medium">{action.assignedTo}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Due Date:</span>
                        <p className="font-medium">{action.dueDate}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Progress:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={action.progress} className="flex-1 h-2" />
                          <span className="text-xs font-medium">{action.progress}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">Update Progress</Button>
                      <Button size="sm">View Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Incident Trends by Type</CardTitle>
                <CardDescription>Monthly incident trends by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {incidentTrends.map((trend, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">{trend.month} 2024</span>
                      <div className="flex space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span>Safety: {trend.safety}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span>Env: {trend.environmental}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span>Health: {trend.health}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                          <span>Near Miss: {trend.nearMiss}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key safety performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Lost Time Injury Frequency Rate</span>
                      <span className="text-sm font-bold">2.1</span>
                    </div>
                    <Progress value={21} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Target: &lt; 1.0 per million hours</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Total Recordable Injury Rate</span>
                      <span className="text-sm font-bold">4.8</span>
                    </div>
                    <Progress value={48} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Target: &lt; 3.0 per million hours</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Near Miss Reporting Rate</span>
                      <span className="text-sm font-bold text-green-600">15.2</span>
                    </div>
                    <Progress value={76} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Target: &gt; 10.0 per million hours</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Investigation Completion Rate</span>
                      <span className="text-sm font-bold text-green-600">94%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Target: &gt; 95% within timeline</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="kpi" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                  Critical Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Days without LTI</span>
                  <span className="font-bold text-green-600">45</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">High severity incidents</span>
                  <span className="font-bold text-red-600">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Environmental incidents</span>
                  <span className="font-bold text-orange-600">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Overdue investigations</span>
                  <span className="font-bold">0</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2 text-blue-500" />
                  Performance Targets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">LTIFR Target</span>
                  <span className="font-bold">&lt; 1.0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Investigation Timeline</span>
                  <span className="font-bold">&lt; 7 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Action Completion</span>
                  <span className="font-bold">&gt; 90%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Near Miss Reporting</span>
                  <span className="font-bold">&gt; 10/month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                  Current Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">System Compliance</span>
                  <Badge className="bg-green-100 text-green-800">98%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Training Current</span>
                  <Badge className="bg-blue-100 text-blue-800">87%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Audit Status</span>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">System Status</span>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
