"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import type { Table as TableType } from "@/types/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { useState } from "react"
import { toast } from "sonner"
import { PermissionGuard } from "@/components/permission-guard"
import { QrCodeDisplay } from "@/components/qr-code-display"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { apiFetch } from "@/lib/server"

export default function QrCodesClientPage() {
  const queryClient = useQueryClient()
  const {
    data: tables,
    isLoading,
    error,
  } = useQuery<TableType[]>({
    queryKey: ["tables"],
    queryFn: ()=>apiFetch("/tables")
  })

  const [newTableName, setNewTableName] = useState("")
  const [isAddTableDialogOpen, setIsAddTableDialogOpen] = useState(false)

  const addTableMutation = useMutation({
    mutationFn: async (name: string) => {
      const response = await apiFetch("/tables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })
      if (!response) {
        throw new Error("Failed to add table")
      }
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tables"] })
      toast.success("Table added successfully!")
      setIsAddTableDialogOpen(false)
      setNewTableName("")
    },
    onError: (err: any) => {
      toast.error(`Error adding table: ${err.message}`)
    },
  })

  const deleteTableMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/tables/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) {
        throw new Error("Failed to delete table")
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tables"] })
      toast.success("Table deleted successfully!")
    },
    onError: (err: any) => {
      toast.error(`Error deleting table: ${err.message}`)
    },
  })

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading tables...</p>
      </div>
    )
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">Error: {error.message}</div>
  }

  return (
    <PermissionGuard allowedRoles={["super-admin", "admin"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">QR Code Management</h1>

        <div className="flex justify-end mb-6">
          <Dialog open={isAddTableDialogOpen} onOpenChange={setIsAddTableDialogOpen}>
            <DialogTrigger asChild>
              <Button>Add New Table</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Table</DialogTitle>
                <DialogDescription>Enter the name or number for the new table.</DialogDescription>
              </DialogHeader>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  addTableMutation.mutate(newTableName)
                }}
                className="grid gap-4 py-4"
              >
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="tableName" className="text-right">
                    Table Name
                  </Label>
                  <Input
                    id="tableName"
                    value={newTableName}
                    onChange={(e) => setNewTableName(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={addTableMutation.isPending}>
                    {addTableMutation.isPending ? "Adding..." : "Add Table"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tables?.map((table) => (
            <Card key={table.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  Table {table.name}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteTableMutation.mutate(table.id)}
                    disabled={deleteTableMutation.isPending}
                  >
                    Delete
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex items-center justify-center">
                <QrCodeDisplay tableId={table.id} />
              </CardContent>
            </Card>
          ))}
          {tables?.length === 0 && (
            <div className="col-span-full text-center text-gray-500">
              No tables found. Add a new table to generate QR codes.
            </div>
          )}
        </div>
      </div>
    </PermissionGuard>
  )
}
