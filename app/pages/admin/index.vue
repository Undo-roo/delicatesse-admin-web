<template>
    <NuxtLayout name="admin">
        <div class="flex flex-col gap-6">
            <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <dashboard-low-stock-card />
                <dashboard-recent-transactions-card />
            </div>

            <dashboard-truck-schedules-card />
        </div>
    </NuxtLayout>
</template>
