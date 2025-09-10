"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Package, AlertTriangle, TrendingUp, Search, Plus, Minus, XCircle, Save } from "lucide-react"

interface LoginUser {
  id: string
  name: string
  role: string
  department: string
  password: string
  permissions: string[]
}

interface InventoryManagementProps {
  user: LoginUser
}

export default function InventoryManagement({ user }: InventoryManagementProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    initialStock: "",
    minStock: "",
    unit: "",
    supplier: "",
    description: "",
    location: "",
    cost: "",
  })

  // Inventory data
  const inventoryData = {
    summary: {
      totalItems: 1247,
      lowStock: 23,
      outOfStock: 5,
      totalValue: 2400000,
    },
    categories: [
      { id: "explosives", name: "Explosives", items: 45, value: 850000, lowStock: 3 },
      { id: "equipment", name: "Mining Equipment", items: 234, value: 980000, lowStock: 8 },
      { id: "safety", name: "Safety Equipment", items: 156, value: 120000, lowStock: 5 },
      { id: "tools", name: "Tools & Parts", items: 567, value: 340000, lowStock: 7 },
      { id: "consumables", name: "Consumables", items: 245, value: 110000, lowStock: 0 },
    ],
    items: [
      {
        id: "EXP-001",
        name: "ANFO Explosive",
        category: "explosives",
        stock: 2500,
        minStock: 500,
        unit: "kg",
        status: "good",
        lastUpdated: "2024-01-15",
      },
      {
        id: "EXP-002",
        name: "Detonators",
        category: "explosives",
        stock: 45,
        minStock: 100,
        unit: "pcs",
        status: "low",
        lastUpdated: "2024-01-15",
      },
      {
        id: "EQP-001",
        name: "Drill Bits",
        category: "equipment",
        stock: 12,
        minStock: 25,
        unit: "pcs",
        status: "critical",
        lastUpdated: "2024-01-14",
      },
      {
        id: "EQP-002",
        name: "Conveyor Belts",
        category: "equipment",
        stock: 8,
        minStock: 5,
        unit: "pcs",
        status: "good",
        lastUpdated: "2024-01-15",
      },
      {
        id: "SAF-001",
        name: "Hard Hats",
        category: "safety",
        stock: 234,
        minStock: 50,
        unit: "pcs",
        status: "good",
        lastUpdated: "2024-01-15",
      },
      {
        id: "SAF-002",
        name: "Safety Harnesses",
        category: "safety",
        stock: 15,
        minStock: 30,
        unit: "pcs",
        status: "low",
        lastUpdated: "2024-01-14",
      },
      {
        id: "TOL-001",
        name: "Hydraulic Jacks",
        category: "tools",
        stock: 25,
        minStock: 10,
        unit: "pcs",
        status: "good",
        lastUpdated: "2024-01-15",
      },
      {
        id: "CON-001",
        name: "Diesel Fuel",
        category: "consumables",
        stock: 15000,
        minStock: 5000,
        unit: "L",
        status: "good",
        lastUpdated: "2024-01-15",
      },
    ],
    recentTransactions: [
      {
        id: "TXN-001",
        type: "in",
        item: "ANFO Explosive",
        quantity: 500,
        user: "MAG-MASTER-001",
        timestamp: "2024-01-15 14:30",
      },
      {
        id: "TXN-002",
        type: "out",
        item: "Drill Bits",
        quantity: 8,
        user: "STORES-001",
        timestamp: "2024-01-15 12:15",
      },
      { id: "TXN-003", type: "in", item: "Hard Hats", quantity: 50, user: "STORES-002", timestamp: "2024-01-15 10:45" },
      {
        id: "TXN-004",
        type: "out",
        item: "Safety Harnesses",
        quantity: 12,
        user: "STORES-001",
        timestamp: "2024-01-15 09:20",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800"
      case "low":
        return "bg-yellow-100 text-yellow-800"
      case "critical":
        return "bg-red-100 text-red-800"
      case "out":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStockPercentage = (current: number, min: number) => {
    return Math.min((current / (min * 2)) * 100, 100)
  }

  const canManageInventory =
    user.permissions.includes("inventory_full") || user.role === "Manager" || user.role === "Magazine Master"
  const canViewExplosives = user.permissions.includes("explosives_full") || user.role === "Magazine Master"
  const canAddItems =
    user.permissions.includes("inventory_full") ||
    user.role === "Manager" ||
    user.role === "Magazine Master" ||
    user.role === "Stores Man"

  const filteredItems = inventoryData.items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    const hasPermission = item.category !== "explosives" || canViewExplosives

    return matchesSearch && matchesCategory && hasPermission
  })

  const handleNewItemSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log("New item submitted:", newItem)
    // Reset form
    setNewItem({
      name: "",
      category: "",
      initialStock: "",
      minStock: "",
      unit: "",
      supplier: "",
      description: "",
      location: "",
      cost: "",
    })
    // Show success message (you could use a toast notification)
    alert("New item added successfully!")
  }

  const handleInputChange = (field: string, value: string) => {
    setNewItem((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="space-y-6">
      {/* Inventory Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-900">{inventoryData.summary.totalItems}</p>
                <p className="text-sm text-blue-600">Across all categories</p>
              </div>
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                <p className="text-2xl font-bold text-gray-900">{inventoryData.summary.lowStock}</p>
                <p className="text-sm text-yellow-600">Requires attention</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold text-gray-900">{inventoryData.summary.outOfStock}</p>
                <p className="text-sm text-red-600">Critical items</p>
              </div>
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${(inventoryData.summary.totalValue / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-green-600">+5.2% this month</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="items" className="space-y-6">
        <TabsList>
          <TabsTrigger value="items">Inventory Items</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="transactions">Recent Transactions</TabsTrigger>
          {canAddItems && <TabsTrigger value="add-item">Add New Item</TabsTrigger>}
          {canManageInventory && <TabsTrigger value="management">Stock Management</TabsTrigger>}
        </TabsList>

        {/* Inventory Items */}
        <TabsContent value="items" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Items</CardTitle>
              <CardDescription>Search and manage inventory items</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {inventoryData.categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-gray-500">ID: {item.id}</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-medium">
                        {item.stock} {item.unit}
                      </p>
                      <p className="text-sm text-gray-500">
                        Min: {item.minStock} {item.unit}
                      </p>
                      <Progress value={getStockPercentage(item.stock, item.minStock)} className="h-2 w-24 mt-1" />
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                      <p className="text-xs text-gray-500 mt-1">Updated: {item.lastUpdated}</p>
                    </div>
                    {canManageInventory && (
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Minus className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories */}
        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inventoryData.categories.map((category) => (
              <Card key={category.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">{category.name}</h3>
                    {category.lowStock > 0 && (
                      <Badge className="bg-yellow-100 text-yellow-800">{category.lowStock} low stock</Badge>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Items:</span>
                      <span className="font-medium">{category.items}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Value:</span>
                      <span className="font-medium">${(category.value / 1000).toFixed(0)}K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Recent Transactions */}
        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest inventory movements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inventoryData.recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          transaction.type === "in" ? "bg-green-100" : "bg-red-100"
                        }`}
                      >
                        {transaction.type === "in" ? (
                          <Plus className="w-6 h-6 text-green-600" />
                        ) : (
                          <Minus className="w-6 h-6 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{transaction.item}</h3>
                        <p className="text-sm text-gray-500">
                          {transaction.type === "in" ? "Stock In" : "Stock Out"} - {transaction.quantity} units
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{transaction.user}</p>
                      <p className="text-xs text-gray-500">{transaction.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Add New Item */}
        {canAddItems && (
          <TabsContent value="add-item" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Inventory Item</CardTitle>
                <CardDescription>Create a new item in the inventory system</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleNewItemSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="item-name">Item Name *</Label>
                        <Input
                          id="item-name"
                          value={newItem.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Enter item name"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="item-category">Category *</Label>
                        <Select
                          value={newItem.category}
                          onValueChange={(value) => handleInputChange("category", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {inventoryData.categories.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="initial-stock">Initial Stock Quantity *</Label>
                        <Input
                          id="initial-stock"
                          type="number"
                          value={newItem.initialStock}
                          onChange={(e) => handleInputChange("initialStock", e.target.value)}
                          placeholder="Enter initial quantity"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="min-stock">Minimum Stock Level *</Label>
                        <Input
                          id="min-stock"
                          type="number"
                          value={newItem.minStock}
                          onChange={(e) => handleInputChange("minStock", e.target.value)}
                          placeholder="Enter minimum stock level"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="unit">Unit of Measurement *</Label>
                        <Select value={newItem.unit} onValueChange={(value) => handleInputChange("unit", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pcs">Pieces (pcs)</SelectItem>
                            <SelectItem value="kg">Kilograms (kg)</SelectItem>
                            <SelectItem value="L">Liters (L)</SelectItem>
                            <SelectItem value="m">Meters (m)</SelectItem>
                            <SelectItem value="tons">Tons</SelectItem>
                            <SelectItem value="boxes">Boxes</SelectItem>
                            <SelectItem value="sets">Sets</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="supplier">Supplier</Label>
                        <Input
                          id="supplier"
                          value={newItem.supplier}
                          onChange={(e) => handleInputChange("supplier", e.target.value)}
                          placeholder="Enter supplier name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="location">Storage Location</Label>
                        <Input
                          id="location"
                          value={newItem.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          placeholder="Enter storage location"
                        />
                      </div>

                      <div>
                        <Label htmlFor="cost">Unit Cost ($)</Label>
                        <Input
                          id="cost"
                          type="number"
                          step="0.01"
                          value={newItem.cost}
                          onChange={(e) => handleInputChange("cost", e.target.value)}
                          placeholder="Enter unit cost"
                        />
                      </div>

                      <div>
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={newItem.description}
                          onChange={(e) => handleInputChange("description", e.target.value)}
                          placeholder="Enter item description"
                          rows={4}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button type="submit" className="flex items-center space-x-2">
                      <Save className="w-4 h-4" />
                      <span>Add Item</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setNewItem({
                          name: "",
                          category: "",
                          initialStock: "",
                          minStock: "",
                          unit: "",
                          supplier: "",
                          description: "",
                          location: "",
                          cost: "",
                        })
                      }
                    >
                      Clear Form
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Stock Management */}
        {canManageInventory && (
          <TabsContent value="management" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stock Update</CardTitle>
                  <CardDescription>Update stock levels for items</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="item-select">Select Item</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose an item" />
                      </SelectTrigger>
                      <SelectContent>
                        {inventoryData.items.map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {item.name} (Current: {item.stock} {item.unit})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="Enter quantity" />
                  </div>
                  <div>
                    <Label htmlFor="transaction-type">Transaction Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in">Stock In</SelectItem>
                        <SelectItem value="out">Stock Out</SelectItem>
                        <SelectItem value="adjust">Adjustment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Update Stock</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Reorder Alerts</CardTitle>
                  <CardDescription>Items requiring immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {inventoryData.items
                      .filter((item) => item.status === "critical" || item.status === "low")
                      .map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">
                              {item.stock} {item.unit} remaining
                            </p>
                          </div>
                          <Button size="sm" variant="outline">
                            Reorder
                          </Button>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
