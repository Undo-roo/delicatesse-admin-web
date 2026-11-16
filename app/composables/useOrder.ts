import type { OrderList } from '~/types/transaction/order'

export function useOrders() {
    const { orders } = useApi()
    return useApiList<OrderList>('orders', (p) => orders.list(p), { tab: 'open' })
}
