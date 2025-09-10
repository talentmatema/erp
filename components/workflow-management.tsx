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
import { Textarea } from "@/components/ui/textarea"
import { FileText, Clock, CheckCircle, AlertTriangle, Search, Plus, Play, Pause, RotateCcw } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface WorkflowManagementProps {
  user: LoginUser
}

export default function WorkflowManagement({ user }: WorkflowManagementProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedPriority, setSelectedPriority] = useState("all")

  // Workflow data
  const workflowData = {
    summary: {
      activeWorkflows: 23,
      completedToday: 8,
      pendingApproval: 5,
      overdue: 2,
    },
    templates: [
      {
        id: "WF-TEMP-001",
        name: "Equipment Maintenance Request",
        category: "Maintenance",
        steps: 5,
        avgTime: "2 days",
      },
      { id: "WF-TEMP-002", name: "Safety Incident Report", category: "Safety", steps: 7, avgTime: "1 day" },
      { id: "WF-TEMP-003", name: "Inventory Reorder Process", category: "Inventory", steps: 4, avgTime: "3 days" },
      { id: "WF-TEMP-004", name: "New Employee Onboarding", category: "HR", steps: 8, avgTime: "5 days" },
      { id: "WF-TEMP-005", name: "Production Schedule Change", category: "Production", steps: 6, avgTime: "1 day" },
    ],
    workflows: [
      {
        id: "WF-001",
        title: "Drill Rig Alpha Maintenance",
        template: "Equipment Maintenance Request",
        status: "in-progress",
        priority: "high",
        assignee: "Mike Wilson",
        creator: "Sarah Mitchell",
        created: "2024-01-15",
        dueDate: "2024-01-17",
        progress: 60,
        currentStep: "Parts Procurement",
      },
      {
        id: "WF-002",
        title: "Safety Training Completion",
        template: "Safety Incident Report",
        status: "pending",
        priority: "medium",
        assignee: "Sarah Davis",
        creator: "Robert Johnson",
        created: "2024-01-16",
        dueDate: "2024-01-18",
        progress: 25,
        currentStep: "Manager Review",
      },
      {
        id: "WF-003",
        title: "Explosive Materials Reorder",
        template: "Inventory Reorder Process",
        status: "completed",
        priority: "critical",
        assignee: "Carlos Rodriguez",
        creator: "Lisa Thompson",
        created: "2024-01-14",
        dueDate: "2024-01-16",
        progress: 100,
        currentStep: "Completed",
      },
      {
        id: "WF-004",
        title: "New Miner Onboarding - John Doe",
        template: "New Employee Onboarding",
        status: "in-progress",
        priority: "medium",
        assignee: "Anna Garcia",
        creator: "Robert Johnson",
        created: "2024-01-12",
        dueDate: "2024-01-19",
        progress: 75,
        currentStep: "Safety Certification",
      },
      {
        id: "WF-005",
        title: "Night Shift Schedule Adjustment",
        template: "Production Schedule Change",
        status: "overdue",
        priority: "high",
        assignee: "David Wilson",
        creator: "Maria Garcia",
        created: "2024-01-13",
        dueDate: "2024-01-15",
        progress: 40,
        currentStep: "Supervisor Approval",
      },
    ],
    steps: [
      {
        id: 1,
        name: "Request Submission",
        status: "completed",
        assignee: "Sarah Mitchell",
        completedDate: "2024-01-15 09:00",
      },
      {
        id: 2,
        name: "Initial Review",
        status: "completed",
        assignee: "Mike Wilson",
        completedDate: "2024-01-15 14:30",
      },
      { id: 3, name: "Parts Procurement", status: "in-progress", assignee: "Jennifer Lee", completedDate: null },
      { id: 4, name: "Maintenance Execution", status: "pending", assignee: "Tom Brown", completedDate: null },
      { id: 5, name: "Quality Check", status: "pending", assignee: "Mike Wilson", completedDate: null },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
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

  const canManageWorkflows =
    user.permissions.includes("production_full") ||
    user.permissions.includes("inventory_full") ||
    user.role === "Manager"

  const filteredWorkflows = workflowData.workflows.filter((workflow) => {
    const matchesSearch =
      workflow.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      workflow.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || workflow.status === selectedStatus
    const matchesPriority = selectedPriority === "all" || workflow.priority === selectedPriority

    return matchesSearch && matchesStatus && matchesPriority
  })

  return (
    <div className="space-y-6">
      {/* Workflow Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Workflows</p>
                <p className="text-2xl font-bold text-gray-900">{workflowData.summary.activeWorkflows}</p>
                <p className="text-sm text-blue-600">Currently running</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed Today</p>
                <p className="text-2xl font-bold text-gray-900">{workflowData.summary.completedToday}</p>
                <p className="text-sm text-green-600">Finished tasks</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Approval</p>
                <p className="text-2xl font-bold text-gray-900">{workflowData.summary.pendingApproval}</p>
                <p className="text-sm text-yellow-600">Awaiting review</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-gray-900">{workflowData.summary.overdue}</p>
                <p className="text-sm text-red-600">Requires attention</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="workflows" className="space-y-6">
        <TabsList>
          <TabsTrigger value="workflows">Active Workflows</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="details">Workflow Details</TabsTrigger>
          {canManageWorkflows && <TabsTrigger value="management">Workflow Management</TabsTrigger>}
        </TabsList>

        {/* Active Workflows */}
        <TabsContent value="workflows" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Workflows</CardTitle>
              <CardDescription>Track and manage ongoing workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search workflows..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredWorkflows.map((workflow) => (
                  <div key={workflow.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-medium">{workflow.title}</h3>
                        <Badge className={getStatusColor(workflow.status)}>{workflow.status}</Badge>
                        <Badge className={getPriorityColor(workflow.priority)}>{workflow.priority}</Badge>
                      </div>
                      <div className="text-sm text-gray-500">ID: {workflow.id}</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-600">Assignee:</p>
                        <p className="font-medium">{workflow.assignee}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Created:</p>
                        <p className="font-medium">{workflow.created}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Due Date:</p>
                        <p className="font-medium">{workflow.dueDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Current Step:</p>
                        <p className="font-medium">{workflow.currentStep}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{workflow.progress}%</span>
                        </div>
                        <Progress value={workflow.progress} className="h-2" />
                      </div>
                      {canManageWorkflows && (
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Play className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Pause className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowData.templates.map((template) => (
              <Card key={template.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{template.name}</h3>
                    <Badge variant="outline">{template.category}</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Steps:</span>
                      <span className="font-medium">{template.steps}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg Time:</span>
                      <span className="font-medium">{template.avgTime}</span>
                    </div>
                    {canManageWorkflows && (
                      <Button className="w-full mt-4">
                        <Plus className="w-4 h-4 mr-2" />
                        Start Workflow
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Workflow Details */}
        <TabsContent value="details" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Workflow Details - Drill Rig Alpha Maintenance</CardTitle>
              <CardDescription>Step-by-step progress tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflowData.steps.map((step) => (
                  <div key={step.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0">
                      {step.status === "completed" ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : step.status === "in-progress" ? (
                        <Clock className="w-6 h-6 text-blue-600" />
                      ) : (
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{step.name}</h4>
                      <p className="text-sm text-gray-600">Assigned to: {step.assignee}</p>
                      {step.completedDate && <p className="text-sm text-green-600">Completed: {step.completedDate}</p>}
                    </div>
                    <Badge className={getStatusColor(step.status)}>{step.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workflow Management */}
        {canManageWorkflows && (
          <TabsContent value="management" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create New Workflow</CardTitle>
                  <CardDescription>Start a new workflow from template</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="workflow-title">Workflow Title</Label>
                    <Input id="workflow-title" placeholder="Enter workflow title" />
                  </div>
                  <div>
                    <Label htmlFor="template-select">Template</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select template" />
                      </SelectTrigger>
                      <SelectContent>
                        {workflowData.templates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="assignee">Assignee</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mike-wilson">Mike Wilson</SelectItem>
                        <SelectItem value="sarah-davis">Sarah Davis</SelectItem>
                        <SelectItem value="carlos-rodriguez">Carlos Rodriguez</SelectItem>
                        <SelectItem value="anna-garcia">Anna Garcia</SelectItem>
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
                    <Label htmlFor="due-date">Due Date</Label>
                    <Input id="due-date" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Enter workflow description" />
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Workflow
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Workflow Analytics</CardTitle>
                  <CardDescription>Performance metrics and insights</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Average Completion Time</h4>
                    <div className="text-2xl font-bold text-blue-600">2.3 days</div>
                    <p className="text-sm text-gray-600">Across all workflows</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">On-Time Completion Rate</h4>
                    <div className="text-2xl font-bold text-green-600">87%</div>
                    <p className="text-sm text-gray-600">This month</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Most Used Template</h4>
                    <div className="text-lg font-bold text-purple-600">Equipment Maintenance</div>
                    <p className="text-sm text-gray-600">45% of all workflows</p>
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
