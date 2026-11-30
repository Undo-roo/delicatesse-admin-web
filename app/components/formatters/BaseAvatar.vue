<template>
    <div class="inline-flex items-center gap-2">
        <div :class="['overflow-hidden bg-lightGray', shapeClass]" :style="{ width: `${size}px`, height: `${size}px` }">
            <img v-if="src" :src="src" :alt="name" class="w-full h-full object-cover" />
            <div v-else :class="['w-full h-full flex items-center justify-center font-bold', variantClass]">
                {{ initials }}
            </div>
        </div>
        <span v-if="name && !hideName" class="font-normal leading-[1.25] text-black">{{ name }}</span>
    </div>
</template>

<script lang="ts" setup>
import type { BaseAvatar } from '~/types/formatters/baseAvatar';

const props = withDefaults(defineProps<BaseAvatar>(), {
    name: '',
    size: 40,
	hideName: false,
	variant: 'default',
	shape: 'square'
});

const initials = computed(() => {
    if (!props.name) return '';
    return props.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
});

const variantClasses: Record<NonNullable<BaseAvatar['variant']>, string> = {
    default: 'text-white bg-primary',
    secondary: 'text-primary bg-white',
};

const variantClass = computed(() => variantClasses[props.variant]);

const shapeClasses: Record<NonNullable<BaseAvatar['shape']>, string> = {
    square: 'rounded',
    circle: 'rounded-full',
};

const shapeClass = computed(() => shapeClasses[props.shape]);
</script>
