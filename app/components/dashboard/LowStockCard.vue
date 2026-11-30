<template>
    <section class="flex flex-col gap-4 rounded-2xl bg-white p-6">
        <header class="flex flex-col gap-1">
            <h2 class="text-xl font-bold text-primary">Low Stock</h2>
            <p v-if="data" class="text-sm text-gray">
                {{ data.count }} {{ data.count === 1 ? 'item' : 'items' }} need restocking
            </p>
        </header>

        <presets-read-skeleton v-if="isFetching" :rows="3" :wide="0" />

        <p v-else-if="error" class="text-sm text-gray">Couldn't load low-stock data.</p>

        <p v-else-if="!data || !data.items.length" class="text-sm text-gray">
            Nothing needs restocking right now.
        </p>

        <div v-else class="flex flex-col">
            <div
                v-for="item in data.items"
                :key="item.id"
                class="flex items-center gap-3 border-b border-lightGray py-3 first:pt-0 last:border-b-0 last:pb-0"
            >
                <formatters-base-avatar :src="item.avatar" :name="item.name" hide-name :size="44" />

                <div class="flex min-w-0 flex-1 flex-col">
                    <span class="truncate font-bold text-black">{{ item.name }}</span>
                    <span class="text-sm text-gray">{{ item.sku }}</span>
                </div>

                <span
                    class="shrink-0 text-sm font-bold"
                    :class="item.status === 'out_of_stock' ? 'text-status-red' : 'text-black'"
                >
                    {{ item.quantity }} / {{ item.threshold }}
                </span>

                <formatters-status-pill
                    :text="statusMeta[item.status].label"
                    :variant="statusMeta[item.status].variant"
                />
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import type { LowStockStatus } from '~/types/dashboard/low-stock'
import type { StatusPillVariant } from '~/types/formatters/statusPill'

const { dashboard } = useApi()

const { data, status, error } = useAsyncData('dashboard-low-stock', () => dashboard.lowStock())

const isFetching = computed(() => status.value === 'pending' || status.value === 'idle')

const statusMeta: Record<LowStockStatus, { label: string; variant: StatusPillVariant }> = {
    low_stock: { label: 'Low stock', variant: 'orange' },
    out_of_stock: { label: 'Out of stock', variant: 'red' },
    in_stock: { label: 'In stock', variant: 'green' },
}
</script>
