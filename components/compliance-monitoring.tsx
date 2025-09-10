"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, AlertTriangle, FileText, Calendar, Shield, Users } from 'lucide-react'

export default function ComplianceMonitoring() {
  const complianceAreas = [
    {
      area: "Mine Safety Regulations",
      status: "Compliant",
      lastAudit: "2024-01-10",
      nextAudit: "2024-07-10",
      compliance: 98,
      findings: 2,
      actions: 1
    },
    {
      area: "Environmental Permits",
      status: "Minor Non-compliance",
      lastAudit: "2024-01-05",
      nextAudit: "2024-04-05",
      compliance: 92,
      findings: 3,
      actions: 2
    },
    {
      area: "Occupational Health",
      status: "Compliant",
      lastAudit: "2023-12-15",
      nextAudit: "2024-06-15",
      compliance: 96,
      findings: 1,
      actions: 0
    },
    {
      area: "Emergency Preparedness",
      status: "Compliant",
      lastAudit: "2024-01-08",
      nextAudit: "2024-07-08",
      compliance: 100,
      findings: 0,
      actions: 0
    }
  ]

  const regulatoryRequirements = [
    {
      requirement: "Monthly Safety Inspections",
      frequency: "Monthly",
      lastCompleted: "2024-01-15",
      nextDue: "2024-02-15",
      status: "Current",
      responsible: "Safety Team"
    },
    {
      requirement: "Environmental Monitoring Reports",
      frequency: "Quarterly",
      lastCompleted: "2024-01-01",
      nextDue: "2024-04-01",
      status: "Current",
      responsible: "Environmental Team"
    },
    {
      requirement: "Emergency Response Drill",
      frequency: "Bi-annual",
      lastCompleted: "2023-07-15",
      nextDue: "2024-01-15",
      status: "Overdue",
      responsible: "Emergency Team"
    },
    {
      requirement: "Health Surveillance",
      frequency: "Annual",
      lastCompleted: "2023-03-01",
      nextDue: "2024-03-01",
      status: "Due Soon",
      responsible: "Health Officer"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Compliant":
        return <Badge className="bg-green-100 text-green-800">Compliant</Badge>
      case "Minor Non-compliance":
        return <Badge className="bg-orange-100 text-orange-800">Minor Non-compliance</Badge>
      case "Major Non-compliance":
        return <Badge variant="destructive">Major Non-compliance</Badge>
      case "Current":
        return <Badge className="bg-green-100 text-green-800">Current</Badge>
      case "Due Soon":
        return <Badge className="bg-yellow-100 text-yellow-800">Due Soon</Badge>
      case "Overdue":
        return <Badge variant="destructive">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Compliance Monitoring</h2>
        <p className="text-muted-foreground">Track regulatory compliance and audit requirements</p>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Compliance</CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">96.5%</div>
            <p className="text-xs text-muted-foreground">Across all areas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Findings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">6</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Actions</CardTitle>
            <Calendar className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">1</div>
            <p className="text-xs text-muted-foreground">Emergency drill overdue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Audit</CardTitle>
            <FileText className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">45</div>
            <p className="text-xs text-muted-foreground">Days until next audit</p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Areas */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Status by Area</CardTitle>
          <CardDescription>Current compliance status across regulatory areas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complianceAreas.map((area, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium">{area.area}</h4>
                    <p className="text-sm text-gray-600">
                      {area.findings} findings, {area.actions} open actions
                    </p>
                  </div>
                  {getStatusBadge(area.status)}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500">Compliance Rate:</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Progress value={area.compliance} className="flex-1 h-2" />
                      <span className="font-medium">{area.compliance}%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Audit:</span>
                    <p className="font-medium">{area.lastAudit}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Next Audit:</span>
                    <p className="font-medium">{area.nextAudit}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">View Details</Button>
                  <Button size="sm">Update Status</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Regulatory Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Regulatory Requirements Tracking</CardTitle>
          <CardDescription>Monitor compliance with ongoing regulatory requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Requirement</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Last Completed</TableHead>
                  <TableHead>Next Due</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Responsible</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {regulatoryRequirements.map((req, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{req.requirement}</TableCell>
                    <TableCell>{req.frequency}</TableCell>
                    <TableCell>{req.lastCompleted}</TableCell>
                    <TableCell>{req.nextDue}</TableCell>
                    <TableCell>{getStatusBadge(req.status)}</TableCell>
                    <TableCell>{req.responsible}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        {req.status === "Overdue" ? "Complete Now" : "View"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Priority Actions</CardTitle>
            <CardDescription>Immediate compliance actions required</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 border-l-4 border-l-red-500 bg-red-50">
                <h4 className="font-medium text-red-800">Emergency Response Drill</h4>
                <p className="text-sm text-red-700">Overdue by 1 day - Schedule immediately</p>
                <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-700">
                  Schedule Now
                </Button>
              </div>
              
              <div className="p-3 border-l-4 border-l-orange-500 bg-orange-50">
                <h4 className="font-medium text-orange-800">Environmental Monitoring</h4>
                <p className="text-sm text-orange-700">Due in 15 days - Prepare monitoring plan</p>
                <Button size="sm" variant="outline" className="mt-2">
                  Prepare Plan
                </Button>
              </div>
              
              <div className="p-3 border-l-4 border-l-yellow-500 bg-yellow-50">
                <h4 className="font-medium text-yellow-800">Health Surveillance</h4>
                <p className="text-sm text-yellow-700">Due in 45 days - Schedule employee assessments</p>
                <Button size="sm" variant="outline" className="mt-2">
                  Schedule Assessments
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Resources</CardTitle>
            <CardDescription>Tools and resources for maintaining compliance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Regulatory Updates</h4>
                  <p className="text-sm text-gray-600">Latest regulatory changes and requirements</p>
                </div>
                <Button variant="outline" size="sm">Access</Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Compliance Checklist</h4>
                  <p className="text-sm text-gray-600">Monthly compliance verification checklist</p>
                </div>
                <Button variant="outline" size="sm">Download</Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Training Materials</h4>
                  <p className="text-sm text-gray-600">Compliance training resources and materials</p>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Audit Reports</h4>
                  <p className="text-sm text-gray-600">Historical audit reports and findings</p>
                </div>
                <Button variant="outline" size="sm">Archive</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
