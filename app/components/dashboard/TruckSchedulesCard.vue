<template>
    <section class="flex flex-col gap-4">
        <header class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-primary">Daily Truck Schedule</h2>
            <span class="size-2 rounded-full bg-primary" />
        </header>

        <div class="overflow-hidden rounded-2xl bg-white">
            <div v-if="isFetching" class="p-6">
                <presets-read-skeleton :rows="4" :wide="1" />
            </div>

            <p v-else-if="error" class="py-10 text-center text-gray">Couldn't load truck schedules.</p>

            <p v-else-if="!data || !data.length" class="py-10 text-center text-gray">No ongoing deliveries.</p>

            <div v-else class="overflow-x-auto">
                <div class="min-w-[1100px]">
                    <!-- Header -->
                    <div
                        class="grid grid-cols-[1.2fr_1.1fr_1.1fr_1.1fr_0.8fr_1fr] gap-4 bg-primary-700 px-8 py-5 text-sm font-semibold text-white"
                    >
                        <span>Name</span>
                        <span>Delivery Location</span>
                        <span>Destination</span>
                        <span>Client</span>
                        <span>Status</span>
                        <span class="border-l border-primary-800 pl-4 text-center">Date Completed</span>
                    </div>

                    <!-- Rows -->
                    <div
                        v-for="truck in data"
                        :key="truck.id"
                        class="grid grid-cols-[1.2fr_1.1fr_1.1fr_1.1fr_0.8fr_1fr] items-center gap-4 px-8 py-5"
                    >
                        <!-- Name -->
                        <div class="flex items-center gap-4">
                            <div class="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary">
                                <Icon name="boxicons:truck" class="size-7 text-white" />
                            </div>
                            <div class="flex min-w-0 flex-col">
                                <span class="truncate text-base text-black">{{ truck.driver_name ?? '—' }}</span>
                                <span class="truncate text-sm font-bold text-primary">{{ truck.plate_number }}</span>
                            </div>
                        </div>

                        <span class="truncate text-base text-black">{{ truck.delivery_location ?? '—' }}</span>

                        <span class="truncate text-base text-black">{{ truck.destination ?? '—' }}</span>

                        <span v-if="truck.client" class="truncate text-base text-black">
                            <span class="font-semibold">{{ truck.client.origin }}</span>
                            <span class="mx-1">→</span>
                            <span>{{ truck.client.destination }}</span>
                        </span>
                        <span v-else class="text-base text-gray">—</span>

                        <div>
                            <formatters-status-pill
                                :text="truck.status.name"
                                :variant="statusVariant(truck.status.value)"
                            />
                        </div>

                        <div v-if="truck.date_completed" class="text-center">
                            <p class="text-base text-black">{{ truck.date_completed.date }}</p>
                            <p class="text-sm text-gray">{{ truck.date_completed.time }}</p>
                        </div>
                        <span v-else class="text-center text-base text-gray">--</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Status legend -->
        <footer class="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span v-for="item in legend" :key="item.label" class="flex items-center gap-2">
                <span class="size-3 rounded-sm" :class="item.swatch" />
                <span class="text-xs text-darkGray">{{ item.label }}</span>
            </span>
        </footer>
    </section>
</template>

<script lang="ts" setup>
import type { StatusPillVariant } from '~/types/formatters/statusPill'

const { dashboard } = useApi()

const { data, status, error } = useAsyncData('dashboard-truck-schedules', () => dashboard.truckSchedules())

const isFetching = computed(() => status.value === 'pending' || status.value === 'idle')

// Status value → pill colour. Covers the delivery statuses (the design) plus
// the truck statuses the endpoint returns today, with a safe fallback.
const statusVariants: Record<string, StatusPillVariant> = {
    // delivery statuses
    not_started: 'gray',
    preparing: 'orange',
    in_transit: 'light-blue',
    blockers: 'red',
    completed: 'green',
    // truck statuses (current endpoint)
    draft: 'default',
    available: 'green',
    defective: 'red',
}

function statusVariant(value: string): StatusPillVariant {
    return statusVariants[value] ?? 'default'
}

const legend = [
    { label: 'Not yet started', swatch: 'bg-status-gray' },
    { label: 'Preparing', swatch: 'bg-status-orange' },
    { label: 'In Transit', swatch: 'bg-status-light-blue' },
    { label: 'Blockers', swatch: 'bg-status-red' },
    { label: 'Completed', swatch: 'bg-status-green' },
]
</script>
