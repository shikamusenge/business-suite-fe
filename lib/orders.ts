// lib/orders.ts
import type { Order } from "@/types/order"

// Mock database for orders
let orders: Order[] = [
  {
    id: "order_1",
    tableId: "table_1",
    items: [
      { menuItemId: "menu_1", name: "Classic Burger", quantity: 2, price: 12.99 },
      { menuItemId: "menu_4", name: "French Fries", quantity: 1, price: 4.0 },
    ],
    total: 29.98,
    status: "pending", // pending, preparing, ready, delivered, cancelled
    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "order_2",
    tableId: "table_2",
    items: [
      { menuItemId: "menu_3", name: "Spaghetti Carbonara", quantity: 1, price: 14.75 },
      { menuItemId: "menu_6", name: "Orange Juice", quantity: 2, price: 3.5 },
    ],
    total: 21.75,
    status: "preparing",
    createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
    updatedAt: new Date(Date.now() - 1200000).toISOString(),
  },
  {
    id: "order_3",
    tableId: "table_1",
    items: [{ menuItemId: "menu_5", name: "Chocolate Lava Cake", quantity: 1, price: 7.0 }],
    total: 7.0,
    status: "delivered",
    createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
    updatedAt: new Date(Date.now() - 6000000).toISOString(),
  },
]

export async function getOrders(): Promise<Order[]> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return orders.find((o) => o.id === id)
}

export async function createOrder(
  newOrderData: Omit<Order, "id" | "createdAt" | "updatedAt" | "status">,
): Promise<Order> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const newOrder: Order = {
    id: `order_${Date.now()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...newOrderData,
    total: newOrderData.items.reduce((sum, item) => sum + item.quantity * item.price, 0),
  }
  orders.push(newOrder)
  return newOrder
}

export async function updateOrderStatus(id: string, newStatus: Order["status"]): Promise<Order | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const index = orders.findIndex((o) => o.id === id)
  if (index > -1) {
    orders[index].status = newStatus
    orders[index].updatedAt = new Date().toISOString()
    return orders[index]
  }
  return undefined
}

export async function deleteOrder(id: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const initialLength = orders.length
  orders = orders.filter((o) => o.id !== id)
  return orders.length < initialLength
}
