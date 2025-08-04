export default interface MenuItem {
                    id: number,
                    name: string,
                    description: string,
                    price: number,
                    categoryId: string,
                    organizationId: string,
                    images: string[],
                    createdAt: Date
                    updatedAt: Date
                }