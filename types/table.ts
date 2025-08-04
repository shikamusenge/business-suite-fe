export interface Table 
    {
            id: number,
            organizationId: number,
            name: string,
            qrCodeUrl: string,
            capacity: number,
            isAvailable: boolean,
            area: string,
            createdAt: Date
        }