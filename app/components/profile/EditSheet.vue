<template>
	<presets-read-sidebar>
		<template #avatar>
			<forms-avatar-input editable />
		</template>
	</presets-read-sidebar>

    <div class="flex w-full flex-col gap-4">
        <presets-read-skeleton v-if="isFetching" :rows="2" :wide="1" />

        <p v-else-if="!data" class="py-6 text-center text-gray">Couldn't load your profile.</p>

        <profile-form v-else :profile="data" @saved="emit('close')" @cancel="emit('close')" />
    </div>
</template>

<script lang="ts" setup>
import type { Profile } from '~/types/auth/profile'

const emit = defineEmits<{ close: [] }>()

const { profile } = useApi()

const data = ref<Profile | null>(null)
const isFetching = ref(true)

// Direct fetch on mount (this component mounts only when the sheet opens).
// Avoids useAsyncData, which can stall inside the teleported/transitioned sheet.
onMounted(async () => {
    try {
        data.value = await profile.get()
    } catch {
        // leave data null — the empty/error state renders
    } finally {
        isFetching.value = false
    }
})
</script>
