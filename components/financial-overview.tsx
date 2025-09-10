"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign, TrendingUp, TrendingDown, PieChart, Calculator } from 'lucide-react'

export default function FinancialOverview() {
  const financialMetrics = [
    {
      title: "Monthly Revenue",
      value: "$2,847,500",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Operating Costs",
      value: "$1,456,200",
      change: "+3.2%",
      trend: "up",
      icon: Calculator,
      color: "text-red-600"
    },
    {
      title: "Net Profit",
      value: "$1,391,300",
      change: "+18.7%",
      trend: "up",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: "Profit Margin",
      value: "48.9%",
      change: "+2.1%",
      trend: "up",
      icon: PieChart,
      color: "text-blue-600"
    }
  ]

  const costBreakdown = [
    { category: "Labor", amount: 485600, percentage: 33.3, color: "bg-blue-500" },
    { category: "Equipment", amount: 378900, percentage: 26.0, color: "bg-green-500" },
    { category: "Fuel & Energy", amount: 291800, percentage: 20.0, color: "bg-orange-500" },
    { category: "Materials", amount: 175200, percentage: 12.0, color: "bg-purple-500" },
    { category: "Maintenance", amount: 87600, percentage: 6.0, color: "bg-red-500" },
    { category: "Other", amount: 37100, percentage: 2.7, color: "bg-gray-500" }
  ]

  const revenueStreams = [
    {
      source: "Coal Sales",
      amount: 1847500,
      percentage: 64.9,
      change: "+15.2%"
    },
    {
      source: "Iron Ore Sales",
      amount: 685200,
      percentage: 24.1,
      change: "+8.7%"
    },
    {
      source: "Equipment Rental",
      amount: 234800,
      percentage: 8.2,
      change: "+5.3%"
    },
    {
      source: "Consulting Services",
      amount: 80000,
      percentage: 2.8,
      change: "+12.1%"
    }
  ]

  const budgetComparison = [
    { category: "Production", budgeted: 850000, actual: 823400, variance: -26600 },
    { category: "Labor", budgeted: 500000, actual: 485600, variance: -14400 },
    { category: "Equipment", budgeted: 400000, actual: 378900, variance: -21100 },
    { category: "Maintenance", budgeted: 100000, actual: 87600, variance: -12400 },
    { category: "Energy", budgeted: 300000, actual: 291800, variance: -8200 }
  ]

  const totalBudgeted = budgetComparison.reduce((sum, item) => sum + item.budgeted, 0)
  const totalActual = budgetComparison.reduce((sum, item) => sum + item.actual, 0)
  const totalVariance = totalBudgeted - totalActual

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Financial Overview</h2>
        <p className="text-muted-foreground">Monitor financial performance and cost management</p>
      </div>

      {/* Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financialMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {metric.change}
                </span>
                <span>from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
            <CardDescription>Operating expenses by category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {costBreakdown.map((cost, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{cost.category}</span>
                  <span className="text-sm font-medium">${cost.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Progress value={cost.percentage} className="flex-1 h-2" />
                  <span className="text-sm text-muted-foreground w-12">{cost.percentage}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Revenue Streams */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Streams</CardTitle>
            <CardDescription>Income sources and performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {revenueStreams.map((stream, index) => (
              <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{stream.source}</div>
                  <div className="text-sm text-muted-foreground">{stream.percentage}% of total</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${stream.amount.toLocaleString()}</div>
                  <div className="text-sm text-green-600">{stream.change}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Budget vs Actual */}
      <Card>
        <CardHeader>
          <CardTitle>Budget vs Actual Performance</CardTitle>
          <CardDescription>Monthly budget comparison and variance analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Budgeted</TableHead>
                  <TableHead>Actual</TableHead>
                  <TableHead>Variance</TableHead>
                  <TableHead>Performance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {budgetComparison.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.category}</TableCell>
                    <TableCell>${item.budgeted.toLocaleString()}</TableCell>
                    <TableCell>${item.actual.toLocaleString()}</TableCell>
                    <TableCell>
                      <span className={item.variance < 0 ? "text-green-600" : "text-red-600"}>
                        ${Math.abs(item.variance).toLocaleString()}
                        {item.variance < 0 ? " under" : " over"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={item.variance < 0 ? "default" : "destructive"}
                        className={item.variance < 0 ? "bg-green-100 text-green-800" : ""}
                      >
                        {item.variance < 0 ? "Under Budget" : "Over Budget"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="border-t-2">
                  <TableCell className="font-bold">Total</TableCell>
                  <TableCell className="font-bold">${totalBudgeted.toLocaleString()}</TableCell>
                  <TableCell className="font-bold">${totalActual.toLocaleString()}</TableCell>
                  <TableCell className="font-bold">
                    <span className="text-green-600">
                      ${totalVariance.toLocaleString()} under
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800">
                      Under Budget
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
