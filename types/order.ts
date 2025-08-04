import type {Table} from "@/types/table"
import { orderItems } from "./OrderItems"
export interface Order{
     id: 3,
        organizationId: string,
        customerId: string,
        tableId: number,
        roomId: number,
        status: string,
        createdAt: Date,
        notes: string,
        orderItems: orderItems[],
        table:Table[]
}