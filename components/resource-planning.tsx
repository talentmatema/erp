"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, BarChart3, TrendingUp, Calendar, Target, Layers } from 'lucide-react'

export default function ResourcePlanning() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")

  const mineReserves = [
    {
      location: "Pit A - North",
      material: "Coal",
      proven: 2500000,
      probable: 800000,
      inferred: 1200000,
      grade: 6800,
      strippingRatio: 2.5,
      lifespan: 8.5,
      status: "Active"
    },
    {
      location: "Pit A - South",
      material: "Coal",
      proven: 1800000,
      probable: 600000,
      inferred: 900000,
      grade: 7200,
      strippingRatio: 3.1,
      lifespan: 6.2,
      status: "Active"
    },
    {
      location: "Pit B - East",
      material: "Iron Ore",
      proven: 3200000,
      probable: 1100000,
      inferred: 1800000,
      grade: 58.5,
      strippingRatio: 1.8,
      lifespan: 12.3,
      status: "Development"
    },
    {
      location: "Underground - Level 1",
      material: "Coal",
      proven: 950000,
      probable: 300000,
      inferred: 450000,
      grade: 7800,
      strippingRatio: 0,
      lifespan: 4.8,
      status: "Planning"
    }
  ]

  const productionPlan = [
    {
      period: "Q1 2024",
      coal: 850000,
      ironOre: 420000,
      waste: 2100000,
      totalTons: 3370000,
      progress: 78,
      status: "On Track"
    },
    {
      period: "Q2 2024",
      coal: 920000,
      ironOre: 480000,
      waste: 2300000,
      totalTons: 3700000,
      progress: 0,
      status: "Planned"
    },
    {
      period: "Q3 2024",
      coal: 880000,
      ironOre: 450000,
      waste: 2200000,
      totalTons: 3530000,
      progress: 0,
      status: "Planned"
    },
    {
      period: "Q4 2024",
      coal: 950000,
      ironOre: 520000,
      waste: 2400000,
      totalTons: 3870000,
      progress: 0,
      status: "Planned"
    }
  ]

  const resourceAllocation = [
    {
      resource: "Heavy Equipment",
      allocated: 24,
      available: 28,
      utilization: 85.7,
      efficiency: 92.3,
      location: "Pit A"
    },
    {
      resource: "Personnel",
      allocated: 342,
      available: 380,
      utilization: 90.0,
      efficiency: 88.5,
      location: "All Sites"
    },
    {
      resource: "Processing Capacity",
      allocated: 2800,
      available: 3200,
      utilization: 87.5,
      efficiency: 94.2,
      location: "Processing Plant"
    },
    {
      resource: "Transport Fleet",
      allocated: 18,
      available: 22,
      utilization: 81.8,
      efficiency: 89.7,
      location: "All Sites"
    }
  ]

  const explorationData = [
    {
      project: "North Extension Survey",
      type: "Geological Survey",
      status: "In Progress",
      completion: 65,
      estimatedReserves: "1.2M tons",
      confidence: "Probable",
      startDate: "2024-01-10",
      expectedCompletion: "2024-03-15"
    },
    {
      project: "Deep Core Drilling - Pit B",
      type: "Core Drilling",
      status: "Completed",
      completion: 100,
      estimatedReserves: "2.8M tons",
      confidence: "Proven",
      startDate: "2023-11-01",
      expectedCompletion: "2024-01-15"
    },
    {
      project: "Geophysical Mapping - East Block",
      type: "Geophysical",
      status: "Planning",
      completion: 0,
      estimatedReserves: "Unknown",
      confidence: "Inferred",
      startDate: "2024-02-01",
      expectedCompletion: "2024-05-30"
    }
  ]

  const locations = ["all", "Pit A - North", "Pit A - South", "Pit B - East", "Underground - Level 1"]

  const filteredReserves = mineReserves.filter(reserve => {
    const matchesSearch = reserve.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reserve.material.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = locationFilter === "all" || reserve.location === locationFilter
    return matchesSearch && matchesLocation
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "Development":
        return <Badge className="bg-blue-100 text-blue-800">Development</Badge>
      case "Planning":
        return <Badge className="bg-orange-100 text-orange-800">Planning</Badge>
      case "On Track":
        return <Badge className="bg-green-100 text-green-800">On Track</Badge>
      case "Planned":
        return <Badge className="bg-blue-100 text-blue-800">Planned</Badge>
      case "In Progress":
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>
      case "Completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const totalProven = mineReserves.reduce((sum, reserve) => sum + reserve.proven, 0)
  const totalProbable = mineReserves.reduce((sum, reserve) => sum + reserve.probable, 0)
  const totalInferred = mineReserves.reduce((sum, reserve) => sum + reserve.inferred, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Resource Planning & Management</h2>
        <p className="text-muted-foreground">Strategic planning and optimization of mining resources</p>
      </div>

      <Tabs defaultValue="reserves" className="space-y-6">
        <TabsList>
          <TabsTrigger value="reserves">Mine Reserves</TabsTrigger>
          <TabsTrigger value="planning">Production Planning</TabsTrigger>
          <TabsTrigger value="allocation">Resource Allocation</TabsTrigger>
          <TabsTrigger value="exploration">Exploration</TabsTrigger>
        </TabsList>

        <TabsContent value="reserves" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Proven Reserves</CardTitle>
                <Target className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {(totalProven / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs text-muted-foreground">tons proven reserves</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Probable Reserves</CardTitle>
                <BarChart3 className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {(totalProbable / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs text-muted-foreground">tons probable reserves</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Inferred Reserves</CardTitle>
                <Layers className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {(totalInferred / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs text-muted-foreground">tons inferred reserves</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mine Life</CardTitle>
                <Calendar className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {(mineReserves.reduce((sum, reserve) => sum + reserve.lifespan, 0) / mineReserves.length).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground">years average life</p>
              </CardContent>
            </Card>
          </div>

          {/* Mine Reserves Table */}
          <Card>
            <CardHeader>
              <CardTitle>Mine Reserves Inventory</CardTitle>
              <CardDescription>Detailed breakdown of mineral reserves by location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reserves..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map(location => (
                      <SelectItem key={location} value={location}>
                        {location === "all" ? "All Locations" : location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Location</TableHead>
                      <TableHead>Material</TableHead>
                      <TableHead>Proven (tons)</TableHead>
                      <TableHead>Probable (tons)</TableHead>
                      <TableHead>Inferred (tons)</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Strip Ratio</TableHead>
                      <TableHead>Mine Life (years)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReserves.map((reserve, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{reserve.location}</TableCell>
                        <TableCell>{reserve.material}</TableCell>
                        <TableCell>{reserve.proven.toLocaleString()}</TableCell>
                        <TableCell>{reserve.probable.toLocaleString()}</TableCell>
                        <TableCell>{reserve.inferred.toLocaleString()}</TableCell>
                        <TableCell>
                          {reserve.material === "Coal" ? `${reserve.grade} kcal/kg` : `${reserve.grade}% Fe`}
                        </TableCell>
                        <TableCell>{reserve.strippingRatio === 0 ? "N/A" : `${reserve.strippingRatio}:1`}</TableCell>
                        <TableCell>{reserve.lifespan}</TableCell>
                        <TableCell>{getStatusBadge(reserve.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="planning" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Annual Production Plan</CardTitle>
              <CardDescription>Quarterly production targets and progress tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Coal (tons)</TableHead>
                      <TableHead>Iron Ore (tons)</TableHead>
                      <TableHead>Waste (tons)</TableHead>
                      <TableHead>Total (tons)</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productionPlan.map((plan, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{plan.period}</TableCell>
                        <TableCell>{plan.coal.toLocaleString()}</TableCell>
                        <TableCell>{plan.ironOre.toLocaleString()}</TableCell>
                        <TableCell>{plan.waste.toLocaleString()}</TableCell>
                        <TableCell className="font-medium">{plan.totalTons.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Progress value={plan.progress} className="w-16 h-2" />
                            <span className="text-xs">{plan.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(plan.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resource Allocation & Utilization</CardTitle>
              <CardDescription>Current allocation and efficiency of mining resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {resourceAllocation.map((resource, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{resource.resource}</h4>
                        <p className="text-sm text-gray-600">Location: {resource.location}</p>
                      </div>
                      <Badge variant="outline">
                        {resource.utilization.toFixed(1)}% utilized
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <span className="text-sm text-gray-500">Allocated:</span>
                        <p className="font-medium">{resource.allocated.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Available:</span>
                        <p className="font-medium">{resource.available.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Utilization:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={resource.utilization} className="flex-1 h-2" />
                          <span className="text-xs">{resource.utilization.toFixed(1)}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Efficiency:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={resource.efficiency} className="flex-1 h-2" />
                          <span className="text-xs">{resource.efficiency.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exploration" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Exploration Projects</CardTitle>
              <CardDescription>Current and planned exploration activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {explorationData.map((project, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{project.project}</h4>
                        <p className="text-sm text-gray-600">{project.type}</p>
                      </div>
                      <div className="flex space-x-2">
                        {getStatusBadge(project.status)}
                        <Badge variant="outline">{project.confidence}</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Progress:</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Progress value={project.completion} className="flex-1 h-2" />
                          <span className="font-medium">{project.completion}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500">Est. Reserves:</span>
                        <p className="font-medium">{project.estimatedReserves}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Start Date:</span>
                        <p className="font-medium">{project.startDate}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Expected Completion:</span>
                        <p className="font-medium">{project.expectedCompletion}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
