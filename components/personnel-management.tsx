"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Clock, Shield, Award, Search, UserPlus, Calendar } from "lucide-react"

export default function PersonnelManagement() {
  const personnelData = [
    {
      id: "EMP-001",
      name: "John Smith",
      role: "Mine Captain",
      department: "Production",
      shift: "Day Shift",
      status: "active",
      certifications: ["Mine Safety", "First Aid", "Heavy Equipment"],
      experience: "15 years",
      lastTraining: "2024-01-10",
      nextTraining: "2024-04-10",
    },
    {
      id: "EMP-002",
      name: "Maria Garcia",
      role: "Senior Miner",
      department: "Production",
      shift: "Evening Shift",
      status: "active",
      certifications: ["Mine Safety", "Explosives Handling"],
      experience: "8 years",
      lastTraining: "2024-01-05",
      nextTraining: "2024-04-05",
    },
    {
      id: "EMP-003",
      name: "David Chen",
      role: "Equipment Operator",
      department: "Production",
      shift: "Night Shift",
      status: "training",
      certifications: ["Heavy Equipment", "Mine Safety"],
      experience: "3 years",
      lastTraining: "2024-01-15",
      nextTraining: "2024-02-15",
    },
    {
      id: "EMP-004",
      name: "Sarah Wilson",
      role: "Safety Inspector",
      department: "Safety",
      shift: "Day Shift",
      status: "active",
      certifications: ["Safety Management", "Environmental", "First Aid"],
      experience: "12 years",
      lastTraining: "2023-12-20",
      nextTraining: "2024-03-20",
    },
    {
      id: "EMP-005",
      name: "Michael Brown",
      role: "Maintenance Technician",
      department: "Maintenance",
      shift: "Day Shift",
      status: "active",
      certifications: ["Mechanical Repair", "Electrical", "Hydraulics"],
      experience: "10 years",
      lastTraining: "2024-01-08",
      nextTraining: "2024-04-08",
    },
  ]

  const shiftSchedule = [
    {
      shift: "Day Shift",
      time: "06:00 - 14:00",
      personnel: 45,
      supervisor: "John Smith",
      areas: ["Pit A", "Pit B", "Processing"],
    },
    {
      shift: "Evening Shift",
      time: "14:00 - 22:00",
      personnel: 38,
      supervisor: "Maria Garcia",
      areas: ["Pit A", "Pit C", "Maintenance"],
    },
    {
      shift: "Night Shift",
      time: "22:00 - 06:00",
      personnel: 25,
      supervisor: "David Chen",
      areas: ["Security", "Emergency Response"],
    },
  ]

  const trainingSchedule = [
    {
      course: "Advanced Mine Safety",
      date: "2024-02-15",
      duration: "8 hours",
      instructor: "Safety Department",
      attendees: 12,
      status: "scheduled",
    },
    {
      course: "Equipment Operation Certification",
      date: "2024-02-20",
      duration: "16 hours",
      instructor: "External Trainer",
      attendees: 8,
      status: "scheduled",
    },
    {
      course: "Emergency Response Training",
      date: "2024-02-25",
      duration: "4 hours",
      instructor: "Fire Department",
      attendees: 25,
      status: "scheduled",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "training":
        return "bg-blue-100 text-blue-800"
      case "leave":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Personnel Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Personnel</p>
                <p className="text-2xl font-bold text-gray-900">{personnelData.length}</p>
                <p className="text-sm text-blue-600">Active employees</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">On Duty</p>
                <p className="text-2xl font-bold text-gray-900">
                  {personnelData.filter((p) => p.status === "active").length}
                </p>
                <p className="text-sm text-green-600">Currently working</p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Training</p>
                <p className="text-2xl font-bold text-gray-900">
                  {personnelData.filter((p) => p.status === "training").length}
                </p>
                <p className="text-sm text-blue-600">Skill development</p>
              </div>
              <Award className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Safety Score</p>
                <p className="text-2xl font-bold text-gray-900">98.5%</p>
                <p className="text-sm text-green-600">Compliance rate</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="personnel" className="space-y-4">
        <TabsList>
          <TabsTrigger value="personnel">Personnel Directory</TabsTrigger>
          <TabsTrigger value="shifts">Shift Management</TabsTrigger>
          <TabsTrigger value="training">Training & Certification</TabsTrigger>
          <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="personnel" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personnel Directory</CardTitle>
              <CardDescription>Manage employee information and assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="Search personnel..." className="pl-10" />
                  </div>
                </div>
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="production">Production</SelectItem>
                    <SelectItem value="safety">Safety</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
                <Button>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Employee
                </Button>
              </div>

              <div className="space-y-4">
                {personnelData.map((person) => (
                  <div key={person.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-medium">
                            {person.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{person.name}</h3>
                          <p className="text-sm text-gray-600">
                            {person.role} • {person.department}
                          </p>
                          <p className="text-sm text-gray-500">ID: {person.id}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(person.status)}>{person.status}</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="font-medium">Shift:</span>
                        <div className="mt-1">{person.shift}</div>
                      </div>
                      <div>
                        <span className="font-medium">Experience:</span>
                        <div className="mt-1">{person.experience}</div>
                      </div>
                      <div>
                        <span className="font-medium">Last Training:</span>
                        <div className="mt-1">{person.lastTraining}</div>
                      </div>
                      <div>
                        <span className="font-medium">Next Training:</span>
                        <div className="mt-1">{person.nextTraining}</div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <span className="font-medium text-sm">Certifications:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {person.certifications.map((cert, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        View Profile
                      </Button>
                      <Button size="sm" variant="outline">
                        Edit Details
                      </Button>
                      <Button size="sm">Schedule Training</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shifts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Shift Management</CardTitle>
              <CardDescription>Current shift assignments and scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {shiftSchedule.map((shift, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-lg">{shift.shift}</h4>
                        <p className="text-sm text-gray-600">{shift.time}</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">{shift.personnel} personnel</Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Supervisor:</span>
                        <div className="mt-1">{shift.supervisor}</div>
                      </div>
                      <div>
                        <span className="font-medium">Coverage Areas:</span>
                        <div className="mt-1">{shift.areas.join(", ")}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          View Schedule
                        </Button>
                        <Button size="sm">Manage Shift</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Training & Certification</CardTitle>
              <CardDescription>Upcoming training sessions and certification tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingSchedule.map((training, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{training.course}</h4>
                          <p className="text-sm text-gray-600">
                            {training.date} • {training.duration}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">{training.attendees} attendees</Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Instructor:</span>
                        <div className="mt-1">{training.instructor}</div>
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>
                        <div className="mt-1 capitalize">{training.status}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Button size="sm">Manage</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Performance metrics by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Production</span>
                    <span className="text-sm font-medium">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Safety</span>
                    <span className="text-sm font-medium">98.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maintenance</span>
                    <span className="text-sm font-medium">91.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Administration</span>
                    <span className="text-sm font-medium">96.1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Training Completion</CardTitle>
                <CardDescription>Certification and training status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Mine Safety</span>
                    <span className="text-sm font-medium">100%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Equipment Operation</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">First Aid</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Emergency Response</span>
                    <span className="text-sm font-medium">89%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
