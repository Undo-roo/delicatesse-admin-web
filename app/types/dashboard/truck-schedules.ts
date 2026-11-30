import type { EnumValue } from '~/types/formatters/enum'

export interface TruckSchedule {
    id: number
    plate_number: string
    avatar: string
    status: EnumValue
    // Delivery-schedule fields. The endpoint currently returns only the fields
    // above (truck's own status) — these populate once the backend gains a
    // dedicated Delivery model (see the TODO in services/dashboard.py).
    driver_name?: string | null
    delivery_location?: string | null
    destination?: string | null
    client?: { origin: string; destination: string } | null
    date_completed?: { date: string; time: string } | null
}
