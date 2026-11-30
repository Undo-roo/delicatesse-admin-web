<template>
    <NuxtLayout name="admin" :breadcrumbs="['Transactions', 'Orders']">
        <template #filter>
            <forms-filter
                v-model:tab="tab"
                :tabs="tabs"
                placeholder="Search by invoice or client"
                @search="onSearch"
                @clear="onClear"
            >
                <template #actions>
                    <forms-button
                        text="Add Orders"
                        pre-icon="boxicons:plus-circle"
                        @click="onAdd"
                    />
                </template>
            </forms-filter>
        </template>

        <div v-if="status === 'pending'" class="mt-10 text-center text-gray">
            Loading orders…
        </div>

        <div v-else-if="!rows.length" class="mt-10 text-center text-gray">
            No orders found.
        </div>

        <div v-else class="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <orders-order-card
                v-for="order in rows"
                :key="order.id"
                :order="order"
            />
        </div>

        <presets-pagination
            v-if="meta && meta.total_pages > 1"
            v-model:page="page"
            :per-page="meta.per_page"
            :total="meta.total"
            :total-pages="meta.total_pages"
        />
    </NuxtLayout>
</template>

<script lang="ts" setup>
const { rows, meta, status, page, search, tab } = useOrders();

const tabs = [
    { label: 'Open Items', value: 'open' },
    { label: 'Closed Items', value: 'closed' },
];

function onSearch(q: string) {
    search.value = q;
}

function onClear() {
    search.value = '';
}

function onAdd() {
    // TODO: open the create-order sheet (not implemented yet).
}
</script>
