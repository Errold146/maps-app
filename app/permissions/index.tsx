import { View } from 'react-native';

import { ThemedText } from '@/presentation/components/shared/themed-text';
import ThemedButton from '@/presentation/components/shared/ThemedButton';
import { usePermissionsStore } from '@/presentation/store/usePermissions';

export default function PermissionsScreen() {

    const { locationStatus, requestLocationPermission } = usePermissionsStore()

    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >

            <ThemedButton
                onPress={requestLocationPermission}
            >
                Habilitar Ubacación
            </ThemedButton>

            <ThemedText>Estado Actual: { locationStatus }</ThemedText>
        </View>
    )
}