"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Shield, Users, Calendar, CheckCircle, XCircle } from 'lucide-react'

export default function SafetyManagement() {
  const safetyMetrics = [
    {
      title: "Days Without Incident",
      value: "127",
      target: "365",
      icon: Shield,
      color: "text-green-600"
    },
    {
      title: "Safety Training Completion",
      value: "94%",
      target: "100%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Safety Inspections",
      value: "28",
      target: "30",
      icon: CheckCircle,
      color: "text-orange-600"
    },
    {
      title: "Open Safety Issues",
      value: "3",
      target: "0",
      icon: AlertTriangle,
      color: "text-red-600"
    }
  ]

  const incidents = [
    {
      id: "INC-001",
      date: "2023-09-15",
      type: "Near Miss",
      severity: "Low",
      location: "Pit A - Section 2",
      description: "Equipment operator noticed loose bolts on conveyor",
      status: "Resolved",
      assignedTo: "Mike Johnson"
    },
    {
      id: "INC-002",
      date: "2023-08-22",
      type: "Minor Injury",
      severity: "Medium",
      location: "Maintenance Bay 1",
      description: "Worker sustained minor cut during equipment maintenance",
      status: "Resolved",
      assignedTo: "Lisa Davis"
    },
    {
      id: "INC-003",
      date: "2023-07-10",
      type: "Equipment Failure",
      severity: "High",
      location: "Loading Station 2",
      description: "Hydraulic system failure on loader",
      status: "Resolved",
      assignedTo: "Robert Brown"
    }
  ]

  const safetyInspections = [
    {
      area: "Pit Operations",
      lastInspection: "2024-01-14",
      nextInspection: "2024-01-21",
      status: "Compliant",
      inspector: "Lisa Davis",
      issues: 0
    },
    {
      area: "Equipment Maintenance",
      lastInspection: "2024-01-13",
      nextInspection: "2024-01-20",
      status: "Minor Issues",
      inspector: "Mike Johnson",
      issues: 2
    },
    {
      area: "Explosive Storage",
      lastInspection: "2024-01-12",
      nextInspection: "2024-01-19",
      status: "Compliant",
      inspector: "Sarah Wilson",
      issues: 0
    },
    {
      area: "Safety Equipment",
      lastInspection: "2024-01-11",
      nextInspection: "2024-01-18",
      status: "Action Required",
      inspector: "Lisa Davis",
      issues: 1
    }
  ]

  const trainingPrograms = [
    {
      program: "Basic Safety Orientation",
      completed: 342,
      total: 342,
      dueDate: "Ongoing",
      compliance: 100
    },
    {
      program: "Equipment Safety Training",
      completed: 156,
      total: 180,
      dueDate: "2024-01-25",
      compliance: 87
    },
    {
      program: "Emergency Response",
      completed: 298,
      total: 342,
      dueDate: "2024-02-15",
      compliance: 87
    },
    {
      program: "Hazmat Handling",
      completed: 45,
      total: 52,
      dueDate: "2024-01-30",
      compliance: 87
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Compliant":
        return <Badge className="bg-green-100 text-green-800">Compliant</Badge>
      case "Minor Issues":
        return <Badge className="bg-orange-100 text-orange-800">Minor Issues</Badge>
      case "Action Required":
        return <Badge variant="destructive">Action Required</Badge>
      case "Resolved":
        return <Badge className="bg-blue-100 text-blue-800">Resolved</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium</Badge>
      case "High":
        return <Badge variant="destructive">High</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Safety Management</h2>
        <p className="text-muted-foreground">Monitor safety performance and compliance</p>
      </div>

      {/* Safety Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {safetyMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">Target: {metric.target}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Safety Inspections */}
        <Card>
          <CardHeader>
            <CardTitle>Safety Inspections</CardTitle>
            <CardDescription>Regular safety inspection schedule and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {safetyInspections.map((inspection, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{inspection.area}</h4>
                      <p className="text-sm text-muted-foreground">Inspector: {inspection.inspector}</p>
                    </div>
                    {getStatusBadge(inspection.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Last:</span> {inspection.lastInspection}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Next:</span> {inspection.nextInspection}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Issues:</span> {inspection.issues}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Training Compliance */}
        <Card>
          <CardHeader>
            <CardTitle>Training Compliance</CardTitle>
            <CardDescription>Safety training program completion rates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {trainingPrograms.map((program, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-sm">{program.program}</span>
                  <span className="text-sm text-muted-foreground">
                    {program.completed}/{program.total}
                  </span>
                </div>
                <Progress value={program.compliance} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{program.compliance}% complete</span>
                  <span>Due: {program.dueDate}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Incident History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Safety Incidents</CardTitle>
          <CardDescription>Track and manage safety incidents and near misses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Incident ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incidents.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">{incident.id}</TableCell>
                    <TableCell>{incident.date}</TableCell>
                    <TableCell>{incident.type}</TableCell>
                    <TableCell>{getSeverityBadge(incident.severity)}</TableCell>
                    <TableCell>{incident.location}</TableCell>
                    <TableCell className="max-w-xs truncate">{incident.description}</TableCell>
                    <TableCell>{getStatusBadge(incident.status)}</TableCell>
                    <TableCell>{incident.assignedTo}</TableCell>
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
