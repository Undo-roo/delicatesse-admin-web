<template>
    <div class="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm">
        <!-- Status pill -->
        <div class="p-2">
            <formatters-status-pill :text="statusLabel" :variant="statusVariant" show-icon />
        </div>

        <!-- Header: invoice number + date + dot -->
        <div class="flex items-start justify-between gap-4 px-2 py-1">
            <div class="flex flex-col gap-1">
                <span class="text-sm font-bold text-black">{{ order.invoice_number }}</span>
                <span class="text-xs text-gray">{{ order.created_at }}</span>
            </div>
            <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-darkGray"></span>
        </div>

        <!-- Body: cart items -->
        <div class="flex flex-col gap-2 px-6 py-2">
            <div v-for="(item, i) in order.items" :key="i" class="flex items-center gap-3">
                <div class="h-8 w-8 shrink-0 rounded bg-lightGray"></div>
                <span class="min-w-0 flex-1 truncate text-xs text-black">{{ item.name }}</span>
                <span class="shrink-0 text-xs text-gray">x{{ item.quantity }}</span>
                <span class="shrink-0 text-xs text-black">₱ {{ formatPrice(item.price) }}</span>
            </div>
        </div>

        <!-- Footer: total + item count + actions -->
        <div class="flex items-center justify-between gap-4 px-6 py-1 pb-3">
            <div class="flex flex-col gap-1">
                <span class="text-sm font-bold text-black">₱ {{ formatPrice(order.total) }}</span>
                <span class="text-xs text-black">Items: {{ order.items_count }}</span>
            </div>
            <button
                type="button"
                class="cursor-pointer rounded bg-primary px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-700"
                @click="emit('actions', order)"
            >
                ACTIONS
            </button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import type { OrderList } from '~/types/transaction/order';
import type { StatusPillVariant } from '~/types/formatters/statusPill';

const props = defineProps<{ order: OrderList }>();

const emit = defineEmits<{ actions: [order: OrderList] }>();

const STATUS_META: Record<string, { variant: StatusPillVariant; label: string }> = {
    draft: { variant: 'default', label: 'Draft' },
    to_pay: { variant: 'red', label: 'To Pay' },
    pending: { variant: 'orange', label: 'Pending' },
    ongoing: { variant: 'yellow', label: 'Ongoing' },
    in_transit: { variant: 'light-blue', label: 'In transit' },
    returning: { variant: 'blue', label: 'Returning' },
    ready_for_pickup: { variant: 'teal', label: 'Ready for pickup' },
    cancelled: { variant: 'gray', label: 'Cancelled' },
    completed: { variant: 'green', label: 'Completed' },
};

const statusMeta = computed(() =>
    STATUS_META[props.order.status] ?? { variant: 'default', label: props.order.status },
);
const statusLabel = computed(() => statusMeta.value.label);
const statusVariant = computed(() => statusMeta.value.variant);

function formatPrice(value: number): string {
    return value.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
</script>
