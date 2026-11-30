import type { EnumValue } from '~/types/formatters/enum';

export enum OrderStatus {
    DRAFT = 'draft',
    TO_PAY = 'to_pay',
    PENDING = 'pending',
    ONGOING = 'ongoing',
    IN_TRANSIT = 'in_transit',
    RETURNING = 'returning',
    READY_FOR_PICKUP = 'ready_for_pickup',
    CANCELLED = 'cancelled',
    COMPLETED = 'completed',
}

export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
}

export interface OrderClient {
    id: number,
    name: string,
    avatar: string,
}

export interface OrderList {
    id: number;
    invoice_number: string;
    status: EnumValue;
    client: OrderClient;
    date_issued: string;
    pick_up_date?: string;
    subtotal: number;
    total: number;
    items_count: number;
    items: OrderItem[];
    created_at: string;
}

export interface Order {
    id: number;
    invoice_number: string;
    status: EnumValue;
    tin_number: string;
    date_issued: string;
    pick_up_date?: string;
    client_id: number;
    payment_id?: number;
    subtotal: number;
    total: number;
    vat: number;
    vat_exempt_sale: number;
    zero_rated_sales: number;
    vatable_sales: number;
    created_at: string;
    updated_at: string;
}

export interface OrderPayload {
    invoice_number?: string;
    tin_number?: string;
    date_issued?: string;
    pick_up_date?: string;
    client_id?: number;
    payment_id?: number;
    subtotal?: number;
    total?: number;
    vat?: number;
    vat_exempt_sale?: number;
    zero_rated_sales?: number;
    vatable_sales?: number;
    status?: string;
}
