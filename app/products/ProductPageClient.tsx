"use client"

import type React from "react"

import { ProductsTable } from "@/components/products-table"
import { useQuery } from "@tanstack/react-query"
// import type { Product } from "@/types/product"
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
} from "@/components/ui/dialog"
import { useState } from "react"
import { toast } from "sonner"
import { PermissionGuard } from "@/components/permission-guard"
import { apiFetch } from "@/lib/server"

export default function ProductPageClient() {
  const {
    data: products,
    isLoading,
    error,
    refetch,
  } = useQuery<any>({
    queryKey: ["products"],
    queryFn: () => apiFetch("/products"),
  })

  const [newProductName, setNewProductName] = useState("")
  const [newProductDescription, setNewProductDescription] = useState("")
  const [newProductPrice, setNewProductPrice] = useState("")
  const [newProductStock, setNewProductStock] = useState("")
  const [newProductCategory, setNewProductCategory] = useState("")
  const [newProductSupplier, setNewProductSupplier] = useState("")
  const [isAddProductDialogOpen, setIsAddProductDialogOpen] = useState(false)

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await apiFetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newProductName,
          description: newProductDescription,
          price: Number.parseFloat(newProductPrice),
          stock: Number.parseInt(newProductStock),
          category: newProductCategory,
          supplier: newProductSupplier,
        }),
      })

      if (!response) {
        throw new Error("Failed to add product")
      }

      toast.success("Product added successfully!")
      setIsAddProductDialogOpen(false)
      refetch() // Refresh the products list
      // Clear form fields
      setNewProductName("")
      setNewProductDescription("")
      setNewProductPrice("")
      setNewProductStock("")
      setNewProductCategory("")
      setNewProductSupplier("")
    } catch (err: any) {
      toast.error(`Error adding product: ${err.message}`)
    }
  }

  const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await apiFetch<any>("/api/products/upload-excel", {
        method: "POST",
        body: formData,
      })

      if (!response) {
        throw new Error("Failed to upload Excel file")
      }

      const result = await response.json()
      toast.success(`Successfully imported ${result.count} products!`)
      refetch()
    } catch (err: any) {
      toast.error(`Error uploading Excel: ${err.message}`)
    }
  }

  const handleDownloadTemplate = async () => {
    try {
      const response = await apiFetch<Blob>("/products/download-template")
      if (!response) {
        throw new Error("Failed to download template")
      }
      // const blob = await response
      const url = window.URL.createObjectURL(response)
      const a = document.createElement("a")
      a.href = url
      a.download = "product_template.xlsx"
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)
      toast.success("Excel template downloaded!")
    } catch (err: any) {
      toast.error(`Error downloading template: ${err.message}`)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading products...</p>
      </div>
    )
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">Error: {error.message}</div>
  }

  return (
    <PermissionGuard allowedRoles={["super-admin", "admin", "procurement", "storekeeper"]}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Product Management</h1>

        <div className="flex justify-end gap-4 mb-6">
          <Button onClick={handleDownloadTemplate} variant="outline">
            Download Excel Template
          </Button>
          <Label htmlFor="excel-upload" className="cursor-pointer">
            <Button asChild variant="outline">
              <span>Upload Excel</span>
            </Button>
            <Input id="excel-upload" type="file" accept=".xlsx, .xls" onChange={handleExcelUpload} className="hidden" />
          </Label>
          <Dialog open={isAddProductDialogOpen} onOpenChange={setIsAddProductDialogOpen}>
            <DialogTrigger asChild>
              <Button>Add New Product</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>Fill in the details for the new product.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddProduct} className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    value={newProductDescription}
                    onChange={(e) => setNewProductDescription(e.target.value)}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">
                    Price
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="stock" className="text-right">
                    Stock
                  </Label>
                  <Input
                    id="stock"
                    type="number"
                    value={newProductStock}
                    onChange={(e) => setNewProductStock(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">
                    Category
                  </Label>
                  <Input
                    id="category"
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="supplier" className="text-right">
                    Supplier
                  </Label>
                  <Input
                    id="supplier"
                    value={newProductSupplier}
                    onChange={(e) => setNewProductSupplier(e.target.value)}
                    className="col-span-3"
                    required
                  />
                </div>
                <Button type="submit" className="w-full mt-4">
                  Add Product
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {products && <ProductsTable data={products.data} />}
      </div>
    </PermissionGuard>
  )
}
