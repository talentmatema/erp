"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Search, Plus, ShoppingCart, FileText, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function ProcurementModule() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const purchaseOrders = [
    {
      id: "PO-2024-001",
      supplier: "MiningTech Solutions",
      items: "Drill Bits, Safety Equipment",
      totalAmount: 15750.00,
      status: "Pending Approval",
      requestedBy: "John Smith",
      dateCreated: "2024-01-15",
      expectedDelivery: "2024-01-25",
      priority: "High"
    },
    {
      id: "PO-2024-002",
      supplier: "Industrial Fluids Co.",
      items: "Hydraulic Oil, Lubricants",
      totalAmount: 8950.00,
      status: "Approved",
      requestedBy: "Mike Johnson",
      dateCreated: "2024-01-14",
      expectedDelivery: "2024-01-22",
      priority: "Medium"
    },
    {
      id: "PO-2024-003",
      supplier: "ConveyorPro Industries",
      items: "Conveyor Belt Sections",
      totalAmount: 25000.00,
      status: "Delivered",
      requestedBy: "Sarah Wilson",
      dateCreated: "2024-01-10",
      expectedDelivery: "2024-01-20",
      priority: "High"
    },
    {
      id: "PO-2024-004",
      supplier: "SafetyFirst Equipment",
      items: "Safety Helmets, Protective Gear",
      totalAmount: 4500.00,
      status: "In Transit",
      requestedBy: "Lisa Davis",
      dateCreated: "2024-01-12",
      expectedDelivery: "2024-01-18",
      priority: "Low"
    }
  ]

  const suppliers = [
    {
      id: "SUP-001",
      name: "MiningTech Solutions",
      category: "Equipment & Tools",
      rating: 4.8,
      totalOrders: 45,
      onTimeDelivery: 96,
      contact: "contact@miningtech.com",
      phone: "+1-555-0123"
    },
    {
      id: "SUP-002",
      name: "Industrial Fluids Co.",
      category: "Fluids & Chemicals",
      rating: 4.6,
      totalOrders: 32,
      onTimeDelivery: 94,
      contact: "orders@industrialfluids.com",
      phone: "+1-555-0124"
    },
    {
      id: "SUP-003",
      name: "ConveyorPro Industries",
      category: "Heavy Equipment Parts",
      rating: 4.9,
      totalOrders: 28,
      onTimeDelivery: 98,
      contact: "sales@conveyorpro.com",
      phone: "+1-555-0125"
    },
    {
      id: "SUP-004",
      name: "SafetyFirst Equipment",
      category: "Safety Equipment",
      rating: 4.7,
      totalOrders: 38,
      onTimeDelivery: 95,
      contact: "info@safetyfirst.com",
      phone: "+1-555-0126"
    }
  ]

  const procurementRequests = [
    {
      id: "PR-2024-001",
      item: "Replacement Drill Bits",
      quantity: 50,
      urgency: "High",
      requestedBy: "Operations Team",
      department: "Mining Operations",
      estimatedCost: 6250.00,
      status: "Under Review",
      dateRequested: "2024-01-16"
    },
    {
      id: "PR-2024-002",
      item: "Hydraulic Hoses",
      quantity: 25,
      urgency: "Medium",
      requestedBy: "Maintenance Team",
      department: "Equipment Maintenance",
      estimatedCost: 1875.00,
      status: "Approved",
      dateRequested: "2024-01-15"
    }
  ]

  const statusOptions = ["all", "Pending Approval", "Approved", "In Transit", "Delivered", "Cancelled"]

  const filteredOrders = purchaseOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending Approval":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Approval</Badge>
      case "Approved":
        return <Badge className="bg-blue-100 text-blue-800">Approved</Badge>
      case "In Transit":
        return <Badge className="bg-purple-100 text-purple-800">In Transit</Badge>
      case "Delivered":
        return <Badge className="bg-green-100 text-green-800">Delivered</Badge>
      case "Cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      case "Under Review":
        return <Badge className="bg-orange-100 text-orange-800">Under Review</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge variant="destructive">High</Badge>
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const totalPendingValue = purchaseOrders
    .filter(order => order.status === "Pending Approval")
    .reduce((sum, order) => sum + order.totalAmount, 0)

  const totalApprovedValue = purchaseOrders
    .filter(order => order.status === "Approved" || order.status === "In Transit")
    .reduce((sum, order) => sum + order.totalAmount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold">Procurement Management</h2>
          <p className="text-muted-foreground">Manage purchase orders, suppliers, and procurement requests</p>
        </div>
        <div className="flex space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Purchase Order
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Purchase Order</DialogTitle>
                <DialogDescription>Enter the details for the new purchase order.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="supplier">Supplier</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        {suppliers.map(supplier => (
                          <SelectItem key={supplier.id} value={supplier.id}>
                            {supplier.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="items">Items Description</Label>
                  <Textarea id="items" placeholder="Describe the items to be purchased..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="amount">Total Amount ($)</Label>
                    <Input id="amount" type="number" step="0.01" />
                  </div>
                  <div>
                    <Label htmlFor="delivery">Expected Delivery</Label>
                    <Input id="delivery" type="date" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Save as Draft</Button>
                <Button type="submit">Create Order</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchaseOrders.length}</div>
            <p className="text-xs text-muted-foreground">Active purchase orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              ${totalPendingValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved Orders</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${totalApprovedValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">In process</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Suppliers</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suppliers.length}</div>
            <p className="text-xs text-muted-foreground">Registered suppliers</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Purchase Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Purchase Orders</CardTitle>
            <CardDescription>Manage and track purchase orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map(status => (
                    <SelectItem key={status} value={status}>
                      {status === "all" ? "All Status" : status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Expected Delivery</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.supplier}</TableCell>
                      <TableCell className="max-w-xs truncate">{order.items}</TableCell>
                      <TableCell>${order.totalAmount.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                      <TableCell>{order.expectedDelivery}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Procurement Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Procurement Requests</CardTitle>
            <CardDescription>Pending procurement requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {procurementRequests.map((request, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{request.item}</h4>
                      <p className="text-sm text-muted-foreground">Qty: {request.quantity}</p>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Requested by:</span>
                      <span>{request.requestedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Department:</span>
                      <span>{request.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. Cost:</span>
                      <span>${request.estimatedCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Urgency:</span>
                      {getPriorityBadge(request.urgency)}
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" className="flex-1">Approve</Button>
                    <Button variant="outline" size="sm" className="flex-1">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Supplier Management */}
      <Card>
        <CardHeader>
          <CardTitle>Supplier Management</CardTitle>
          <CardDescription>Manage supplier relationships and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Total Orders</TableHead>
                  <TableHead>On-Time Delivery</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-medium">{supplier.id}</TableCell>
                    <TableCell>{supplier.name}</TableCell>
                    <TableCell>{supplier.category}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">★</span>
                        <span>{supplier.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>{supplier.totalOrders}</TableCell>
                    <TableCell>
                      <Badge variant={supplier.onTimeDelivery >= 95 ? "default" : "secondary"}>
                        {supplier.onTimeDelivery}%
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{supplier.contact}</div>
                        <div className="text-muted-foreground">{supplier.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">Edit</Button>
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
