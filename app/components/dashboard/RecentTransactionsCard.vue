<template>
    <section class="flex flex-col gap-4 rounded-2xl bg-white p-6">
        <h2 class="text-xl font-bold text-primary">Recent Transactions</h2>

        <presets-read-skeleton v-if="isFetching" :rows="3" :wide="0" />

        <p v-else-if="error" class="text-sm text-gray">Couldn't load recent transactions.</p>

        <p v-else-if="!data || !data.length" class="text-sm text-gray">No transactions today.</p>

        <div v-else class="flex flex-col">
            <div
                v-for="tx in data"
                :key="tx.id"
                class="flex flex-col gap-2 border-b border-lightGray py-3 first:pt-0 last:border-b-0 last:pb-0"
            >
                <div class="flex items-center justify-between gap-4">
                    <span class="truncate font-bold text-black">{{ tx.invoice_number }}</span>
                    <formatters-status-pill :text="tx.status.name" :variant="statusVariant(tx.status.value)" />
                </div>

                <div class="flex items-center justify-between gap-4 text-sm">
                    <span class="truncate text-gray">{{ tx.client ?? '—' }}</span>
                    <div class="flex shrink-0 items-center gap-3">
                        <formatters-price class="!p-0" :value="tx.total" />
                        <span class="text-gray">{{ tx.created_at }}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import type { StatusPillVariant } from '~/types/formatters/statusPill'

const { dashboard } = useApi()

const { data, status, error } = useAsyncData('dashboard-recent-transactions', () => dashboard.recentTransactions())

const isFetching = computed(() => status.value === 'pending' || status.value === 'idle')

// Order-status value → pill colour (mirrors OrderCard's map, with a safe fallback).
const statusVariants: Record<string, StatusPillVariant> = {
    draft: 'default',
    to_pay: 'red',
    pending: 'orange',
    ongoing: 'yellow',
    in_transit: 'light-blue',
    returning: 'blue',
    ready_for_pickup: 'teal',
    cancelled: 'gray',
    completed: 'green',
}

function statusVariant(value: string): StatusPillVariant {
    return statusVariants[value] ?? 'default'
}
</script>
