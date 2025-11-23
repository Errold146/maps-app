import { create } from 'zustand';

import { checkLocationPermission, requestLocationPermission } from '@/core/actions/permissions/location';
import { PermissionStatus } from '@/infrastructure/interfaces/location';

interface PermissionsState {
    locationStatus: PermissionStatus
    checkLocationPermission: () => Promise<PermissionStatus>
    requestLocationPermission: () => Promise<PermissionStatus>
}

export const usePermissionsStore = create<PermissionsState>()((set) => ({
    locationStatus: PermissionStatus.CHECKING,

    requestLocationPermission: async () => {
        const status = await requestLocationPermission()
        set({ locationStatus: status })
        return status
    },

    checkLocationPermission: async () => {
        const status = await checkLocationPermission()
        set({ locationStatus: status })
        return status
    }
}))