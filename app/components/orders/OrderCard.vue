<template>
    <div class="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm relative h-[410px]">
        <!-- Status pill -->
        <div class="absolute top-0 right-0">
            <formatters-status-pill :text="statusLabel" :variant="statusVariant" show-icon />
        </div>

        <!-- Header: invoice number + date + dot -->
        <div class="flex items-center gap-4 py-4 px-6">
			<formatters-base-avatar :size="50" hide-name :name="order.client.name" :src="order.client.avatar" />

            <div class="flex flex-col gap-1">
                <span class=" font-bold text-black">{{ order.invoice_number }}</span>
                <span class="text-sm text-gray">{{ order.created_at }}</span>
            </div>
        </div>

        <!-- Body: cart items -->
        <div class="flex flex-col gap-4 px-6 py-2 flex-1">
            <div v-for="(item, i) in order.items" :key="i" class="flex items-center gap-3">
                <div class="size-15 shrink-0 rounded bg-lightGray"></div>
				<div>
					<span class="min-w-0 flex-1 truncate text-sm">{{ item.name }}</span>
					<div>
						<span class="shrink-0 mr-2">x{{ item.quantity }}</span>
						<formatters-price :value="item.price" />
					</div>
				</div>
            </div>
        </div>

        <!-- Footer: total + item count + actions -->
        <div class="flex items-center justify-between gap-2 py-4 px-6">
            <div class="flex flex-col">
				<formatters-price class="!p-0" :value="order.total" />
                <span class="text-black mt-1">All items: {{ order.items_count }}</span>
            </div>
			<forms-button text="Actions" post-icon="boxicons:caret-down" />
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
    STATUS_META[props.order.status.value] ?? { variant: 'default', label: props.order.status.name },
);
const statusLabel = computed(() => statusMeta.value.label);
const statusVariant = computed(() => statusMeta.value.variant);
</script>
