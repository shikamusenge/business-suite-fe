"use client"

import { OrdersTable } from "@/components/orders-table"
import { useQuery } from "@tanstack/react-query"
import type { Order } from "@/types/order"
import { PermissionGuard } from "@/components/permission-guard"
import { apiFetch } from "@/lib/server"

export default function StaffOrdersPage() {
  const {
    data: orders,
    isLoading,
    error,
  } = useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => apiFetch("/orders")})

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading orders...</p>
      </div>
    )
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">Error: {error.message}</div>
  }

  return (
    <PermissionGuard allowedRoles={["super-admin", "admin", "supervisor", "servant", "accountant"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Order Management</h1>
        {orders && <OrdersTable data={orders} />}
      </div>
    </PermissionGuard>
  )
}
