import MenuItem from "./menuItems";

export interface orderItems{
                id: number,
                orderId: number,
                menuItem: number,
                note: string,
                quantity: number,
                items:MenuItem
}