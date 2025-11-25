import { StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

export default function MapScreen() {
    return (
        <View 
            style={style.container}
        >
            <MapView 
                style={style.map} 
                provider={PROVIDER_GOOGLE}
                mapType="standard"
                initialRegion={{
                    latitude: 9.931204,
                    longitude: -84.072641,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}    
            >
                <Marker 
                    coordinate={{
                        latitude: 9.931204,
                        longitude: -84.072641,
                    }} 
                    title='Nuevo marcador'
                    description='Ven a conocer Costa Rica'
                />
                <Marker 
                    coordinate={{
                        latitude: 9.922880,
                        longitude: -84.081385,
                    }} 
                    title='Hospital'
                    description='Hospital de las mujeres'
                />
            </MapView>
        </View>

    )
}

const style = StyleSheet.create({
    container: { flex: 1 },
    map: { width: "100%", height: "100%" }
})
