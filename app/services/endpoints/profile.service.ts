import { BaseService } from '../base-service'
import type { ApiClient } from '../api'
import type { Profile, ProfileUpdatePayload } from '~/types/auth/profile'

/**
 * The authenticated employee's own account ("self-service profile").
 * Endpoints live under `/auth/profile` and are NOT resource-controller shaped,
 * so the base CRUD methods are unused; only these three are relevant.
 */
export class ProfileService extends BaseService<Profile> {
    constructor(api: ApiClient) {
        super(api, 'auth/profile')
    }

    get() {
        return this.api.get<Profile>('auth/profile')
    }

    updateProfile(payload: ProfileUpdatePayload) {
        return this.api.put<Profile>('auth/profile/update', payload)
    }

    updateAvatar(file: File) {
        const formData = new FormData()
        formData.append('avatar', file)
        return this.api.post<Profile>('auth/profile/update-avatar', formData)
    }
}
