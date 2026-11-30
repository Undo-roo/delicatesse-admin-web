import { BaseService } from '../base-service'
import type { ApiClient } from '../api'
import type { LowStockResponse } from '~/types/dashboard/low-stock'
import type { RecentTransaction } from '~/types/dashboard/recent-transactions'
import type { TruckSchedule } from '~/types/dashboard/truck-schedules'

/**
 * Dashboard aggregates: the low-stock summary, today's recent transactions,
 * and ongoing truck schedules. Endpoints live under `/dashboard/*` and are not
 * resource-controller shaped, so the base CRUD methods are unused.
 */
export class DashboardService extends BaseService<unknown> {
    constructor(api: ApiClient) {
        super(api, 'dashboard')
    }

    lowStock() {
        return this.api.get<LowStockResponse>('dashboard/low-stock')
    }

    recentTransactions() {
        return this.api.get<RecentTransaction[]>('dashboard/recent-transactions')
    }

    truckSchedules() {
        return this.api.get<TruckSchedule[]>('dashboard/truck-schedules')
    }
}
