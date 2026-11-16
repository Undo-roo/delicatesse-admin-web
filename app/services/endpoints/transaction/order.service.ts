import { BaseService } from '../../base-service'
import type { ApiClient } from '../../api'
import type { Order, OrderList, OrderPayload } from '~/types/transaction/order'

export class OrderService extends BaseService<Order, OrderList, OrderPayload, OrderPayload> {
    constructor(api: ApiClient) {
        super(api, 'transaction/orders')
    }
}
