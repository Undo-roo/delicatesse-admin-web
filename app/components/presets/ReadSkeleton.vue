<template>
    <div class="grid grid-cols-12 gap-x-4 gap-y-6">
        <div v-for="i in rows" :key="`row-${i}`" class="col-span-6 space-y-2">
            <div class="skeleton h-3 w-16"></div>
            <div class="skeleton h-4 w-36"></div>
        </div>
        <div v-for="i in wide" :key="`wide-${i}`" class="col-span-12 space-y-2">
            <div class="skeleton h-3 w-20"></div>
            <div class="skeleton h-4 w-full max-w-96"></div>
        </div>
        <div v-if="image" class="col-span-12 mt-2">
            <div class="skeleton h-48 w-full rounded"></div>
        </div>
    </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
    rows?: number;
    wide?: number;
    image?: boolean;
}>(), {
    rows: 4,
    wide: 1,
    image: false,
});
</script>

<style scoped>
.skeleton {
    background: #F1F1F1;
    border-radius: 6px;
    animation: skeleton-pulse 1.2s ease-in-out infinite;
}

@keyframes skeleton-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
}
</style>
