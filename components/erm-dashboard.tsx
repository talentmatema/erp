"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Users, Truck, Package, DollarSign, AlertTriangle, CheckCircle, Activity, Zap, MapPin, BarChart3 } from 'lucide-react'

export default function ERMDashboard() {
  const [realTimeData, setRealTimeData] = useState({
    production: 3247,
    revenue: 2.8,
    personnel: 342,
    uptime: 94.2,
    safety: 127,
    efficiency: 91.5
  })

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        production: prev.production + Math.floor(Math.random() * 20 - 10),
        revenue: Math.max(2.0, prev.revenue + (Math.random() * 0.2 - 0.1)),
        personnel: prev.personnel + Math.floor(Math.random() * 3 - 1),
        uptime: Math.max(90, Math.min(100, prev.uptime + (Math.random() * 2 - 1))),
        safety: prev.safety + Math.floor(Math.random() * 2 - 1),
        efficiency: Math.max(85, Math.min(100, prev.efficiency + (Math.random() * 2 - 1)))
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const kpiData = [
    {
      title: "Daily Production",
      value: `${realTimeData.production.toLocaleString()} tons`,
      change: "+8.2%",
      trend: "up",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
      target: "3,500 tons"
    },
    {
      title: "Revenue (MTD)",
      value: `$${realTimeData.revenue.toFixed(1)}M`,
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      target: "$3.2M"
    },
    {
      title: "Active Personnel",
      value: realTimeData.personnel.toString(),
      change: "+2.1%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      target: "350"
    },
    {
      title: "Equipment Uptime",
      value: `${realTimeData.uptime.toFixed(1)}%`,
      change: "-1.3%",
      trend: "down",
      icon: Truck,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      target: "95%"
    },
    {
      title: "Safety Days",
      value: realTimeData.safety.toString(),
      change: "+1 day",
      trend: "up",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      target: "365 days"
    },
    {
      title: "Overall Efficiency",
      value: `${realTimeData.efficiency.toFixed(1)}%`,
      change: "+3.2%",
      trend: "up",
      icon: Zap,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      target: "95%"
    }
  ]

  const criticalAlerts = [
    { 
      type: "critical", 
      message: "Equipment EX-001 requires immediate maintenance", 
      priority: "Critical",
      time: "5 min ago",
      location: "Pit A - Section 3",
      module: "Asset Management"
    },
    { 
      type: "warning", 
      message: "Production target 15% behind schedule", 
      priority: "High",
      time: "15 min ago",
      location: "Processing Plant",
      module: "Production"
    },
    { 
      type: "info", 
      message: "Monthly financial report ready for review", 
      priority: "Medium",
      time: "1 hour ago",
      location: "Finance Department",
      module: "Finance"
    },
    { 
      type: "warning", 
      message: "Environmental monitoring shows elevated dust levels", 
      priority: "High",
      time: "2 hours ago",
      location: "Crusher Area",
      module: "Environment"
    }
  ]

  const operationalMetrics = [
    { name: "Coal Production", current: 78450, target: 100000, unit: "tons", progress: 78.5 },
    { name: "Ore Processing", current: 42300, target: 50000, unit: "tons", progress: 84.6 },
    { name: "Equipment Utilization", current: 91.2, target: 95, unit: "%", progress: 96.0 },
    { name: "Cost Efficiency", current: 87.5, target: 90, unit: "%", progress: 97.2 }
  ]

  const moduleStatus = [
    { module: "Resource Planning", status: "Operational", health: 98, issues: 0 },
    { module: "Production Management", status: "Warning", health: 85, issues: 2 },
    { module: "Asset Management", status: "Operational", health: 92, issues: 1 },
    { module: "Human Resources", status: "Operational", health: 96, issues: 0 },
    { module: "Financial Management", status: "Operational", health: 99, issues: 0 },
    { module: "Supply Chain", status: "Operational", health: 88, issues: 1 },
    { module: "Safety & Compliance", status: "Operational", health: 94, issues: 0 },
    { module: "Environmental", status: "Warning", health: 82, issues: 3 }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Operational":
        return <Badge className="bg-green-100 text-green-800">Operational</Badge>
      case "Warning":
        return <Badge className="bg-orange-100 text-orange-800">Warning</Badge>
      case "Critical":
        return <Badge variant="destructive">Critical</Badge>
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

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-8 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Washington Mine ERM Dashboard</h2>
            <p className="text-slate-300 text-lg">Comprehensive enterprise resource management and real-time operations monitoring</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{new Date().toLocaleDateString()}</div>
            <div className="text-slate-300">Integrated Operations Control</div>
          </div>
        </div>
      </div>

      {/* Real-time KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className={`absolute top-0 right-0 w-24 h-24 ${kpi.bgColor} rounded-full -mr-12 -mt-12 opacity-20`}></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold flex items-center">
                {kpi.value}
                <Activity className="w-4 h-4 ml-2 text-green-500 animate-pulse" />
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                {kpi.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={kpi.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {kpi.change}
                </span>
                <span>from last period</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Target: {kpi.target}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Alerts */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
              System Alerts & Notifications
            </CardTitle>
            <CardDescription>Real-time alerts across all ERM modules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalAlerts.map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-lg border-l-4 border-l-orange-500 bg-orange-50 hover:bg-orange-100 transition-colors">
                <div className="flex-shrink-0">
                  {alert.type === "critical" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                  {alert.type === "warning" && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                  {alert.type === "info" && <CheckCircle className="h-5 w-5 text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                    {getPriorityBadge(alert.priority)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{alert.location}</span>
                      <span>•</span>
                      <span>{alert.module}</span>
                    </div>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Module Status */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Module Health Status</CardTitle>
            <CardDescription>ERM system module performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {moduleStatus.map((module, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{module.module}</span>
                    {getStatusBadge(module.status)}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={module.health} className="flex-1 h-2" />
                    <span className="text-xs font-medium w-12">{module.health}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Health Score</span>
                    <span>{module.issues} issues</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Operational Metrics */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Operational Performance Metrics</CardTitle>
          <CardDescription>Current performance against targets across all operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalMetrics.map((metric, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{metric.name}</span>
                  <Badge variant="outline">
                    {metric.progress.toFixed(1)}%
                  </Badge>
                </div>
                <Progress 
                  value={metric.progress} 
                  className="h-3"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{metric.current.toLocaleString()} {metric.unit}</span>
                  <span>Target: {metric.target.toLocaleString()} {metric.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Quick Actions & System Tools</CardTitle>
          <CardDescription>Frequently used ERM system functions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <Button variant="outline" className="h-24 flex-col hover:bg-blue-50">
              <MapPin className="w-6 h-6 mb-2 text-blue-600" />
              <span className="text-xs">Resource Planning</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-green-50">
              <TrendingUp className="w-6 h-6 mb-2 text-green-600" />
              <span className="text-xs">Production Log</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-purple-50">
              <Truck className="w-6 h-6 mb-2 text-purple-600" />
              <span className="text-xs">Asset Status</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-orange-50">
              <Users className="w-6 h-6 mb-2 text-orange-600" />
              <span className="text-xs">HR Dashboard</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-indigo-50">
              <DollarSign className="w-6 h-6 mb-2 text-indigo-600" />
              <span className="text-xs">Financial Report</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-yellow-50">
              <Package className="w-6 h-6 mb-2 text-yellow-600" />
              <span className="text-xs">Supply Chain</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-red-50">
              <AlertTriangle className="w-6 h-6 mb-2 text-red-600" />
              <span className="text-xs">Safety Alert</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col hover:bg-teal-50">
              <BarChart3 className="w-6 h-6 mb-2 text-teal-600" />
              <span className="text-xs">Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
