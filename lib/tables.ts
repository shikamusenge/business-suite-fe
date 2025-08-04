// lib/tables.ts
import type { Table } from "@/types/table"

// Mock database for tables
let tables: Table[] = [
  { id: "table_1", name: "1", status: "occupied" },
  { id: "table_2", name: "2", status: "available" },
  { id: "table_3", name: "3", status: "cleaning" },
]

export async function getTables(): Promise<Table[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return tables
}

export async function getTableById(id: string): Promise<Table | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return tables.find((t) => t.id === id)
}

export async function createTable(name: string): Promise<Table> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const newTable: Table = {
    id: `table_${Date.now()}`, // Simple unique ID
    name,
    status: "available", // Default status for new tables
  }
  tables.push(newTable)
  return newTable
}

export async function updateTableStatus(id: string, status: Table["status"]): Promise<Table | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  const index = tables.findIndex((t) => t.id === id)
  if (index > -1) {
    tables[index].status = status
    return tables[index]
  }
  return undefined
}

export async function deleteTable(id: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const initialLength = tables.length
  tables = tables.filter((t) => t.id !== id)
  return tables.length < initialLength
}
