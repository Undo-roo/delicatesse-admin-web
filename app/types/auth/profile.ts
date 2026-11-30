export interface Profile {
    id: number
    first_name: string
    last_name: string
    mobile_number: string | null
    role: string | null
    date_hired: string | null
    date_created: string
    email: string
    avatar: string | null
}

export interface ProfileUpdatePayload {
    first_name?: string
    last_name?: string
    email?: string
    mobile_number?: string | null
}
