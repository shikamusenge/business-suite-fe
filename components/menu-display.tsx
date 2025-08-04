"use client"

import { Badge } from "@/components/ui/badge"

import type { MenuItem } from "@/types/menu"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { OrderItem } from "@/types/order"

interface MenuDisplayProps {
  menuItems: MenuItem[]
  tableId: string
}

export function MenuDisplay({ menuItems, tableId }: MenuDisplayProps) {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({})
  const queryClient = useQueryClient()

  const handleQuantityChange = (id: string, delta: number) => {
    setQuantities((prev) => {
      const newQuantity = (prev[id] || 0) + delta
      return { ...prev, [id]: Math.max(0, newQuantity) }
    })
  }

  const createOrderMutation = useMutation({
    mutationFn: async (orderItems: OrderItem[]) => {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tableId, items: orderItems }),
      })
      if (!response.ok) {
        throw new Error("Failed to create order")
      }
      return response.json()
    },
    onSuccess: () => {
      toast.success("Order placed successfully!")
      setQuantities({}) // Clear quantities after successful order
      queryClient.invalidateQueries({ queryKey: ["orders"] }) // Invalidate orders for staff view
    },
    onError: (error) => {
      toast.error(`Error placing order: ${error.message}`)
    },
  })

  const handlePlaceOrder = () => {
    const itemsToOrder: OrderItem[] = []
    for (const itemId in quantities) {
      const quantity = quantities[itemId]
      if (quantity > 0) {
        const menuItem = menuItems.find((item) => item.id === itemId)
        if (menuItem) {
          itemsToOrder.push({
            menuItemId: menuItem.id,
            name: menuItem.name,
            quantity: quantity,
            price: menuItem.price,
          })
        }
      }
    }

    if (itemsToOrder.length === 0) {
      toast.info("Please select items to order.")
      return
    }

    createOrderMutation.mutate(itemsToOrder)
  }

  const categories = Array.from(new Set(menuItems.map((item) => item.category)))

  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category}>
          <h2 className="text-3xl font-bold mb-4">{category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems
              .filter((item) => item.category === category)
              .map((item) => (
                <Card key={item.id} className="flex flex-col">
                  <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <Image
                      src={item.imageUrl || "/placeholder.svg?height=80&width=80&query=food item"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded-md object-cover"
                    />
                    <div>
                      <CardTitle>{item.name}</CardTitle>
                      <CardDescription className="text-lg font-semibold text-primary">
                        ${item.price.toFixed(2)}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, -1)}
                        disabled={quantities[item.id] === 0 || !item.available}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center font-medium">{quantities[item.id] || 0}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuantityChange(item.id, 1)}
                        disabled={!item.available}
                      >
                        +
                      </Button>
                    </div>
                    {!item.available && <Badge variant="destructive">Unavailable</Badge>}
                  </CardFooter>
                </Card>
              ))}
          </div>
        </div>
      ))}
      <div className="sticky bottom-0 bg-background/90 backdrop-blur-sm py-4 border-t -mx-4 px-4">
        <Button
          className="w-full py-6 text-lg"
          onClick={handlePlaceOrder}
          disabled={createOrderMutation.isPending || Object.values(quantities).every((q) => q === 0)}
        >
          <ShoppingCart className="mr-3 h-6 w-6" />
          {createOrderMutation.isPending ? "Placing Order..." : "Place Order"}
        </Button>
      </div>
    </div>
  )
}
