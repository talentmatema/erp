"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Target, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function ProductionPlanning() {
  const productionTargets = [
    {
      material: "Coal",
      target: 100000,
      achieved: 78450,
      unit: "tons",
      deadline: "2024-01-31",
      status: "On Track"
    },
    {
      material: "Iron Ore",
      target: 50000,
      achieved: 42300,
      unit: "tons",
      deadline: "2024-01-31",
      status: "On Track"
    },
    {
      material: "Waste Rock",
      target: 200000,
      achieved: 156800,
      unit: "tons",
      deadline: "2024-01-31",
      status: "Ahead"
    }
  ]

  const dailyProduction = [
    { date: "2024-01-15", coal: 3200, ore: 1800, waste: 6500, target: 11500, achieved: 11500 },
    { date: "2024-01-14", coal: 3100, ore: 1750, waste: 6200, target: 11050, achieved: 11050 },
    { date: "2024-01-13", coal: 2950, ore: 1650, waste: 5900, target: 10500, achieved: 10500 },
    { date: "2024-01-12", coal: 3300, ore: 1900, waste: 6800, target: 12000, achieved: 12000 },
    { date: "2024-01-11", coal: 3150, ore: 1800, waste: 6400, target: 11350, achieved: 11350 }
  ]

  const shifts = [
    {
      shift: "Day Shift",
      time: "06:00 - 18:00",
      supervisor: "Robert Brown",
      crew: 45,
      equipment: 12,
      target: 4500,
      status: "Active"
    },
    {
      shift: "Night Shift",
      time: "18:00 - 06:00",
      supervisor: "Maria Garcia",
      crew: 38,
      equipment: 10,
      target: 3800,
      status: "Scheduled"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "On Track":
        return <Badge className="bg-blue-100 text-blue-800">On Track</Badge>
      case "Ahead":
        return <Badge className="bg-green-100 text-green-800">Ahead</Badge>
      case "Behind":
        return <Badge variant="destructive">Behind</Badge>
      case "Active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "Scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const totalTarget = productionTargets.reduce((sum, item) => sum + item.target, 0)
  const totalAchieved = productionTargets.reduce((sum, item) => sum + item.achieved, 0)
  const overallProgress = (totalAchieved / totalTarget) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Production Planning</h2>
        <p className="text-muted-foreground">Monitor production targets and optimize mining operations</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallProgress.toFixed(1)}%</div>
            <Progress value={overallProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Monthly target completion</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Output</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">11,500</div>
            <p className="text-xs text-green-600">+5.2% from yesterday</p>
            <p className="text-xs text-muted-foreground">tons produced</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Shifts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Day & Night operations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">94.2%</div>
            <p className="text-xs text-muted-foreground">Production efficiency</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Targets */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Production Targets</CardTitle>
            <CardDescription>Track progress against monthly goals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productionTargets.map((target, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{target.material}</span>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(target.status)}
                      <span className="text-sm text-muted-foreground">
                        {target.achieved.toLocaleString()} / {target.target.toLocaleString()} {target.unit}
                      </span>
                    </div>
                  </div>
                  <Progress value={(target.achieved / target.target) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{((target.achieved / target.target) * 100).toFixed(1)}% complete</span>
                    <span>Due: {target.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Shift Management */}
        <Card>
          <CardHeader>
            <CardTitle>Shift Management</CardTitle>
            <CardDescription>Current shift operations and scheduling</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {shifts.map((shift, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{shift.shift}</h4>
                      <p className="text-sm text-muted-foreground">{shift.time}</p>
                    </div>
                    {getStatusBadge(shift.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Supervisor:</span>
                      <p className="font-medium">{shift.supervisor}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Target:</span>
                      <p className="font-medium">{shift.target.toLocaleString()} tons</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Crew Size:</span>
                      <p className="font-medium">{shift.crew} workers</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Equipment:</span>
                      <p className="font-medium">{shift.equipment} units</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Production History */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Production History</CardTitle>
          <CardDescription>Recent production performance by material type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Coal (tons)</TableHead>
                  <TableHead>Iron Ore (tons)</TableHead>
                  <TableHead>Waste Rock (tons)</TableHead>
                  <TableHead>Total Target</TableHead>
                  <TableHead>Total Achieved</TableHead>
                  <TableHead>Performance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dailyProduction.map((day, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{day.date}</TableCell>
                    <TableCell>{day.coal.toLocaleString()}</TableCell>
                    <TableCell>{day.ore.toLocaleString()}</TableCell>
                    <TableCell>{day.waste.toLocaleString()}</TableCell>
                    <TableCell>{day.target.toLocaleString()}</TableCell>
                    <TableCell>{day.achieved.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {day.achieved >= day.target ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-orange-500" />
                        )}
                        <span className={day.achieved >= day.target ? "text-green-600" : "text-orange-600"}>
                          {((day.achieved / day.target) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </TableCell>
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
