export type LowStockStatus = 'low_stock' | 'out_of_stock' | 'in_stock'

export interface LowStockProduct {
    id: number
    name: string
    sku: string
    uom: string
    avatar: string
    quantity: number
    threshold: number
    status: LowStockStatus
}

export interface LowStockResponse {
    count: number
    items: LowStockProduct[]
}
