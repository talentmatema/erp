"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Truck, Package, DollarSign, MapPin, Phone, Building, Search, Plus } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface SupplyChainManagementProps {
  user: LoginUser
}

export default function SupplyChainManagement({ user }: SupplyChainManagementProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Supply chain data
  const supplyChainData = {
    summary: {
      activeOrders: 24,
      pendingDeliveries: 8,
      totalSuppliers: 45,
      monthlySpend: 850000,
    },
    orders: [
      {
        id: "PO-2024-001",
        supplier: "Mining Equipment Co.",
        items: "Drill Bits x50",
        value: 125000,
        status: "delivered",
        deliveryDate: "2024-01-15",
        orderDate: "2024-01-10",
      },
      {
        id: "PO-2024-002",
        supplier: "Safety First Ltd.",
        items: "Hard Hats x100",
        value: 15000,
        status: "in-transit",
        deliveryDate: "2024-01-18",
        orderDate: "2024-01-12",
      },
      {
        id: "PO-2024-003",
        supplier: "Explosive Solutions",
        items: "ANFO x2000kg",
        value: 85000,
        status: "pending",
        deliveryDate: "2024-01-20",
        orderDate: "2024-01-14",
      },
      {
        id: "PO-2024-004",
        supplier: "Industrial Tools Inc.",
        items: "Hydraulic Jacks x10",
        value: 45000,
        status: "confirmed",
        deliveryDate: "2024-01-22",
        orderDate: "2024-01-15",
      },
      {
        id: "PO-2024-005",
        supplier: "Fuel Depot",
        items: "Diesel Fuel x5000L",
        value: 25000,
        status: "in-transit",
        deliveryDate: "2024-01-17",
        orderDate: "2024-01-13",
      },
    ],
    suppliers: [
      {
        id: "SUP-001",
        name: "Mining Equipment Co.",
        category: "Equipment",
        rating: 4.8,
        orders: 156,
        contact: "+1-555-1001",
        location: "Denver, CO",
      },
      {
        id: "SUP-002",
        name: "Safety First Ltd.",
        category: "Safety",
        rating: 4.9,
        orders: 89,
        contact: "+1-555-1002",
        location: "Phoenix, AZ",
      },
      {
        id: "SUP-003",
        name: "Explosive Solutions",
        category: "Explosives",
        rating: 4.7,
        orders: 67,
        contact: "+1-555-1003",
        location: "Salt Lake City, UT",
      },
      {
        id: "SUP-004",
        name: "Industrial Tools Inc.",
        category: "Tools",
        rating: 4.6,
        orders: 134,
        contact: "+1-555-1004",
        location: "Las Vegas, NV",
      },
      {
        id: "SUP-005",
        name: "Fuel Depot",
        category: "Consumables",
        rating: 4.5,
        orders: 245,
        contact: "+1-555-1005",
        location: "Reno, NV",
      },
    ],
    deliveries: [
      {
        id: "DEL-001",
        order: "PO-2024-002",
        supplier: "Safety First Ltd.",
        status: "en-route",
        eta: "2024-01-18 14:00",
        driver: "Mike Johnson",
        vehicle: "TRK-001",
      },
      {
        id: "DEL-002",
        order: "PO-2024-005",
        supplier: "Fuel Depot",
        status: "loading",
        eta: "2024-01-17 10:30",
        driver: "Sarah Wilson",
        vehicle: "TRK-002",
      },
      {
        id: "DEL-003",
        order: "PO-2024-001",
        supplier: "Mining Equipment Co.",
        status: "delivered",
        eta: "2024-01-15 09:15",
        driver: "Tom Brown",
        vehicle: "TRK-003",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in-transit":
        return "bg-blue-100 text-blue-800"
      case "confirmed":
        return "bg-yellow-100 text-yellow-800"
      case "pending":
        return "bg-orange-100 text-orange-800"
      case "en-route":
        return "bg-blue-100 text-blue-800"
      case "loading":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRatingStars = (rating: number) => {
    return "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating))
  }

  const canManageOrders = user.permissions.includes("procurement_full") || user.role === "Manager"

  const filteredOrders = supplyChainData.orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || order.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Supply Chain Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Orders</p>
                <p className="text-2xl font-bold text-gray-900">{supplyChainData.summary.activeOrders}</p>
                <p className="text-sm text-blue-600">This month</p>
              </div>
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Deliveries</p>
                <p className="text-2xl font-bold text-gray-900">{supplyChainData.summary.pendingDeliveries}</p>
                <p className="text-sm text-yellow-600">In transit</p>
              </div>
              <Truck className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{supplyChainData.summary.totalSuppliers}</p>
                <p className="text-sm text-green-600">Active partners</p>
              </div>
              <Building className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Monthly Spend</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${(supplyChainData.summary.monthlySpend / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-green-600">+12% vs last month</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList>
          <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
          {canManageOrders && <TabsTrigger value="procurement">Procurement</TabsTrigger>}
        </TabsList>

        {/* Purchase Orders */}
        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Purchase Orders</CardTitle>
              <CardDescription>Track and manage purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search orders..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="in-transit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{order.id}</h3>
                        <p className="text-sm text-gray-500">{order.supplier}</p>
                        <p className="text-sm text-gray-600">{order.items}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-medium">${order.value.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">Order Value</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{order.deliveryDate}</p>
                      <p className="text-sm text-gray-500">Expected Delivery</p>
                    </div>
                    <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Suppliers */}
        <TabsContent value="suppliers" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supplyChainData.suppliers.map((supplier) => (
              <Card key={supplier.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{supplier.name}</h3>
                    <Badge variant="outline">{supplier.category}</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Rating:</span>
                      <span className="text-sm font-medium">
                        {getRatingStars(supplier.rating)} ({supplier.rating})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Orders:</span>
                      <span className="text-sm font-medium">{supplier.orders}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Location:</span>
                      <span className="text-sm">{supplier.location}</span>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <MapPin className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Deliveries */}
        <TabsContent value="deliveries" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Deliveries</CardTitle>
              <CardDescription>Track incoming deliveries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {supplyChainData.deliveries.map((delivery) => (
                  <div key={delivery.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Truck className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{delivery.order}</h3>
                        <p className="text-sm text-gray-500">{delivery.supplier}</p>
                        <p className="text-sm text-gray-600">Driver: {delivery.driver}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{delivery.eta}</p>
                      <p className="text-sm text-gray-500">ETA</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">{delivery.vehicle}</p>
                      <p className="text-sm text-gray-500">Vehicle</p>
                    </div>
                    <Badge className={getStatusColor(delivery.status)}>{delivery.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Procurement */}
        {canManageOrders && (
          <TabsContent value="procurement" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create Purchase Order</CardTitle>
                  <CardDescription>Generate a new purchase order</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="supplier-select">Supplier</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        {supplyChainData.suppliers.map((supplier) => (
                          <SelectItem key={supplier.id} value={supplier.id}>
                            {supplier.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="item-description">Item Description</Label>
                    <Input id="item-description" placeholder="Enter item details" />
                  </div>
                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="Enter quantity" />
                  </div>
                  <div>
                    <Label htmlFor="delivery-date">Required Delivery Date</Label>
                    <Input id="delivery-date" type="date" />
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Order
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common procurement tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Package className="w-4 h-4 mr-2" />
                    Reorder Low Stock Items
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Truck className="w-4 h-4 mr-2" />
                    Track All Deliveries
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Building className="w-4 h-4 mr-2" />
                    Supplier Performance
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Monthly Spend Report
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
