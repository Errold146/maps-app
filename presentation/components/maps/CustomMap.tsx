import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import MapView, { Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

import { LatLng } from '@/infrastructure/interfaces/lat-lng';
import { useLocationStore } from '@/presentation/store/useLocationStore';
import FAB from '../shared/FAB';

interface Props extends ViewProps {
    showUserLocation?: boolean
    initialLocation: LatLng
}

export default function CustomMap({ initialLocation, showUserLocation = true, ...rest }: Props) {

    const mapRef = useRef<MapView>(null)
    const [isFollowingUser, setIsFollowingUser] = useState(true)
    const [isShowingPoliline, setIsShowingPoliline] = useState(true)

    const { watchLocation, clearWatchLocation, lastKnownLocation, getLocation, userLocationList } = useLocationStore()

    useEffect(() => {
        watchLocation()
    
        return () => {
            clearWatchLocation()
        }
    }, [])

    useEffect(() => {
        if ( lastKnownLocation && isFollowingUser ) moveCameraToLocation(lastKnownLocation);
    }, [lastKnownLocation, isFollowingUser])
    

    const moveCameraToLocation = (latLng: LatLng) => {
        if ( !mapRef.current ) return;

        mapRef.current.animateCamera({
            center: latLng,
        })
    }
    
    const moveToCurrentLocation = async () => {
        if ( !lastKnownLocation ) {
            moveCameraToLocation(initialLocation)

        } else {
            moveCameraToLocation(lastKnownLocation)
        }

        const location = await getLocation()
        if ( !location ) return;

        moveCameraToLocation(location)
    }

    return (
        <View
            {...rest}
        >
            <MapView 
                ref={mapRef}
                onTouchStart={() => setIsFollowingUser(false)}
                style={style.map} 
                provider={PROVIDER_GOOGLE}
                showsUserLocation={showUserLocation}
                followsUserLocation={true}
                mapType="standard"
                initialRegion={{
                    latitude: initialLocation.latitude,
                    longitude: initialLocation.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                {
                    isShowingPoliline && (
                        <Polyline 
                            coordinates={userLocationList} 
                            strokeColor='blue'
                            strokeWidth={4}    
                        />    
                    )
                }
            </MapView>  

            <FAB 
                onPress={() => setIsShowingPoliline(!isShowingPoliline)}
                iconName={isShowingPoliline ? 'eye-outline' : 'eye-off-outline'}
                style={{
                    bottom: 140,
                    right:20
                }}
            />

            <FAB 
                onPress={() => setIsFollowingUser(!isFollowingUser)}
                iconName={isFollowingUser ? 'walk-outline' : 'accessibility-outline'}
                style={{
                    bottom: 80,
                    right:20
                }}
            />

            <FAB 
                onPress={moveToCurrentLocation}
                iconName='compass-outline'
                style={{
                    bottom: 20,
                    right:20
                }}
            />
        </View>
    )
}

const style = StyleSheet.create({
    map: { width: "100%", height: "100%" }
})