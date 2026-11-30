<template>
    <form class="w-full" @submit.prevent="submit">
        <div class="max-w-[640px]">
            <p v-if="generalError" class="px-6 pt-2 text-error font-bold">{{ generalError }}</p>

            <div class="grid grid-cols-12 gap-x-4 gap-y-4">
                <div class="col-span-12 sm:col-span-6">
                    <forms-text-input
                        v-model="form.first_name"
                        label="First Name"
                        placeholder="Juan"
                        :error="errors.first_name"
                    />
                </div>
                <div class="col-span-12 sm:col-span-6">
                    <forms-text-input
                        v-model="form.last_name"
                        label="Last Name"
                        placeholder="Dela Cruz"
                        :error="errors.last_name"
                    />
                </div>
                <div class="col-span-12">
                    <forms-text-input
                        v-model="form.email"
                        label="Email"
                        type="email"
                        placeholder="juan.delacruz@delicatesse.ph"
                        pre-icon="boxicons:at-filled"
                        :error="errors.email"
                    />
                </div>
                <div class="col-span-12 sm:col-span-6">
                    <forms-mobile-input
                        v-model="form.mobile_number"
                        label="Mobile Number"
                        :error="errors.mobile_number"
                    />
                </div>
            </div>

            <div class="mt-6 flex justify-end gap-3">
                <forms-button text="Discard Changes" variant="outline" @click="emits('cancel')" />
                <forms-button type="submit" pre-icon="boxicons:save" text="Update Information" :disabled="loading" />
            </div>
        </div>
    </form>
</template>

<script lang="ts" setup>
import type { Profile, ProfileUpdatePayload } from '~/types/auth/profile';

const props = defineProps<{
    profile: Profile | null;
}>();

const emits = defineEmits<{
    'saved': [];
    'cancel': [];
}>();

const { update } = useProfile();
const { success } = useToast();

const form = reactive({
    first_name: '',
    last_name: '',
    email: '',
    mobile_number: '',
});

const loading = ref(false);
const errors = reactive<Record<string, string>>({});
const generalError = ref('');

hydrate();

function hydrate() {
    const p = props.profile;
    if (p) {
        form.first_name = p.first_name;
        form.last_name = p.last_name;
        form.email = p.email;
        form.mobile_number = p.mobile_number ?? '';
    }
}

function clearErrors() {
    for (const k of Object.keys(errors)) delete errors[k];
    generalError.value = '';
}

function fieldFromLoc(loc: unknown): string | null {
    if (!Array.isArray(loc)) return null;
    const last = loc[loc.length - 1];
    return typeof last === 'string' ? last : null;
}

function cleanMessage(msg: unknown): string {
    const text = typeof msg === 'string' ? msg : 'Invalid value';
    return text.replace(/^Value error,\s*/i, '');
}

function matchField(detail: string): string | null {
    const d = detail.toLowerCase();
    const matchers: Array<[string, RegExp]> = [
        ['first_name', /first[_\s]?name/],
        ['last_name', /last[_\s]?name/],
        ['mobile_number', /mobile[_\s]?number/],
        ['email', /email/],
    ];
    for (const [field, re] of matchers) {
        if (re.test(d)) return field;
    }
    return null;
}

function applyErrors(err: any) {
    clearErrors();

    const data = err?.data;

    // rules/ ValidationFailedError shape: { message, errors: { field: [msgs] } }
    if (data?.errors && typeof data.errors === 'object') {
        for (const [field, msgs] of Object.entries(data.errors)) {
            if (Array.isArray(msgs) && msgs.length) errors[field] = cleanMessage(msgs[0]);
        }
        return;
    }

    const detail = data?.detail;

    if (Array.isArray(detail)) {
        for (const item of detail) {
            const field = fieldFromLoc(item?.loc);
            if (field) errors[field] = cleanMessage(item?.msg);
        }
        return;
    }

    if (typeof detail === 'string') {
        const field = matchField(detail);
        if (field) errors[field] = cleanMessage(detail);
        else generalError.value = detail;
    }
}

async function submit() {
    if (loading.value) return;
    clearErrors();

    const p = props.profile;
    if (!p) return;

    // Partial update — only include fields that actually changed.
    const payload: ProfileUpdatePayload = {};

    const first_name = form.first_name.trim();
    const last_name = form.last_name.trim();
    const email = form.email.trim();
    const mobile_number = form.mobile_number.trim() || null;

    if (first_name !== p.first_name) payload.first_name = first_name;
    if (last_name !== p.last_name) payload.last_name = last_name;
    if (email !== p.email) payload.email = email;
    if (mobile_number !== (p.mobile_number ?? null)) payload.mobile_number = mobile_number;

    if (Object.keys(payload).length === 0) {
        emits('saved');
        return;
    }

    loading.value = true;
    try {
        await update(payload);
        success('Profile updated successfully');
        emits('saved');
    } catch (e) {
        // 400/422 are validation/business errors — surface them on the form
        // (the api:error plugin skips these statuses).
        const status = (e as any)?.status;
        if (status === 400 || status === 422) {
            applyErrors(e);
        }
    } finally {
        loading.value = false;
    }
}
</script>
