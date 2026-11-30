<template>
	<NuxtLayout name="admin" :breadcrumbs="['Profile']">
		<div class="mx-auto w-full max-w-[800px]">
			<!-- read mode -->
			<div v-if="data && !isFetching && !isEditing" class="flex flex-col gap-6">
				<div class="flex items-center gap-6">
					<forms-avatar-input
						:src="data.avatar"
						:name="fullName"
						:editable="true"
						@change="onAvatarChange"
					/>
					<div>
						<h2 class="text-xl font-bold text-black">{{ fullName }}</h2>
						<p class="text-gray">{{ data.role ?? '—' }}</p>
					</div>
				</div>

				<presets-read-card>
					<presets-read-card-content
						class="col-span-6"
						label="First Name"
						:content="data.first_name"
					/>
					<presets-read-card-content
						class="col-span-6"
						label="Last Name"
						:content="data.last_name"
					/>
					<presets-read-card-content
						class="col-span-12"
						label="Email"
						:content="data.email"
					/>
					<presets-read-card-content
						class="col-span-6"
						label="Mobile Number"
						:content="data.mobile_number ?? '—'"
					/>
					<presets-read-card-content
						class="col-span-6"
						label="Role"
						:content="data.role ?? '—'"
					/>
					<presets-read-card-content
						class="col-span-6"
						label="Date Hired"
						:content="data.date_hired ?? '—'"
					/>
					<presets-read-card-content
						class="col-span-6"
						label="Date Created"
						:content="data.date_created"
					/>
				</presets-read-card>

				<div class="flex justify-end">
					<forms-button
						text="Edit Profile"
						variant="outline"
						pre-icon="boxicons:edit"
						@click="isEditing = true"
					/>
				</div>
			</div>

			<!-- edit mode -->
			<profile-form
				v-else-if="data && isEditing"
				:profile="data"
				@saved="isEditing = false"
				@cancel="isEditing = false"
			/>

			<!-- loading -->
			<presets-read-skeleton v-else :rows="4" :wide="2" />
		</div>
	</NuxtLayout>
</template>

<script lang="ts" setup>
const { data, isFetching, updateAvatar } = useProfile();
const { success } = useToast();

const isEditing = ref(false);

const fullName = computed(() => {
	if (!data.value) return '';
	return `${data.value.first_name} ${data.value.last_name}`.trim();
});

async function onAvatarChange(file: File) {
	try {
		await updateAvatar(file);
		success('Avatar updated successfully');
	} catch {
		// global api:error plugin surfaces the failure
	}
}
</script>
