import type { EnumValue } from '~/types/formatters/enum'

export interface RecentTransaction {
    id: number
    invoice_number: string
    client: string | null
    total: number
    status: EnumValue
    created_at: string
}
