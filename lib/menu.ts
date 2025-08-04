// lib/menu.ts
import type { MenuItem } from "@/types/menu"

// Mock database for menu items
const menuItems: MenuItem[] = [
  {
    id: "menu_1",
    name: "Classic Burger",
    description: "Beef patty, lettuce, tomato, onion, pickles, special sauce.",
    price: 12.99,
    category: "Main Courses",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_2",
    name: "Caesar Salad",
    description: "Crisp romaine, croutons, parmesan, Caesar dressing.",
    price: 9.5,
    category: "Salads",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_3",
    name: "Spaghetti Carbonara",
    description: "Pasta with eggs, hard cheese, cured pork, and black pepper.",
    price: 14.75,
    category: "Main Courses",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_4",
    name: "French Fries",
    description: "Crispy golden fries, lightly salted.",
    price: 4.0,
    category: "Sides",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_5",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center, served with vanilla ice cream.",
    price: 7.0,
    category: "Desserts",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_6",
    name: "Orange Juice",
    description: "Freshly squeezed orange juice.",
    price: 3.5,
    category: "Beverages",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_7",
    name: "Grilled Salmon",
    description: "Pan-seared salmon fillet with seasonal vegetables.",
    price: 18.5,
    category: "Main Courses",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
  {
    id: "menu_8",
    name: "Vegetable Pizza",
    description: "Thin crust pizza with bell peppers, onions, mushrooms, and olives.",
    price: 13.5,
    category: "Main Courses",
    imageUrl: "/placeholder.svg?height=100&width=100",
    available: true,
  },
]

export async function getMenuItemsByTableId(tableId: string): Promise<MenuItem[]> {
  // Simulate fetching menu items based on tableId.
  // In a real application, different tables might have different menus,
  // or special offers. For now, all tables get the same menu.
  await new Promise((resolve) => setTimeout(resolve, 300))
  console.log(`Fetching menu for table: ${tableId}`)
  return menuItems.filter((item) => item.available) // Only return available items
}

export async function getMenuItemById(id: string): Promise<MenuItem | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return menuItems.find((item) => item.id === id)
}
