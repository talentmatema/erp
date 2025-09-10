// Simulated database for the ERP system
export interface InventoryItem {
  id: string
  name: string
  category: string
  quantity: number
  minStock: number
  maxStock: number
  unit: string
  cost: number
  supplier: string
  lastUpdated: string
  status: string
}

export interface Equipment {
  id: string
  name: string
  type: string
  status: string
  location: string
  operator: string
  hoursUsed: number
  maxHours: number
  lastMaintenance: string
  nextMaintenance: string
  fuelLevel: number
  efficiency: number
}

export interface Employee {
  id: string
  name: string
  position: string
  department: string
  shift: string
  status: string
  certifications: string[]
  hoursWorked: number
  overtime: number
  lastTraining: string
  nextTraining: string
  avatar?: string
}

export interface ProductionTarget {
  material: string
  target: number
  achieved: number
  unit: string
  deadline: string
  status: string
}

export interface SafetyIncident {
  id: string
  date: string
  type: string
  severity: string
  location: string
  description: string
  status: string
  assignedTo: string
}

// Sample data store
export const dataStore = {
  inventory: [
    {
      id: "INV-001",
      name: "Drill Bits - Carbide Tip",
      category: "Tools",
      quantity: 45,
      minStock: 20,
      maxStock: 100,
      unit: "pieces",
      cost: 125.50,
      supplier: "MiningTech Solutions",
      lastUpdated: "2024-01-15",
      status: "In Stock"
    },
    // Add more inventory items...
  ] as InventoryItem[],

  equipment: [
    {
      id: "EQ-001",
      name: "Excavator CAT 390F",
      type: "Excavator",
      status: "Operational",
      location: "Pit A - Section 3",
      operator: "John Smith",
      hoursUsed: 2847,
      maxHours: 8000,
      lastMaintenance: "2024-01-10",
      nextMaintenance: "2024-02-10",
      fuelLevel: 78,
      efficiency: 94
    },
    // Add more equipment...
  ] as Equipment[],

  employees: [
    {
      id: "EMP-001",
      name: "John Smith",
      position: "Equipment Operator",
      department: "Operations",
      shift: "Day Shift",
      status: "Active",
      certifications: ["Heavy Equipment", "Safety Level 3"],
      hoursWorked: 168,
      overtime: 12,
      lastTraining: "2024-01-10",
      nextTraining: "2024-04-10"
    },
    // Add more employees...
  ] as Employee[]
}

// Utility functions for data operations
export const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
  const newItem = {
    ...item,
    id: `INV-${String(dataStore.inventory.length + 1).padStart(3, '0')}`
  }
  dataStore.inventory.push(newItem)
  return newItem
}

export const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
  const index = dataStore.inventory.findIndex(item => item.id === id)
  if (index !== -1) {
    dataStore.inventory[index] = { ...dataStore.inventory[index], ...updates }
    return dataStore.inventory[index]
  }
  return null
}

export const getInventoryByCategory = (category: string) => {
  return dataStore.inventory.filter(item => item.category === category)
}

export const getLowStockItems = () => {
  return dataStore.inventory.filter(item => item.quantity <= item.minStock)
}
