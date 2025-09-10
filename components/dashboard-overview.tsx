"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Users, Truck, Package, DollarSign, AlertTriangle, CheckCircle, Activity, Zap } from 'lucide-react'

export default function DashboardOverview() {
  const [realTimeData, setRealTimeData] = useState({
    production: 2847,
    personnel: 342,
    uptime: 94.2,
    inventory: 1.2
  })

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        production: prev.production + Math.floor(Math.random() * 10 - 5),
        personnel: prev.personnel + Math.floor(Math.random() * 3 - 1),
        uptime: Math.max(90, Math.min(100, prev.uptime + (Math.random() * 2 - 1))),
        inventory: Math.max(1.0, prev.inventory + (Math.random() * 0.1 - 0.05))
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const kpiData = [
    {
      title: "Daily Production",
      value: `${realTimeData.production.toLocaleString()} tons`,
      change: "+12.5%",
      trend: "up",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Active Personnel",
      value: realTimeData.personnel.toString(),
      change: "+2.1%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Equipment Uptime",
      value: `${realTimeData.uptime.toFixed(1)}%`,
      change: "-1.3%",
      trend: "down",
      icon: Truck,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      title: "Inventory Value",
      value: `$${realTimeData.inventory.toFixed(1)}M`,
      change: "+5.7%",
      trend: "up",
      icon: Package,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ]

  const criticalAlerts = [
    { 
      type: "critical", 
      message: "Equipment EX-001 requires immediate maintenance", 
      priority: "Critical",
      time: "5 min ago",
      location: "Pit A - Section 3"
    },
    { 
      type: "warning", 
      message: "Inventory levels low for hydraulic oil", 
      priority: "High",
      time: "15 min ago",
      location: "Warehouse B"
    },
    { 
      type: "info", 
      message: "Safety training completed for 25 personnel", 
      priority: "Medium",
      time: "1 hour ago",
      location: "Training Center"
    }
  ]

  const operationalMetrics = [
    { name: "Coal Production", current: 78450, target: 100000, unit: "tons" },
    { name: "Ore Processing", current: 42300, target: 50000, unit: "tons" },
    { name: "Waste Removal", current: 156800, target: 200000, unit: "tons" },
    { name: "Safety Score", current: 98.5, target: 100, unit: "%" }
  ]

  const equipmentStatus = {
    operational: 24,
    maintenance: 3,
    down: 1,
    total: 28
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome to Washington Mine ERP</h2>
            <p className="text-blue-100">Real-time operational dashboard and system overview</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{new Date().toLocaleDateString()}</div>
            <div className="text-blue-200">Current Operations Status</div>
          </div>
        </div>
      </div>

      {/* Real-time KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-20 h-20 ${kpi.bgColor} rounded-full -mr-10 -mt-10 opacity-20`}></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center">
                {kpi.value}
                <Activity className="w-4 h-4 ml-2 text-green-500 animate-pulse" />
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                {kpi.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={kpi.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {kpi.change}
                </span>
                <span>from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Alerts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
              Critical Alerts & Notifications
            </CardTitle>
            <CardDescription>Real-time system alerts requiring attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalAlerts.map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-lg border-l-4 border-l-orange-500 bg-orange-50">
                <div className="flex-shrink-0">
                  {alert.type === "critical" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                  {alert.type === "warning" && <AlertTriangle className="h-5 w-5 text-orange-500" />}
                  {alert.type === "info" && <CheckCircle className="h-5 w-5 text-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                    <Badge 
                      variant={alert.priority === "Critical" ? "destructive" : alert.priority === "High" ? "default" : "secondary"}
                    >
                      {alert.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-gray-500">{alert.location}</p>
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

        {/* Equipment Status */}
        <Card>
          <CardHeader>
            <CardTitle>Equipment Status</CardTitle>
            <CardDescription>Real-time equipment monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">{equipmentStatus.total}</div>
                <div className="text-sm text-gray-500">Total Equipment Units</div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Operational</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">{equipmentStatus.operational}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-sm font-medium">Maintenance</span>
                  </div>
                  <span className="text-lg font-bold text-orange-600">{equipmentStatus.maintenance}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-medium">Down</span>
                  </div>
                  <span className="text-lg font-bold text-red-600">{equipmentStatus.down}</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span>Overall Efficiency</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <Progress value={94.2} className="mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Operational Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Operational Performance Metrics</CardTitle>
          <CardDescription>Current month progress against targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalMetrics.map((metric, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{metric.name}</span>
                  <Badge variant="outline">
                    {((metric.current / metric.target) * 100).toFixed(1)}%
                  </Badge>
                </div>
                <Progress 
                  value={(metric.current / metric.target) * 100} 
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
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used system functions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Package className="w-6 h-6 mb-2" />
              <span className="text-xs">Add Inventory</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Truck className="w-6 h-6 mb-2" />
              <span className="text-xs">Log Equipment</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Users className="w-6 h-6 mb-2" />
              <span className="text-xs">Add Personnel</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <AlertTriangle className="w-6 h-6 mb-2" />
              <span className="text-xs">Report Incident</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <TrendingUp className="w-6 h-6 mb-2" />
              <span className="text-xs">Production Log</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <DollarSign className="w-6 h-6 mb-2" />
              <span className="text-xs">Financial Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
