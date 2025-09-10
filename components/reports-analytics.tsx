"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart3,
  TrendingUp,
  Download,
  FileText,
  PieChart,
  LineChart,
  Users,
  Package,
  DollarSign,
  Clock,
  Target,
} from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface ReportsAnalyticsProps {
  user: LoginUser
}

export default function ReportsAnalytics({ user }: ReportsAnalyticsProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState("30")
  const [selectedReport, setSelectedReport] = useState("production")

  // Reports data
  const reportsData = {
    kpis: [
      { title: "Production Efficiency", value: "94.2%", change: "+2.1%", trend: "up", icon: Target },
      { title: "Equipment Uptime", value: "91.7%", change: "+1.8%", trend: "up", icon: Clock },
      { title: "Safety Score", value: "98.5%", change: "+0.3%", trend: "up", icon: Users },
      { title: "Cost per Ton", value: "$45.20", change: "-$2.10", trend: "down", icon: DollarSign },
    ],
    reports: [
      {
        id: "RPT-001",
        name: "Daily Production Report",
        type: "Production",
        generated: "2024-01-16 08:00",
        size: "2.4 MB",
        format: "PDF",
      },
      {
        id: "RPT-002",
        name: "Weekly Safety Summary",
        type: "Safety",
        generated: "2024-01-15 17:30",
        size: "1.8 MB",
        format: "PDF",
      },
      {
        id: "RPT-003",
        name: "Monthly Inventory Analysis",
        type: "Inventory",
        generated: "2024-01-15 14:20",
        size: "3.2 MB",
        format: "Excel",
      },
      {
        id: "RPT-004",
        name: "Equipment Maintenance Log",
        type: "Maintenance",
        generated: "2024-01-15 10:15",
        size: "1.5 MB",
        format: "PDF",
      },
      {
        id: "RPT-005",
        name: "Financial Performance Dashboard",
        type: "Financial",
        generated: "2024-01-14 16:45",
        size: "2.8 MB",
        format: "PDF",
      },
    ],
    templates: [
      { id: "TEMP-001", name: "Production Summary", category: "Production", frequency: "Daily", lastRun: "2024-01-16" },
      { id: "TEMP-002", name: "Safety Metrics", category: "Safety", frequency: "Weekly", lastRun: "2024-01-15" },
      { id: "TEMP-003", name: "Inventory Status", category: "Inventory", frequency: "Daily", lastRun: "2024-01-16" },
      {
        id: "TEMP-004",
        name: "Equipment Performance",
        category: "Maintenance",
        frequency: "Weekly",
        lastRun: "2024-01-15",
      },
      { id: "TEMP-005", name: "Cost Analysis", category: "Financial", frequency: "Monthly", lastRun: "2024-01-01" },
    ],
    chartData: {
      production: [
        { month: "Jul", target: 85000, actual: 82000 },
        { month: "Aug", target: 87000, actual: 85500 },
        { month: "Sep", target: 89000, actual: 88200 },
        { month: "Oct", target: 91000, actual: 90100 },
        { month: "Nov", target: 93000, actual: 92800 },
        { month: "Dec", target: 95000, actual: 94200 },
        { month: "Jan", target: 97000, actual: 96500 },
      ],
      safety: [
        { month: "Jul", incidents: 3, nearMisses: 12 },
        { month: "Aug", incidents: 2, nearMisses: 8 },
        { month: "Sep", incidents: 1, nearMisses: 6 },
        { month: "Oct", incidents: 0, nearMisses: 4 },
        { month: "Nov", incidents: 1, nearMisses: 7 },
        { month: "Dec", incidents: 0, nearMisses: 3 },
        { month: "Jan", incidents: 0, nearMisses: 2 },
      ],
    },
  }

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : "text-red-600"
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? "↗" : "↘"
  }

  const canGenerateReports = user.permissions.includes("reports_full") || user.role === "Manager"

  return (
    <div className="space-y-6">
      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {reportsData.kpis.map((kpi, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  <p className={`text-sm ${getTrendColor(kpi.trend)}`}>
                    {getTrendIcon(kpi.trend)} {kpi.change}
                  </p>
                </div>
                <kpi.icon className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList>
          <TabsTrigger value="dashboard">Analytics Dashboard</TabsTrigger>
          <TabsTrigger value="reports">Recent Reports</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          {canGenerateReports && <TabsTrigger value="generator">Report Generator</TabsTrigger>}
        </TabsList>

        {/* Analytics Dashboard */}
        <TabsContent value="dashboard" className="space-y-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Analytics Dashboard</h2>
            <div className="flex space-x-4">
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                  <SelectItem value="365">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Production Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Production Performance
                </CardTitle>
                <CardDescription>Monthly production targets vs actual output</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Production chart visualization</p>
                    <p className="text-sm text-gray-400">Target vs Actual over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChart className="w-5 h-5 mr-2" />
                  Safety Metrics
                </CardTitle>
                <CardDescription>Incidents and near-misses tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <LineChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Safety trends visualization</p>
                    <p className="text-sm text-gray-400">Incidents and near-misses over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Equipment Efficiency */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Equipment Efficiency
                </CardTitle>
                <CardDescription>Equipment performance breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Equipment efficiency pie chart</p>
                    <p className="text-sm text-gray-400">Operational vs maintenance vs downtime</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cost Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Cost Analysis
                </CardTitle>
                <CardDescription>Operating costs and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Cost trends visualization</p>
                    <p className="text-sm text-gray-400">Operating costs over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Recent Reports */}
        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Generated reports and documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportsData.reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{report.name}</h3>
                        <p className="text-sm text-gray-500">Type: {report.type}</p>
                        <p className="text-sm text-gray-600">Generated: {report.generated}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{report.size}</p>
                      <Badge variant="outline">{report.format}</Badge>
                      <div className="mt-2">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Report Templates */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportsData.templates.map((template) => (
              <Card key={template.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{template.name}</h3>
                    <Badge variant="outline">{template.category}</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Frequency:</span>
                      <span className="font-medium">{template.frequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Run:</span>
                      <span className="font-medium">{template.lastRun}</span>
                    </div>
                    {canGenerateReports && (
                      <Button className="w-full mt-4">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Report
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Report Generator */}
        {canGenerateReports && (
          <TabsContent value="generator" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Custom Report</CardTitle>
                  <CardDescription>Create a custom report with specific parameters</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="report-name">Report Name</Label>
                    <Input id="report-name" placeholder="Enter report name" />
                  </div>
                  <div>
                    <Label htmlFor="report-type">Report Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select report type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="production">Production Report</SelectItem>
                        <SelectItem value="safety">Safety Report</SelectItem>
                        <SelectItem value="inventory">Inventory Report</SelectItem>
                        <SelectItem value="financial">Financial Report</SelectItem>
                        <SelectItem value="maintenance">Maintenance Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="date-range">Date Range</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select date range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                        <SelectItem value="quarter">This Quarter</SelectItem>
                        <SelectItem value="year">This Year</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="format">Output Format</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="word">Word Document</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Reports</CardTitle>
                  <CardDescription>Generate common reports instantly</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Daily Production Summary
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Users className="w-4 h-4 mr-2" />
                    Weekly Safety Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Package className="w-4 h-4 mr-2" />
                    Inventory Status Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Clock className="w-4 h-4 mr-2" />
                    Equipment Downtime Analysis
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Monthly Cost Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
