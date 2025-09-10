"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, UserCheck, Clock, MapPin, Phone, Mail, Calendar, Search, Plus, Edit, Shield } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface OrganizationalCoordinationProps {
  user: LoginUser
}

export default function OrganizationalCoordination({ user }: OrganizationalCoordinationProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [selectedShift, setSelectedShift] = useState("all")

  // Staff data
  const staffData = {
    summary: {
      totalStaff: 200,
      activeToday: 156,
      onLeave: 12,
      departments: 8,
    },
    departments: [
      { id: "production", name: "Production", staff: 120, active: 95, manager: "Robert Johnson" },
      { id: "inventory", name: "Inventory", staff: 25, active: 20, manager: "Lisa Thompson" },
      { id: "maintenance", name: "Maintenance", staff: 18, active: 15, manager: "Mike Wilson" },
      { id: "safety", name: "Safety", staff: 12, active: 10, manager: "Sarah Davis" },
      { id: "transport", name: "Transport", staff: 15, active: 12, manager: "John Brown" },
      { id: "admin", name: "Administration", staff: 10, active: 4, manager: "Anna Garcia" },
    ],
    staff: [
      {
        id: "PROD-MGR-001",
        name: "Robert Johnson",
        role: "Manager",
        department: "Production",
        shift: "Day",
        status: "active",
        phone: "+1-555-0101",
        email: "r.johnson@washingtonmine.com",
        location: "Office A",
      },
      {
        id: "MINE-CAP-001",
        name: "Sarah Mitchell",
        role: "Mine Captain",
        department: "Production",
        shift: "Day",
        status: "active",
        phone: "+1-555-0102",
        email: "s.mitchell@washingtonmine.com",
        location: "Shaft A",
      },
      {
        id: "MINE-CAP-002",
        name: "David Wilson",
        role: "Mine Captain",
        department: "Production",
        shift: "Night",
        status: "active",
        phone: "+1-555-0103",
        email: "d.wilson@washingtonmine.com",
        location: "Shaft B",
      },
      {
        id: "SUPERVISOR-001",
        name: "Maria Garcia",
        role: "Supervisor",
        department: "Production",
        shift: "Day",
        status: "active",
        phone: "+1-555-0104",
        email: "m.garcia@washingtonmine.com",
        location: "Shaft A",
      },
      {
        id: "SUPERVISOR-002",
        name: "James Brown",
        role: "Supervisor",
        department: "Production",
        shift: "Evening",
        status: "active",
        phone: "+1-555-0105",
        email: "j.brown@washingtonmine.com",
        location: "Shaft C",
      },
      {
        id: "INV-MGR-001",
        name: "Lisa Thompson",
        role: "Manager",
        department: "Inventory",
        shift: "Day",
        status: "active",
        phone: "+1-555-0201",
        email: "l.thompson@washingtonmine.com",
        location: "Warehouse",
      },
      {
        id: "MAG-MASTER-001",
        name: "Carlos Rodriguez",
        role: "Magazine Master",
        department: "Inventory",
        shift: "Day",
        status: "active",
        phone: "+1-555-0202",
        email: "c.rodriguez@washingtonmine.com",
        location: "Magazine",
      },
      {
        id: "MAG-MASTER-002",
        name: "Ahmed Hassan",
        role: "Magazine Master",
        department: "Inventory",
        shift: "Night",
        status: "active",
        phone: "+1-555-0203",
        email: "a.hassan@washingtonmine.com",
        location: "Magazine",
      },
      {
        id: "STORES-001",
        name: "Jennifer Lee",
        role: "Stores Man",
        department: "Inventory",
        shift: "Day",
        status: "active",
        phone: "+1-555-0204",
        email: "j.lee@washingtonmine.com",
        location: "Store Room A",
      },
      {
        id: "STORES-002",
        name: "Peter Williams",
        role: "Stores Man",
        department: "Inventory",
        shift: "Evening",
        status: "active",
        phone: "+1-555-0205",
        email: "p.williams@washingtonmine.com",
        location: "Store Room B",
      },
      {
        id: "MINER-001",
        name: "John Smith",
        role: "Miner",
        department: "Production",
        shift: "Day",
        status: "active",
        phone: "+1-555-0301",
        email: "j.smith@washingtonmine.com",
        location: "Shaft A",
      },
      {
        id: "MINER-002",
        name: "Mike Johnson",
        role: "Miner",
        department: "Production",
        shift: "Day",
        status: "active",
        phone: "+1-555-0302",
        email: "m.johnson@washingtonmine.com",
        location: "Shaft B",
      },
      {
        id: "MINER-003",
        name: "Tom Anderson",
        role: "Miner",
        department: "Production",
        shift: "Evening",
        status: "on-leave",
        phone: "+1-555-0303",
        email: "t.anderson@washingtonmine.com",
        location: "Shaft C",
      },
    ],
    shifts: [
      { id: "day", name: "Day Shift", time: "06:00 - 14:00", staff: 85, capacity: 90 },
      { id: "evening", name: "Evening Shift", time: "14:00 - 22:00", staff: 71, capacity: 80 },
      { id: "night", name: "Night Shift", time: "22:00 - 06:00", staff: 44, capacity: 50 },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "on-leave":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Manager":
        return "bg-purple-100 text-purple-800"
      case "Mine Captain":
        return "bg-blue-100 text-blue-800"
      case "Supervisor":
        return "bg-green-100 text-green-800"
      case "Magazine Master":
        return "bg-orange-100 text-orange-800"
      case "Stores Man":
        return "bg-yellow-100 text-yellow-800"
      case "Miner":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const canManageStaff = user.permissions.includes("staff_management") || user.role === "Manager"

  const filteredStaff = staffData.staff.filter((staff) => {
    const matchesSearch =
      staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === "all" || staff.department.toLowerCase() === selectedDepartment
    const matchesShift = selectedShift === "all" || staff.shift.toLowerCase() === selectedShift

    return matchesSearch && matchesDepartment && matchesShift
  })

  return (
    <div className="space-y-6">
      {/* Staff Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Staff</p>
                <p className="text-2xl font-bold text-gray-900">{staffData.summary.totalStaff}</p>
                <p className="text-sm text-blue-600">Across {staffData.summary.departments} departments</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Today</p>
                <p className="text-2xl font-bold text-gray-900">{staffData.summary.activeToday}</p>
                <p className="text-sm text-green-600">78% attendance</p>
              </div>
              <UserCheck className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">On Leave</p>
                <p className="text-2xl font-bold text-gray-900">{staffData.summary.onLeave}</p>
                <p className="text-sm text-yellow-600">Scheduled absences</p>
              </div>
              <Calendar className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Departments</p>
                <p className="text-2xl font-bold text-gray-900">{staffData.summary.departments}</p>
                <p className="text-sm text-blue-600">Active divisions</p>
              </div>
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="staff" className="space-y-6">
        <TabsList>
          <TabsTrigger value="staff">Staff Directory</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="shifts">Shift Management</TabsTrigger>
          {canManageStaff && <TabsTrigger value="management">Staff Management</TabsTrigger>}
        </TabsList>

        {/* Staff Directory */}
        <TabsContent value="staff" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Staff Directory</CardTitle>
              <CardDescription>Search and view staff information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search staff..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="production">Production</SelectItem>
                    <SelectItem value="inventory">Inventory</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="safety">Safety</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedShift} onValueChange={setSelectedShift}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Shifts</SelectItem>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="evening">Evening</SelectItem>
                    <SelectItem value="night">Night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredStaff.map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="text-sm">{getUserInitials(staff.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">{staff.name}</h3>
                        <p className="text-sm text-gray-500">ID: {staff.id}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={getRoleColor(staff.role)}>{staff.role}</Badge>
                          <Badge variant="outline">{staff.department}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{staff.shift} Shift</p>
                      <p className="text-xs text-gray-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {staff.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(staff.status)}>{staff.status}</Badge>
                      <div className="flex items-center space-x-2 mt-2">
                        <Button size="sm" variant="ghost">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Mail className="w-4 h-4" />
                        </Button>
                        {canManageStaff && (
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Departments */}
        <TabsContent value="departments" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staffData.departments.map((department) => (
              <Card key={department.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{department.name}</h3>
                    <Badge variant="outline">{department.staff} staff</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Manager:</span>
                      <span className="text-sm font-medium">{department.manager}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active Today:</span>
                      <span className="text-sm font-medium">
                        {department.active}/{department.staff}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(department.active / department.staff) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Shift Management */}
        <TabsContent value="shifts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shift Overview</CardTitle>
              <CardDescription>Current shift staffing levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffData.shifts.map((shift) => (
                  <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{shift.name}</h3>
                        <p className="text-sm text-gray-500">{shift.time}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-medium">
                        {shift.staff}/{shift.capacity}
                      </p>
                      <p className="text-sm text-gray-500">Staff assigned</p>
                    </div>
                    <div className="w-32">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            (shift.staff / shift.capacity) >= 0.9
                              ? "bg-green-600"
                              : shift.staff / shift.capacity >= 0.7
                                ? "bg-yellow-600"
                                : "bg-red-600"
                          }`}
                          style={{ width: `${(shift.staff / shift.capacity) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {Math.round((shift.staff / shift.capacity) * 100)}% capacity
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Staff Management */}
        {canManageStaff && (
          <TabsContent value="management" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Staff</CardTitle>
                  <CardDescription>Register a new employee</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="staff-name">Full Name</Label>
                    <Input id="staff-name" placeholder="Enter full name" />
                  </div>
                  <div>
                    <Label htmlFor="staff-role">Role</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="miner">Miner</SelectItem>
                        <SelectItem value="supervisor">Supervisor</SelectItem>
                        <SelectItem value="mine-captain">Mine Captain</SelectItem>
                        <SelectItem value="stores-man">Stores Man</SelectItem>
                        <SelectItem value="magazine-master">Magazine Master</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="staff-department">Department</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="production">Production</SelectItem>
                        <SelectItem value="inventory">Inventory</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="safety">Safety</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="staff-shift">Shift</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select shift" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="day">Day Shift</SelectItem>
                        <SelectItem value="evening">Evening Shift</SelectItem>
                        <SelectItem value="night">Night Shift</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Staff Member
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common staff management tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Leave
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Users className="w-4 h-4 mr-2" />
                    Shift Reassignment
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Clock className="w-4 h-4 mr-2" />
                    Attendance Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Shield className="w-4 h-4 mr-2" />
                    Safety Training Status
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
