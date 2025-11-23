import { router } from 'expo-router';
import { PropsWithChildren, useEffect } from 'react';
import { AppState } from 'react-native';

import { PermissionStatus } from '@/infrastructure/interfaces/location';
import { usePermissionsStore } from '../store/usePermissions';

export default function PermissionCheckerProvider({ children }: PropsWithChildren) {

    const { locationStatus, checkLocationPermission } = usePermissionsStore()

    useEffect(() => {
        if ( locationStatus === PermissionStatus.GRANTED ) {
            router.replace('/map')
            
        } else if ( locationStatus !== PermissionStatus.CHECKING ) {
            router.replace('/permissions')
        }
    }, [locationStatus])
    

    useEffect(() => {
        checkLocationPermission()
    }, [])
    
    useEffect(() => {
      
        const subcription = AppState.addEventListener('change', nextAppState => {
            if ( nextAppState === 'active' ) checkLocationPermission();
        })

        return () => {
            subcription.remove()
        }
    }, [])
    

    return (
        <>
            { children }
        </>
    )
}