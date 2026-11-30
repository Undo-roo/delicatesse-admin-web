import type { Profile, ProfileUpdatePayload } from '~/types/auth/profile'

/**
 * The logged-in user's own profile. Backed by `GET /auth/profile` and cached
 * under the shared `auth-profile` key (so calling `useProfile()` in more than
 * one component reuses the same data, no duplicate fetch).
 */
export function useProfile() {
    const { profile } = useApi()

    const { data, status, refresh } = useAsyncData<Profile>(
        'auth-profile',
        () => profile.get(),
    )

    const isFetching = computed(() => status.value === 'pending' || status.value === 'idle')

    // Both actions refresh the shared data on success and let errors propagate
    // (so a form can still catch 400/422 for field-level validation).
    const update = async (payload: ProfileUpdatePayload) => {
        const updated = await profile.updateProfile(payload)
        await refresh()
        return updated
    }

    const updateAvatar = async (file: File) => {
        const updated = await profile.updateAvatar(file)
        await refresh()
        return updated
    }

    return { data, status, refresh, isFetching, update, updateAvatar }
}
