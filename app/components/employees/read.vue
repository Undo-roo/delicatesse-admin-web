<template>
	<presets-read-sidebar>
		<template #avatar>
			<forms-avatar-input
				:src="employee?.avatar"
				:name="employeeName"
				:editable="isUpdating"
				@change="handleAvatarChange"
			/>
		</template>
		<template #footer>
			<forms-button 
				text="Update Information" 
				variant="outline" 
				@click="isUpdating = true" 
				class="w-full" 
				pre-icon="boxicons:edit"
				:disabled="isUpdating"
			/>
			<forms-button 
				text="Delete Employee" 
				variant="destructive" 
				class="w-full !border-red-500" 
				pre-icon="boxicons:trash"
				@click="emit('delete')"
			/>
		</template>
	</presets-read-sidebar>

	<!-- update mode -->
	<employees-form
		v-if="isUpdating && employee"
		:employee="employee"
		:open="isUpdating"
		@saved="onSaved"
		@cancel="isUpdating = false"
	/>

	<!-- loading -->
	<div v-else-if="!ready || isFetching" class="w-full px-6 py-2">
		<presets-read-skeleton :rows="6" />
	</div>

	<!-- read mode -->
	<div v-else-if="employee" class="w-full px-6 py-2">
		<presets-read-card>
			<presets-read-card-content 
				class="col-span-6"
				label="First Name" 
				:content="employee.first_name" 
			/>
			<presets-read-card-content 
				class="col-span-6"
				label="Last Name" 
				:content="employee.last_name" 
			/>
			<presets-read-card-content 
				class="col-span-6"
				label="Mobile Number" 
				:content="employee.mobile_number" 
			/>
			<presets-read-card-content 
				class="col-span-6"
				label="Role" 
				:content="employee.role" 
			/>
			<presets-read-card-content 
				class="col-span-6"
				label="Date Hired" 
				:content="employee.date_hired" 
			/>
			<presets-read-card-content 
				class="col-span-6"
				label="Date Created" 
				:content="employee.date_created" 
			/>
			<presets-read-card-content 
				class="col-span-12"
				label="Email" 
				:content="employee.email" 
			/>
		</presets-read-card>
	</div>
</template>

<script lang="ts" setup>
interface EmployeeReadSheet {
	id: string|number;
	ready?: boolean;
}
const props = withDefaults(defineProps<EmployeeReadSheet>(), {
	ready: true,
});

const emit = defineEmits<{ delete: [] }>();

const employeeId = computed(() => props.id);

const isUpdating = ref(false);

const { data: employee, status, refresh } = useEmployee(employeeId);
const { employees } = useApi();
const { success } = useToast();

const isFetching = computed(() => status.value === 'pending' || status.value === 'idle');

const employeeName = computed(() => {
	if (!employee.value) return '';
	return `${employee.value.first_name} ${employee.value.last_name}`.trim();
});

async function onSaved() {
	await refresh();
	await refreshNuxtData('employees');
	isUpdating.value = false;
}

async function handleAvatarChange(file: File) {
	if (!employee.value) return;
	try {
		await employees.uploadAvatar(employee.value.id, file);
		success('Avatar updated successfully');
		await refresh();
	} catch {
		// global api:error plugin surfaces the failure
	}
}
</script>
