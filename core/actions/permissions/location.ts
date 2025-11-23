import * as Location from 'expo-location';

import { PermissionStatus } from '@/infrastructure/interfaces/location';
import { Alert, Linking } from 'react-native';

export const requestLocationPermission = async (): Promise<PermissionStatus> => {
    
    const { status } = await Location.requestForegroundPermissionsAsync()
    if ( status !== 'granted' ) {
        if ( status === 'denied' ) manualPermissionRequest();
        return PermissionStatus.DENIED
    }

    return PermissionStatus.GRANTED;
}

export const checkLocationPermission = async () => {
    
    const { status } = await Location.getForegroundPermissionsAsync()
    switch (status) {
        case 'granted':
            return PermissionStatus.GRANTED;
        
        case 'denied':
            return PermissionStatus.DENIED;
        
        default:
            return PermissionStatus.UNDETERMINE;
    }
}

const manualPermissionRequest = async () => {
    Alert.alert(
        'Permisos de ubicación necesarios',
        'Para continuar debe habilitar los permisos de ubicacion en los ajustes del teléfono',
        [
            {
                text: 'Ajustes',
                onPress: () => {
                    Linking.openSettings()
                }
            },
            {
                text: 'Cancelar',
                style: 'destructive'
            }
        ]
    )
}