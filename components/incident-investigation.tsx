"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, FileText, Users, Clock, AlertTriangle, CheckCircle, Eye, Target } from 'lucide-react'

export default function IncidentInvestigation() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const investigations = [
    {
      id: "INV-2024-008",
      incidentId: "INC-2024-008",
      title: "Near Miss - Falling Rock Underground Level 3",
      investigator: "Sarah Johnson",
      status: "In Progress",
      priority: "Critical",
      assignedDate: "2024-01-16",
      dueDate: "2024-01-23",
      progress: 65,
      type: "Near Miss",
      location: "Underground Level 3"
    },
    {
      id: "INV-2024-007",
      incidentId: "INC-2024-007",
      title: "Environmental - Elevated Turbidity Tailings Dam",
      investigator: "Mike Chen",
      status: "Under Review",
      priority: "High",
      assignedDate: "2024-01-15",
      dueDate: "2024-01-22",
      progress: 90,
      type: "Environmental",
      location: "Tailings Dam"
    },
    {
      id: "INV-2024-006",
      incidentId: "INC-2024-006",
      title: "Health - Elevated Dust Levels Processing Plant",
      investigator: "Dr. Lisa Park",
      status: "Complete",
      priority: "Medium",
      assignedDate: "2024-01-12",
      dueDate: "2024-01-19",
      progress: 100,
      type: "Health",
      location: "Processing Plant"
    },
    {
      id: "INV-2024-005",
      incidentId: "INC-2024-005",
      title: "Safety - Equipment Malfunction Conveyor Belt",
      investigator: "Tom Wilson",
      status: "Complete",
      priority: "Medium",
      assignedDate: "2024-01-10",
      dueDate: "2024-01-17",
      progress: 100,
      type: "Safety",
      location: "Processing Plant"
    }
  ]

  const investigationTeam = [
    {
      name: "Sarah Johnson",
      role: "Lead Safety Investigator",
      specialization: "Underground Operations",
      activeInvestigations: 2,
      completedInvestigations: 15,
      certification: "ICAM Certified"
    },
    {
      name: "Mike Chen",
      role: "Environmental Specialist",
      specialization: "Environmental Impact",
      activeInvestigations: 1,
      completedInvestigations: 12,
      certification: "Environmental Auditor"
    },
    {
      name: "Dr. Lisa Park",
      role: "Occupational Health Officer",
      specialization: "Health & Hygiene",
      activeInvestigations: 1,
      completedInvestigations: 18,
      certification: "Occupational Hygienist"
    },
    {
      name: "Tom Wilson",
      role: "Technical Investigator",
      specialization: "Equipment & Process",
      activeInvestigations: 0,
      completedInvestigations: 22,
      certification: "Root Cause Analysis"
    }
  ]

  const rootCauseCategories = [
    { category: "Human Factors", count: 12, percentage: 35 },
    { category: "Equipment/Technical", count: 8, percentage: 24 },
    { category: "Environmental", count: 6, percentage: 18 },
    { category: "Organizational", count: 5, percentage: 15 },
    { category: "External", count: 3, percentage: 8 }
  ]

  const statusOptions = ["all", "Assigned", "In Progress", "Under Review", "Complete", "Overdue"]

  const filteredInvestigations = investigations.filter(investigation => {
    const matchesSearch = investigation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         investigation.investigator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         investigation.incidentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || investigation.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Assigned":
        return <Badge className="bg-blue-100 text-blue-800">Assigned</Badge>
      case "In Progress":
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>
      case "Under Review":
        return <Badge className="bg-purple-100 text-purple-800">Under Review</Badge>
      case "Complete":
        return <Badge className="bg-green-100 text-green-800">Complete</Badge>
      case "Overdue":
        return <Badge variant="destructive">Overdue</Badge>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Incident Investigation Management</h2>
        <p className="text-muted-foreground">Systematic investigation and root cause analysis</p>
      </div>

      <Tabs defaultValue="investigations" className="space-y-6">
        <TabsList>
          <TabsTrigger value="investigations">Active Investigations</TabsTrigger>
          <TabsTrigger value="team">Investigation Team</TabsTrigger>
          <TabsTrigger value="analysis">Root Cause Analysis</TabsTrigger>
          <TabsTrigger value="methodology">Investigation Process</TabsTrigger>
        </TabsList>

        <TabsContent value="investigations" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Investigations</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {investigations.filter(inv => inv.status !== "Complete").length}
                </div>
                <p className="text-xs text-muted-foreground">Currently ongoing</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Critical Priority</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {investigations.filter(inv => inv.priority === "Critical").length}
                </div>
                <p className="text-xs text-muted-foreground">Require immediate attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Completion Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">6.2</div>
                <p className="text-xs text-muted-foreground">Days average</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">94%</div>
                <p className="text-xs text-muted-foreground">On-time completion</p>
              </CardContent>
            </Card>
          </div>

          {/* Investigations Table */}
          <Card>
            <CardHeader>
              <CardTitle>Investigation Status</CardTitle>
              <CardDescription>Track progress of ongoing incident investigations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search investigations..."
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
                {filteredInvestigations.map((investigation) => (
                  <div key={investigation.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium">{investigation.id}</span>
                          <Badge variant="outline">{investigation.type}</Badge>
                        </div>
                        <h4 className="font-medium text-gray-900">{investigation.title}</h4>
                        <p className="text-sm text-gray-600">Location: {investigation.location}</p>
                      </div>
                      <div className="flex space-x-2">
                        {getPriorityBadge(investigation.priority)}
                        {getStatusBadge(investigation.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Investigator:</span>
                        <p className="font-medium">{investigation.investigator}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Assigned:</span>
                        <p className="font-medium">{investigation.assignedDate}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Due Date:</span>
                        <p className="font-medium">{investigation.dueDate}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Progress:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={investigation.progress} className="flex-1 h-2" />
                          <span className="text-xs font-medium">{investigation.progress}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm">Update Progress</Button>
                      {investigation.status === "Complete" && (
                        <Button size="sm" variant="outline">View Report</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investigation Team</CardTitle>
              <CardDescription>Qualified investigators and their current workload</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {investigationTeam.map((member, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-gray-600">{member.role}</p>
                        <p className="text-sm text-gray-500">{member.specialization}</p>
                      </div>
                      <Badge variant="outline">{member.certification}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Active:</span>
                        <p className="font-medium text-orange-600">{member.activeInvestigations}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Completed:</span>
                        <p className="font-medium text-green-600">{member.completedInvestigations}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Workload</span>
                        <span>{member.activeInvestigations * 25}%</span>
                      </div>
                      <Progress value={member.activeInvestigations * 25} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Root Cause Categories</CardTitle>
                <CardDescription>Distribution of root causes from completed investigations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rootCauseCategories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{category.category}</span>
                        <span className="text-sm text-gray-600">{category.count} incidents</span>
                      </div>
                      <Progress value={category.percentage} className="h-3" />
                      <div className="text-xs text-gray-500">{category.percentage}% of total</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investigation Methodology</CardTitle>
                <CardDescription>Systematic approach to incident investigation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">1</div>
                    <div>
                      <h4 className="font-medium">Immediate Response</h4>
                      <p className="text-sm text-gray-600">Secure scene, provide medical aid, preserve evidence</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">2</div>
                    <div>
                      <h4 className="font-medium">Data Collection</h4>
                      <p className="text-sm text-gray-600">Gather physical evidence, interview witnesses, review procedures</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">3</div>
                    <div>
                      <h4 className="font-medium">Analysis</h4>
                      <p className="text-sm text-gray-600">Root cause analysis using ICAM methodology</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">4</div>
                    <div>
                      <h4 className="font-medium">Recommendations</h4>
                      <p className="text-sm text-gray-600">Develop corrective and preventive actions</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-medium text-blue-600">5</div>
                    <div>
                      <h4 className="font-medium">Implementation</h4>
                      <p className="text-sm text-gray-600">Execute recommendations and monitor effectiveness</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>ICAM Investigation Process</CardTitle>
              <CardDescription>Incident Cause Analysis Method - Industry standard for mining investigations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Investigation Principles</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <Target className="w-4 h-4 mt-0.5 text-blue-500" />
                      <span>Focus on system failures, not individual blame</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Target className="w-4 h-4 mt-0.5 text-blue-500" />
                      <span>Identify multiple contributing factors</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Target className="w-4 h-4 mt-0.5 text-blue-500" />
                      <span>Evidence-based analysis</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Target className="w-4 h-4 mt-0.5 text-blue-500" />
                      <span>Systematic and thorough approach</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Investigation Timeline</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Critical Incidents:</span>
                      <span className="font-medium">Complete within 7 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Major Incidents:</span>
                      <span className="font-medium">Complete within 14 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Minor Incidents:</span>
                      <span className="font-medium">Complete within 21 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Near Misses:</span>
                      <span className="font-medium">Complete within 30 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
