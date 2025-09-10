"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Shield, Users, TrendingUp, TrendingDown, Eye, FileText } from "lucide-react"

export default function SafetyDashboard() {
  const safetyMetrics = [
    {
      title: "Days Without LTI",
      value: "45",
      target: "365",
      change: "+5 days",
      trend: "up",
      icon: Shield,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Incidents (MTD)",
      value: "8",
      target: "< 5",
      change: "+3 from last month",
      trend: "up",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Near Miss Reports",
      value: "23",
      target: "20+",
      change: "+8 from last month",
      trend: "up",
      icon: Eye,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Safety Training %",
      value: "87%",
      target: "100%",
      change: "+12% this month",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ]

  const criticalIncidents = [
    {
      id: "INC-2024-008",
      type: "Near Miss",
      severity: "High",
      location: "Underground Level 3",
      description: "Worker almost struck by falling rock - immediate area evacuation",
      reportedBy: "John Smith",
      time: "2 hours ago",
      status: "Under Investigation",
      priority: "Critical",
    },
    {
      id: "INC-2024-007",
      type: "Environmental",
      severity: "Medium",
      location: "Tailings Dam",
      description: "Elevated turbidity levels detected in monitoring well MW-03",
      reportedBy: "Environmental Team",
      time: "6 hours ago",
      status: "Corrective Actions Implemented",
      priority: "High",
    },
    {
      id: "INC-2024-006",
      type: "Health",
      severity: "Medium",
      location: "Processing Plant",
      description: "Air quality monitoring shows elevated dust levels in crusher area",
      reportedBy: "Health Officer",
      time: "1 day ago",
      status: "Investigation Complete",
      priority: "Medium",
    },
  ]

  const riskAreas = [
    { area: "Underground Operations", riskLevel: "High", incidents: 5, trend: "increasing" },
    { area: "Processing Plant", riskLevel: "Medium", incidents: 2, trend: "stable" },
    { area: "Tailings Management", riskLevel: "High", incidents: 1, trend: "decreasing" },
    { area: "Surface Operations", riskLevel: "Low", incidents: 0, trend: "stable" },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Under Investigation":
        return <Badge className="bg-orange-100 text-orange-800">Under Investigation</Badge>
      case "Corrective Actions Implemented":
        return <Badge className="bg-blue-100 text-blue-800">Actions Implemented</Badge>
      case "Investigation Complete":
        return <Badge className="bg-green-100 text-green-800">Complete</Badge>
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
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "High":
        return <Badge variant="destructive">High Risk</Badge>
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium Risk</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low Risk</Badge>
      default:
        return <Badge variant="secondary">{level}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">ATR Mine Safety Dashboard</h2>
            <p className="text-orange-100">Real-time safety, health, and environmental monitoring</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{new Date().toLocaleDateString()}</div>
            <div className="text-orange-200">24/7 Operations Active</div>
          </div>
        </div>
      </div>

      {/* Safety Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {safetyMetrics.map((metric, index) => (
          <Card key={index} className="relative overflow-hidden">
            <div
              className={`absolute top-0 right-0 w-20 h-20 ${metric.bgColor} rounded-full -mr-10 -mt-10 opacity-20`}
            ></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>{metric.change}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">Target: {metric.target}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Incidents */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
              Recent Critical Incidents
            </CardTitle>
            <CardDescription>High-priority incidents requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalIncidents.map((incident, index) => (
              <div key={index} className="p-4 border rounded-lg border-l-4 border-l-red-500 bg-red-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">{incident.id}</span>
                      <Badge variant="outline">{incident.type}</Badge>
                    </div>
                    <h4 className="font-medium text-gray-900">{incident.description}</h4>
                  </div>
                  <div className="flex flex-col space-y-1">
                    {getPriorityBadge(incident.priority)}
                    {getStatusBadge(incident.status)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                  <div>
                    <span className="font-medium">Location:</span> {incident.location}
                  </div>
                  <div>
                    <span className="font-medium">Reported by:</span> {incident.reportedBy}
                  </div>
                  <div>
                    <span className="font-medium">Severity:</span> {incident.severity}
                  </div>
                  <div>
                    <span className="font-medium">Time:</span> {incident.time}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm">Take Action</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Risk Areas */}
        <Card>
          <CardHeader>
            <CardTitle>High-Risk Areas</CardTitle>
            <CardDescription>Areas requiring enhanced monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {riskAreas.map((area, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{area.area}</h4>
                    {getRiskBadge(area.riskLevel)}
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Incidents: {area.incidents}</span>
                    <span
                      className={`font-medium ${
                        area.trend === "increasing"
                          ? "text-red-600"
                          : area.trend === "decreasing"
                            ? "text-green-600"
                            : "text-gray-600"
                      }`}
                    >
                      {area.trend === "increasing" ? "↗" : area.trend === "decreasing" ? "↘" : "→"} {area.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Safety Performance Indicators */}
      <Card>
        <CardHeader>
          <CardTitle>Safety Performance Indicators</CardTitle>
          <CardDescription>Key safety metrics and compliance status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Lost Time Injury Frequency Rate (LTIFR)</span>
                <Badge variant="outline">2.1</Badge>
              </div>
              <Progress value={21} className="h-2" />
              <div className="text-xs text-muted-foreground">Target: {"<"} 1.0 per million hours</div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Environmental Compliance</span>
                <Badge className="bg-green-100 text-green-800">94%</Badge>
              </div>
              <Progress value={94} className="h-2" />
              <div className="text-xs text-muted-foreground">Target: {">"} 95%</div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Safety Training Completion</span>
                <Badge className="bg-blue-100 text-blue-800">87%</Badge>
              </div>
              <Progress value={87} className="h-2" />
              <div className="text-xs text-muted-foreground">Target: 100%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Emergency response and reporting tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="destructive" className="h-20 flex-col">
              <AlertTriangle className="w-6 h-6 mb-2" />
              <span className="text-xs">Emergency Alert</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <FileText className="w-6 h-6 mb-2" />
              <span className="text-xs">Report Incident</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Eye className="w-6 h-6 mb-2" />
              <span className="text-xs">Near Miss Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Shield className="w-6 h-6 mb-2" />
              <span className="text-xs">Safety Inspection</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
