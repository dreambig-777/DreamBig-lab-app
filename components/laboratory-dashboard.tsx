"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Users,
  FlaskConical,
  Settings,
  Cloud,
  Database,
  Menu,
  RefreshCw,
  Plus,
  Search,
  Trash2,
  ShoppingCart,
  Package,
  Printer,
  Lock,
  Building2,
  Calendar,
  Eye,
  X,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useHybridStorage } from "@/hooks/use-hybrid-storage"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const TestsView = () => {
  const [searchTerm, setSearchTerm] = React.useState("")
  const testCategories = [
    {
      id: "hematology",
      name: "Hematology",
      tests: ["Complete Blood Count", "Blood Grouping", "ESR", "Peripheral Smear"],
    },
    {
      id: "biochemistry",
      name: "Biochemistry",
      tests: ["Glucose Tolerance", "Liver Function", "Kidney Function", "Lipid Profile"],
    },
    {
      id: "immunology",
      name: "Immunology",
      tests: ["Hepatitis B", "Thyroid Profile", "HIV 1&2", "C-Reactive Protein"],
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Laboratory Test Directory</h2>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search catalog..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-8">
        {testCategories.map((category) => (
          <div key={category.id} className="space-y-4">
            <h3 className="text-lg font-semibold border-l-4 border-primary pl-3">{category.name}</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {category.tests
                .filter((test) => test.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((test) => (
                  <Card key={test} className="hover:shadow-md transition-shadow cursor-pointer group">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-bold group-hover:text-primary transition-colors">
                        {test}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">
                        <span>Turnaround: 24h</span>
                        <span className="text-primary">View Details</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NavItem({
  icon,
  label,
  active,
  onClick,
}: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <Button
      variant={active ? "default" : "ghost"}
      className={cn(
        "w-full justify-start gap-3 transition-all duration-300 group",
        active
          ? "bg-primary text-primary-foreground shadow-[0_4px_12px_rgba(var(--primary),0.25)] scale-[1.02]"
          : "hover:bg-primary/10 hover:text-primary",
      )}
      onClick={onClick}
    >
      <span
        className={cn(
          "transition-colors duration-200",
          active ? "text-primary-foreground" : "text-primary group-hover:text-primary",
        )}
      >
        {icon}
      </span>
      <span className="font-semibold tracking-tight">{label}</span>
    </Button>
  )
}

// CHANGE: add low stock items display to DashboardView
function DashboardView({ transactions, inventory }: { transactions: any[]; inventory?: any[] }) {
  const today = new Date().toLocaleDateString()
  const todayTransactions = transactions.filter((t) => t.date === today)
  const totalSales = todayTransactions.reduce((acc, t) => acc + t.total, 0)
  const totalServices = todayTransactions.reduce((acc, t) => acc + t.items.length, 0)

  const lowStockItems =
    inventory?.filter(
      (item: any) =>
        item.quantity !== undefined &&
        item.lowStockLevel &&
        (item.quantity === 0 || item.quantity <= item.lowStockLevel),
    ) || []

  const formatCurrency = (amount: number) => {
    return `GH₵ ${amount.toFixed(2)}`
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#60a5fa] text-white border-none shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold tracking-widest uppercase text-blue-100">Daily Sales</CardTitle>
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black tracking-tighter mb-1">{formatCurrency(totalSales)}</div>
            <div className="flex items-center gap-2 text-blue-50 font-medium text-xs bg-white/10 w-fit px-2 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {todayTransactions.length} sales processed
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-white overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-1 h-full bg-teal-500 transition-all group-hover:w-2" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-500">Customers Today</CardTitle>
            <div className="p-2 bg-teal-50 rounded-lg">
              <Users className="w-4 h-4 text-teal-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-slate-900">{todayTransactions.length}</div>
            <p className="text-xs mt-2 font-medium text-teal-600">Unique laboratory visitors</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-white overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 transition-all group-hover:w-2" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-slate-500">Services Offered</CardTitle>
            <div className="p-2 bg-indigo-50 rounded-lg">
              <FlaskConical className="w-4 h-4 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black text-slate-900">{totalServices}</div>
            <p className="text-xs mt-2 font-medium text-indigo-600">Tests conducted today</p>
          </CardContent>
        </Card>
      </div>

      {lowStockItems.length > 0 && (
        <Card className="border-l-4 border-destructive bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {lowStockItems.map((item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-2 bg-white rounded border border-destructive/20"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-destructive">{item.quantity} units</p>
                    <p className="text-xs text-muted-foreground">Low: {item.lowStockLevel}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function StaffView({ staff, setStaff }: any) {
  const [newName, setNewName] = React.useState("")
  const [newRole, setNewRole] = React.useState("Staff")

  const addStaff = () => {
    if (!newName.trim()) return
    const newStaffMember = { id: Date.now().toString(), name: newName.trim(), role: newRole }
    setStaff((prev: any[]) => [...prev, newStaffMember])
    setNewName("")
    setNewRole("Staff")
  }

  const removeStaff = (id: string) => {
    setStaff((prev: any[]) => prev.filter((s: any) => s.id !== id))
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Manage Laboratory Staff</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Input placeholder="Staff Full Name" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <Select value={newRole} onValueChange={setNewRole}>
              <SelectTrigger>
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Manager">Manager</SelectItem>
                <SelectItem value="Staff">Staff</SelectItem>
                <SelectItem value="Technician">Technician</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={addStaff} className="gap-2">
              <Plus size={18} /> Add Staff
            </Button>
          </div>

          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Role</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {staff.map((s: any) => (
                  <tr key={s.id}>
                    <td className="p-3 font-medium">{s.name}</td>
                    <td className="p-3">{s.role}</td>
                    <td className="p-3 text-right">
                      <Button variant="ghost" size="icon" onClick={() => removeStaff(s.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// CHANGE: Make POS View scrollable and sticky
function POSView({ inventory, staff, onProcessSale, formatCurrency, labDetails, setInventory }: any) {
  const [cart, setCart] = React.useState<any[]>([])
  const [selectedStaff, setSelectedStaff] = React.useState("")
  const [customerName, setCustomerName] = React.useState("")
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false)
  const [lastTransaction, setLastTransaction] = React.useState<any>(null)

  const total = cart.reduce((acc, item) => acc + item.price, 0)

  const handleAddToCart = (item: any) => {
    if (item.quantity === 0) {
      alert("This item is out of stock")
      return
    }
    setCart([...cart, item])
  }

  const processSale = () => {
    if (!selectedStaff || !customerName || cart.length === 0) return alert("Please fill all details")

    const transaction = {
      id: `TX-${Date.now().toString().slice(-6)}`,
      customerName,
      staffName: selectedStaff,
      items: cart,
      total,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    }

    const updatedInventory = inventory.map((item: any) => {
      const soldCount = cart.filter((cartItem: any) => cartItem.id === item.id).length
      if (soldCount > 0) {
        return {
          ...item,
          quantity: Math.max(0, (item.quantity || 0) - soldCount),
        }
      }
      return item
    })
    setInventory(updatedInventory)

    setLastTransaction(transaction)
    onProcessSale(transaction)
    setIsReceiptOpen(true)
  }

  const resetPOS = () => {
    setCart([])
    setCustomerName("")
    setSelectedStaff("")
    setIsReceiptOpen(false)
  }

  const clearCart = () => {
    setCart([])
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-120px)]">
      <Card className="lg:col-span-2 flex flex-col overflow-hidden">
        <CardHeader className="shrink-0">
          <CardTitle>Available Services</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 overflow-y-auto flex-1 content-start">
          {inventory.map((item: any) => (
            <Button
              key={item.id}
              variant={item.quantity === 0 ? "ghost" : "outline"}
              disabled={item.quantity === 0}
              className={`w-full justify-between items-center px-4 py-3 h-auto transition-colors ${
                item.quantity === 0 ? "opacity-50 cursor-not-allowed" : "hover:border-primary"
              }`}
              onClick={() => handleAddToCart(item)}
            >
              <div className="flex flex-col items-start text-left">
                <span className="font-semibold text-sm">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {item.quantity === 0 ? "Out of Stock" : `Stock: ${item.quantity}`}
                </span>
              </div>
              <span className="text-sm font-medium">{formatCurrency(item.price)}</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card className="lg:col-span-1 flex flex-col sticky top-0 h-fit max-h-[calc(100vh-140px)]">
        <CardHeader className="shrink-0">
          <CardTitle>Billing & Receipt</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 flex flex-col flex-1 overflow-hidden">
          <Input placeholder="Customer Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
          <Select value={selectedStaff} onValueChange={setSelectedStaff}>
            <SelectTrigger>
              <SelectValue placeholder="Select Attendant" />
            </SelectTrigger>
            <SelectContent>
              {staff.map((s: string) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Cart items list with scrolling */}
          <div className="border-t pt-4 space-y-2 overflow-y-auto flex-1 min-h-[100px] max-h-[200px]">
            {cart.map((item, i) => (
              <div key={i} className="flex justify-between text-sm group">
                <span className="truncate pr-4">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span>{formatCurrency(item.price)}</span>
                  <button
                    onClick={() => setCart(cart.filter((_, idx) => idx !== i))}
                    className="text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
            {cart.length === 0 && (
              <p className="text-center text-xs text-muted-foreground py-4 italic">Cart is empty</p>
            )}
          </div>

          {/* Total and buttons always visible */}
          <div className="border-t pt-4 space-y-2 shrink-0">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>
            <Button
              variant="outline"
              className="w-full gap-2 h-10 bg-transparent"
              onClick={clearCart}
              disabled={cart.length === 0}
            >
              <Trash2 size={18} /> Clear Cart
            </Button>
            <Button className="w-full gap-2 h-12" onClick={processSale} disabled={cart.length === 0 || !selectedStaff}>
              <Printer size={18} /> Generate Receipt
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ... existing receipt dialog ... */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-[350px] font-mono p-0 overflow-hidden">
          <div id="receipt-content" className="p-8 bg-white text-black space-y-4 text-center">
            <div className="pb-4 border-b-2 border-black">
              <h2 className="text-2xl font-black uppercase tracking-tight leading-none">{labDetails.name}</h2>
              <p className="text-sm mt-1">{labDetails.address}</p>
              <p className="text-sm">Tel: {labDetails.phone}</p>
            </div>

            <div className="text-left text-sm space-y-1.5 py-4 border-b border-dashed border-gray-400">
              <div className="flex justify-between">
                <span className="font-medium">Receipt:</span> <span>{lastTransaction?.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Date:</span> <span>{lastTransaction?.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Staff:</span>{" "}
                <span className="lowercase">{lastTransaction?.staffName}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Client:</span> <span className="uppercase">{lastTransaction?.customerName}</span>
              </div>
            </div>

            <div className="space-y-2 py-4 border-b border-dashed border-gray-400">
              {lastTransaction?.items.map((item: any, i: number) => (
                <div key={i} className="flex justify-between text-sm items-start">
                  <span className="text-left max-w-[200px] lowercase">{item.name}</span>
                  <span className="font-mono">{item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-xl font-black items-baseline">
                <span>TOTAL:</span>
                <span className="tracking-tight">GHS {lastTransaction?.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-6 text-[11px] space-y-1 text-center font-medium leading-tight">
              <p className="uppercase tracking-wide">Thank you for your business!</p>
              <p>Please keep this receipt for your records.</p>
              <p className="font-black pt-1">*** LAB SYSTEM GH ***</p>
            </div>
          </div>
          <div className="flex gap-2 p-4 bg-gray-50 border-t print:hidden">
            <Button className="flex-1 bg-black text-white hover:bg-black/90" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" /> Print
            </Button>
            <Button variant="outline" className="flex-1 border-gray-300 bg-transparent" onClick={resetPOS}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function InventoryView({ inventory, setInventory, formatCurrency }: any) {
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [editingItem, setEditingItem] = React.useState<any>(null)
  const [isEditOpen, setIsEditOpen] = React.useState(false)
  const [newItem, setNewItem] = React.useState({ name: "", price: "", category: "", quantity: "", lowStockLevel: "" })

  const handleAdd = () => {
    if (!newItem.name || !newItem.price) return
    setInventory([
      ...inventory,
      {
        ...newItem,
        id: Date.now(),
        price: Number.parseFloat(newItem.price),
        quantity: newItem.quantity ? Number.parseInt(newItem.quantity) : 0,
        lowStockLevel: newItem.lowStockLevel ? Number.parseInt(newItem.lowStockLevel) : 0,
      },
    ])
    setIsAddOpen(false)
    setNewItem({ name: "", price: "", category: "", quantity: "", lowStockLevel: "" })
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setNewItem({
      name: item.name,
      price: item.price.toString(),
      category: item.category,
      quantity: item.quantity?.toString() || "",
      lowStockLevel: item.lowStockLevel?.toString() || "",
    })
    setIsEditOpen(true)
  }

  const handleSaveEdit = () => {
    if (!editingItem) return
    setInventory(
      inventory.map((i: any) =>
        i.id === editingItem.id
          ? {
              ...i,
              ...newItem,
              price: Number.parseFloat(newItem.price),
              quantity: newItem.quantity ? Number.parseInt(newItem.quantity) : 0,
              lowStockLevel: newItem.lowStockLevel ? Number.parseInt(newItem.lowStockLevel) : 0,
            }
          : i,
      ),
    )
    setIsEditOpen(false)
    setEditingItem(null)
    setNewItem({ name: "", price: "", category: "", quantity: "", lowStockLevel: "" })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Lab Inventory & Pricing</h2>
        <Button onClick={() => setIsAddOpen(true)}>
          <Plus size={18} className="mr-2" /> Add Test
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-left">
            <thead className="bg-muted">
              <tr>
                <th className="p-4">Test Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Low Stock Level</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item: any) => (
                <tr key={item.id} className="border-t">
                  <td className="p-4 font-medium">{item.name}</td>
                  <td className="p-4 text-muted-foreground">{item.category}</td>
                  <td className="p-4 font-bold">{formatCurrency(item.price)}</td>
                  <td
                    className={cn(
                      "p-4 font-bold",
                      item.quantity && item.lowStockLevel && item.quantity <= item.lowStockLevel
                        ? "text-destructive"
                        : "text-foreground",
                    )}
                  >
                    {item.quantity || 0}
                  </td>
                  <td className="p-4 text-muted-foreground">{item.lowStockLevel || 0}</td>
                  <td className="p-4 text-right space-x-2 flex justify-end">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                      <FlaskConical size={16} className="text-primary" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setInventory(inventory.filter((i: any) => i.id !== item.id))}
                    >
                      <Trash2 size={16} className="text-destructive" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Dialog for adding item */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Laboratory Test</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input
              placeholder="Test Name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
            <Input
              placeholder="Category"
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Stock Quantity"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Low Stock Level"
              value={newItem.lowStockLevel}
              onChange={(e) => setNewItem({ ...newItem, lowStockLevel: e.target.value })}
            />
            <Button onClick={handleAdd} className="w-full">
              Save to Inventory
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog for editing item */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Laboratory Test</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Input
              placeholder="Test Name"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            />
            <Input
              placeholder="Category"
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Stock Quantity"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Low Stock Level"
              value={newItem.lowStockLevel}
              onChange={(e) => setNewItem({ ...newItem, lowStockLevel: e.target.value })}
            />
            <Button onClick={handleSaveEdit} className="w-full">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TransactionsView({ transactions, formatCurrency, labDetails }: any) {
  const [selectedTransaction, setSelectedTransaction] = React.useState<any>(null)
  const [showReceiptModal, setShowReceiptModal] = React.useState(false)

  const handleViewReceipt = (transaction: any) => {
    setSelectedTransaction(transaction)
    setShowReceiptModal(true)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-muted">
              <tr>
                <th className="p-4">Receipt</th>
                <th className="p-4">Date</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Staff</th>
                <th className="p-4">Items</th>
                <th className="p-4 text-right">Amount</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-muted-foreground">
                    No transactions recorded yet.
                  </td>
                </tr>
              ) : (
                transactions.map((t: any) => (
                  <tr key={t.id} className="border-t">
                    <td className="p-4 text-xs font-mono">{t.id}</td>
                    <td className="p-4 text-sm">{t.date}</td>
                    <td className="p-4 font-medium">{t.customerName}</td>
                    <td className="p-4 text-sm">{t.staffName}</td>
                    <td className="p-4 text-sm">{t.items.length} services</td>
                    <td className="p-4 text-right font-bold">{formatCurrency(t.total)}</td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm" onClick={() => handleViewReceipt(t)}>
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {showReceiptModal && selectedTransaction && (
        <ReceiptModal
          transaction={selectedTransaction}
          labDetails={labDetails}
          onClose={() => setShowReceiptModal(false)}
          formatCurrency={formatCurrency}
        />
      )}
    </>
  )
}

function SalesHistoryView({ transactions, formatCurrency }: any) {
  const [filterDate, setFilterDate] = React.useState("")
  const [startDate, setStartDate] = React.useState("")
  const [endDate, setEndDate] = React.useState("")

  const filteredTransactions = React.useMemo(() => {
    if (!filterDate && !startDate && !endDate) return transactions

    return transactions.filter((t: any) => {
      const txDate = new Date(t.date).toISOString().split("T")[0]

      if (filterDate) {
        return txDate === filterDate
      }

      if (startDate && endDate) {
        return txDate >= startDate && txDate <= endDate
      }

      return true
    })
  }, [transactions, filterDate, startDate, endDate])

  const totalSales = filteredTransactions.reduce((sum: number, t: any) => sum + t.total, 0)
  const totalCustomers = filteredTransactions.length
  const totalServices = filteredTransactions.reduce((sum: number, t: any) => sum + t.items.length, 0)

  const groupedByDate = React.useMemo(() => {
    const grouped: Record<string, any[]> = {}
    filteredTransactions.forEach((t: any) => {
      const date = new Date(t.date).toLocaleDateString("en-GB")
      if (!grouped[date]) grouped[date] = []
      grouped[date].push(t)
    })
    return grouped
  }, [filteredTransactions])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sales History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Specific Date</label>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => {
                  setFilterDate(e.target.value)
                  setStartDate("")
                  setEndDate("")
                }}
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Date Range Start</label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value)
                  setFilterDate("")
                }}
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Date Range End</label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value)
                  setFilterDate("")
                }}
              />
            </div>
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setFilterDate("")
                  setStartDate("")
                  setEndDate("")
                }}
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="bg-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(totalSales)}</div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalCustomers}</div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalServices}</div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transactions by Date</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.keys(groupedByDate).length === 0 ? (
            <div className="text-center text-muted-foreground py-8">No transactions found for selected period.</div>
          ) : (
            Object.entries(groupedByDate).map(([date, txs]: [string, any[]]) => {
              const dayTotal = txs.reduce((sum, t) => sum + t.total, 0)
              return (
                <div key={date} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">{date}</h3>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{txs.length} transactions</div>
                      <div className="font-bold">{formatCurrency(dayTotal)}</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {txs.map((t) => (
                      <div key={t.id} className="flex justify-between items-center text-sm border-t pt-2">
                        <div>
                          <span className="font-mono text-xs">{t.id}</span>
                          <span className="mx-2">•</span>
                          <span className="font-medium">{t.customerName}</span>
                          <span className="mx-2 text-muted-foreground">by {t.staffName}</span>
                        </div>
                        <div className="font-semibold">{formatCurrency(t.total)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsView({ config, setConfig, isOnline, currentPasscode, setPasscode, labDetails, setLabDetails }: any) {
  const [newPass, setNewPass] = React.useState("")
  const [localConfig, setLocalConfig] = React.useState(config)

  const handleSave = () => {
    const updatedConfig = {
      ...localConfig,
      enabled: !!(localConfig.endpoint && localConfig.apiKey),
    }
    setConfig(updatedConfig)
    window.localStorage.setItem("lab_cloud_config", JSON.stringify(updatedConfig))
    alert("Cloud configuration saved! System will now attempt to sync manually configured storage.")
  }

  const updatePasscode = () => {
    if (newPass.length === 4 && /^\d+$/.test(newPass)) {
      setPasscode(newPass)
      setNewPass("")
      alert("Passcode updated successfully!")
    } else {
      alert("Passcode must be 4 digits")
    }
  }

  return (
    <div className="max-w-2xl space-y-6 pb-20">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" /> Laboratory Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Lab Name</label>
              <Input
                placeholder="GHANA HEALTH LAB"
                value={labDetails.name}
                onChange={(e) => setLabDetails({ ...labDetails, name: e.target.value.toUpperCase() })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Address</label>
              <Input
                placeholder="Accra, Ghana"
                value={labDetails.address}
                onChange={(e) => setLabDetails({ ...labDetails, address: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input
                placeholder="+233 24 000 0000"
                value={labDetails.phone}
                onChange={(e) => setLabDetails({ ...labDetails, phone: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" /> Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Change Access Passcode (Current: {currentPasscode})</label>
            <div className="flex gap-2">
              <Input
                type="password"
                maxLength={4}
                placeholder="New 4-digit passcode"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
              <Button onClick={updatePasscode}>Update</Button>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase font-bold">
              Passcode is required to access restricted sections.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <div className="bg-blue-100 p-2 rounded-full">
              <Cloud className="w-5 h-5 text-blue-600" />
            </div>
            Configure Your Cloud Storage
          </CardTitle>
          <button className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="bg-slate-50 border rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-slate-800">Setup Your Own Backup:</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To keep your data safe and accessible from any device, you can connect your own free storage account.
            </p>
            <ol className="list-decimal list-inside space-y-3 text-sm text-slate-600">
              <li>
                Create a free account at <span className="text-blue-600 underline">supabase.com</span>
              </li>
              <li>
                Start a new project and go to <span className="font-semibold text-slate-800">Settings → API</span>
              </li>
              <li>
                Paste your <span className="font-semibold text-slate-800">Project URL</span> and{" "}
                <span className="font-semibold text-slate-800">Anon Public Key</span> below
              </li>
              <li>
                Run the following script in your project's{" "}
                <span className="font-semibold text-slate-800">SQL Editor</span>:
              </li>
            </ol>
            <div className="bg-white border rounded p-4 font-mono text-[11px] text-slate-500 overflow-x-auto select-all">
              <pre>{`CREATE TABLE lab_inventory (id UUID PRIMARY KEY, name TEXT, price NUMERIC, category TEXT);
CREATE TABLE lab_staff (id UUID PRIMARY KEY, name TEXT);
CREATE TABLE lab_transactions (id UUID PRIMARY KEY, date TEXT, items JSONB, total NUMERIC, staff TEXT, client TEXT);
CREATE TABLE lab_config (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), lab_name TEXT, lab_address TEXT, lab_phone TEXT, passcode TEXT);`}</pre>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-tight">Your Project URL:</label>
              <Input
                className="bg-white border-slate-200 h-11"
                value={localConfig.endpoint}
                onChange={(e) => setLocalConfig({ ...localConfig, endpoint: e.target.value })}
                placeholder="https://your-project.supabase.co"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-tight">
                Your API Key (Anon Public):
              </label>
              <Input
                type="password"
                className="bg-white border-slate-200 h-11"
                value={localConfig.apiKey}
                onChange={(e) => setLocalConfig({ ...localConfig, apiKey: e.target.value })}
                placeholder="Paste your key here..."
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button className="flex-1 bg-blue-700 hover:bg-blue-800 h-12 text-base font-semibold" onClick={handleSave}>
              Save and Connect
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-12 text-base font-semibold text-slate-600 border-slate-200 bg-transparent"
              onClick={() => setLocalConfig(config)}
            >
              Reset
            </Button>
          </div>

          {!isOnline && (
            <p className="text-sm text-orange-600 font-medium italic text-center">
              * Note: System is currently running in local storage mode. Cloud sync will resume once connection is
              restored.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function ReceiptModal({ transaction, labDetails, onClose, formatCurrency }: any) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-[350px] font-mono p-0 overflow-hidden">
        <div id="receipt-content" className="p-8 bg-white text-black space-y-4 text-center">
          <div className="pb-4 border-b-2 border-black">
            <h2 className="text-2xl font-black uppercase tracking-tight leading-none">{labDetails.name}</h2>
            <p className="text-sm mt-1">{labDetails.address}</p>
            <p className="text-sm">Tel: {labDetails.phone}</p>
          </div>

          <div className="text-left text-sm space-y-1.5 py-4 border-b border-dashed border-gray-400">
            <div className="flex justify-between">
              <span className="font-medium">Receipt:</span> <span>{transaction.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Date:</span> <span>{transaction.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Staff:</span> <span className="lowercase">{transaction.staffName}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Client:</span> <span className="uppercase">{transaction.customerName}</span>
            </div>
          </div>

          <div className="space-y-2 py-4 border-b border-dashed border-gray-400">
            {transaction.items.map((item: any, i: number) => (
              <div key={i} className="flex justify-between text-sm items-start">
                <span className="text-left max-w-[200px] lowercase">{item.name}</span>
                <span className="font-mono">{item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <div className="flex justify-between text-xl font-black items-baseline">
              <span>TOTAL:</span>
              <span className="tracking-tight">GHS {transaction.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-6 text-[11px] space-y-1 text-center font-medium leading-tight">
            <p className="uppercase tracking-wide">Thank you for your business!</p>
            <p>Please keep this receipt for your records.</p>
            <p className="font-black pt-1">*** LAB SYSTEM GH ***</p>
          </div>
        </div>
        <div className="flex gap-2 p-4 bg-gray-50 border-t print:hidden">
          <Button className="flex-1 bg-black text-white hover:bg-black/90" onClick={() => window.print()}>
            <Printer className="w-4 h-4 mr-2" /> Print
          </Button>
          <Button variant="outline" className="flex-1 border-gray-300 bg-transparent" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function LaboratoryDashboard() {
  const [activeTab, setActiveTab] = React.useState("pos")
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const [isOnline, setIsOnline] = React.useState(true)
  const [isSyncing, setIsSyncing] = React.useState(false)
  const [isLocked, setIsLocked] = React.useState(false)
  const [passcodeEntry, setPasscodeEntry] = React.useState("")
  const [isAuthenticated, setIsAuthenticated] = React.useState(true)

  const { data: labDetails, updateData: setLabDetails } = useHybridStorage<any>("lab_details", {
    name: "GHANA HEALTH LAB",
    address: "Accra, Ghana",
    phone: "+233 24 000 0000",
  })

  const { data: systemPasscode, updateData: setSystemPasscode } = useHybridStorage<string>("lab_passcode", "1234")
  const { data: testsInventory, updateData: setTestsInventory } = useHybridStorage<any[]>("lab_inventory", [
    { id: 1, name: "Complete Blood Count", price: 25, category: "Hematology", quantity: 10, lowStockLevel: 5 },
    { id: 2, name: "Liver Function Test", price: 45, category: "Biochemistry", quantity: 15, lowStockLevel: 7 },
    { id: 3, name: "Thyroid Profile", price: 50, category: "Immunology", quantity: 8, lowStockLevel: 3 },
  ])
  const { data: transactions, updateData: setTransactions } = useHybridStorage<any[]>("lab_transactions", [])
  const { data: staffList, updateData: setStaffList } = useHybridStorage<any[]>("lab_staff", [
    { id: "1", name: "Dr. Smith", role: "Manager" },
    { id: "2", name: "Nurse Jane", role: "Staff" },
  ])
  const {
    data: cloudConfig,
    updateData: setCloudConfig,
    syncToCloud,
  } = useHybridStorage<any>("lab_config", {
    enabled: false,
    endpoint: "",
    apiKey: "",
  })

  const formatCurrency = (amount: number) => {
    return `GH₵ ${amount.toFixed(2)}`
  }

  const verifyPasscode = React.useCallback(
    (entry?: string) => {
      const entryToVerify = entry !== undefined ? entry : passcodeEntry
      if (entryToVerify === systemPasscode) {
        setIsAuthenticated(true)
        setIsLocked(false)
        setPasscodeEntry("")
      } else if (entryToVerify.length === 4) {
        alert("Incorrect Passcode")
        setPasscodeEntry("")
      }
    },
    [passcodeEntry, systemPasscode],
  )

  React.useEffect(() => {
    if (!isAuthenticated && activeTab !== "pos") {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key >= "0" && e.key <= "9") {
          setPasscodeEntry((prev) => {
            const next = prev + e.key
            if (next.length === 4) {
              // Short delay to show the last dot filling
              setTimeout(() => verifyPasscode(next), 50)
            }
            return next.length > 4 ? prev : next
          })
        } else if (e.key === "Backspace") {
          setPasscodeEntry((prev) => prev.slice(0, -1))
        } else if (e.key === "Enter" && passcodeEntry.length === 4) {
          verifyPasscode()
        }
      }
      window.addEventListener("keydown", handleKeyDown)
      return () => window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isAuthenticated, activeTab, passcodeEntry, verifyPasscode])

  const handleTabChange = (tab: string) => {
    if (tab === "pos") {
      setActiveTab(tab)
      setIsLocked(false)
      setIsAuthenticated(true)
      setIsSidebarOpen(false)
    } else {
      setActiveTab(tab)
      setIsLocked(true)
      setIsAuthenticated(false)
      setIsSidebarOpen(false)
      setPasscodeEntry("")
    }
  }

  React.useEffect(() => {
    if (isOnline && cloudConfig?.enabled) {
      setIsSyncing(true)
      syncToCloud(cloudConfig).finally(() => setIsSyncing(false))
    }
  }, [isOnline, cloudConfig])

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)
    setIsOnline(navigator.onLine)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  return (
    <div className="flex min-h-screen overflow-x-hidden">
      {/* Mobile Sidebar Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity",
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "w-64 bg-card border-r z-50 transition-transform lg:translate-x-0 shrink-0 fixed inset-y-0 left-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="p-6 flex items-center gap-2 border-b">
          <FlaskConical className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold uppercase tracking-tight truncate">{labDetails?.name || "LabSystem"}</h1>
        </div>
        <nav className="p-4 space-y-2">
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            active={activeTab === "dashboard"}
            onClick={() => handleTabChange("dashboard")}
          />
          <NavItem
            icon={<ShoppingCart size={20} />}
            label="POS / Billing"
            active={activeTab === "pos"}
            onClick={() => handleTabChange("pos")}
          />
          <NavItem
            icon={<Database size={20} />}
            label="Transactions"
            active={activeTab === "transactions"}
            onClick={() => handleTabChange("transactions")}
          />
          <NavItem
            icon={<Calendar size={20} />}
            label="Sales History"
            active={activeTab === "sales"}
            onClick={() => handleTabChange("sales")}
          />
          <NavItem
            icon={<Users size={20} />}
            label="Staff Management"
            active={activeTab === "staff"}
            onClick={() => handleTabChange("staff")}
          />
          <NavItem
            icon={<Package size={20} />}
            label="Inventory"
            active={activeTab === "inventory"}
            onClick={() => handleTabChange("inventory")}
          />
          <NavItem
            icon={<Settings size={20} />}
            label="Settings"
            active={activeTab === "settings"}
            onClick={() => handleTabChange("settings")}
          />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pl-0 lg:pl-64">
        <header className="h-16 border-b flex items-center justify-between px-4 lg:px-8 bg-card/50 backdrop-blur sticky top-0 z-40">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-4 ml-auto">
            {isSyncing && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Syncing...</span>
              </div>
            )}
            <div
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all shadow-sm",
                isOnline
                  ? "bg-green-50 text-green-600 border border-green-100"
                  : "bg-red-50 text-red-600 border border-red-100",
              )}
            >
              <div className={cn("w-1.5 h-1.5 rounded-full", isOnline ? "bg-green-500 animate-pulse" : "bg-red-500")} />
              <span>{isOnline ? "Connected" : "Offline"}</span>
            </div>
            {/* Removed the redundant Menu button here as it's already above */}
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 lg:p-6 bg-slate-50/50">
          {isLocked ? (
            <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto space-y-8 animate-in fade-in zoom-in duration-300">
              <div className="bg-primary/5 p-6 rounded-3xl ring-1 ring-primary/10">
                <Lock className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-bold tracking-tight">Security Verification</h2>
                <p className="text-sm text-muted-foreground">Enter your secure passcode to access this section.</p>
              </div>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-4 h-4 rounded-full border-2 border-primary/20 transition-all duration-200",
                      passcodeEntry.length >= i ? "bg-primary border-primary scale-110 shadow-sm" : "bg-transparent",
                    )}
                  />
                ))}
              </div>
              {/* Passcode input grid remains the same */}
              <div className="grid grid-cols-3 gap-4 w-full">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "C", 0, "OK"].map((btn) => (
                  <Button
                    key={btn.toString()}
                    variant={btn === "OK" ? "default" : "outline"}
                    className="h-16 text-xl font-bold"
                    onClick={() => {
                      if (btn === "C") setPasscodeEntry("")
                      else if (btn === "OK") verifyPasscode()
                      else if (passcodeEntry.length < 4) {
                        const next = passcodeEntry + btn
                        setPasscodeEntry(next)
                        if (next.length === 4) setTimeout(() => verifyPasscode(next), 50)
                      }
                    }}
                  >
                    {btn}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {activeTab === "dashboard" && <DashboardView transactions={transactions} inventory={testsInventory} />}
              {activeTab === "pos" && (
                <POSView
                  inventory={testsInventory}
                  staff={staffList.map((s: any) => s.name)}
                  onProcessSale={(tx: any) => setTransactions([...transactions, tx])}
                  setInventory={setTestsInventory}
                  formatCurrency={formatCurrency}
                  labDetails={labDetails}
                />
              )}
              {activeTab === "transactions" && (
                <TransactionsView transactions={transactions} formatCurrency={formatCurrency} labDetails={labDetails} />
              )}
              {activeTab === "sales" && (
                <SalesHistoryView transactions={transactions} formatCurrency={formatCurrency} />
              )}
              {activeTab === "staff" && <StaffView staff={staffList} setStaff={setStaffList} />}
              {activeTab === "inventory" && (
                <InventoryView
                  inventory={testsInventory}
                  setInventory={setTestsInventory}
                  formatCurrency={formatCurrency}
                />
              )}
              {activeTab === "settings" && (
                <SettingsView
                  config={cloudConfig}
                  setConfig={setCloudConfig}
                  isOnline={isOnline}
                  currentPasscode={systemPasscode}
                  setPasscode={setSystemPasscode}
                  labDetails={labDetails}
                  setLabDetails={setLabDetails}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}
