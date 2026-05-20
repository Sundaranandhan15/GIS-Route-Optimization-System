import React, { useCallback, useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Polyline, InfoWindow } from '@react-google-maps/api';

const containerStyle = {
    width: '100%',
    height: '100%'
};

const center = {
    lat: 28.6139,
    lng: 77.2090
};

const options = {
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true,
};

function MapComponent({ route = [], apiKey }) {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: apiKey
    });

    const [map, setMap] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState(null);

    const onLoad = useCallback(function callback(map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map) {
        setMap(null);
    }, []);

    useEffect(() => {
        if (map && route && route.length > 0) {
            const bounds = new window.google.maps.LatLngBounds();
            route.forEach(loc => {
                bounds.extend({ lat: loc.lat, lng: loc.lng });
            });
            map.fitBounds(bounds);
        }
    }, [map, route]);

    if (!isLoaded) return <div className="w-full h-full flex items-center justify-center bg-gray-100">Loading Map...</div>;

    const path = route.map(loc => ({ lat: loc.lat, lng: loc.lng }));

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={10}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={options}
        >
            {/* Route Path (Straight lines for now) */}
            {route.length > 1 && (
                <Polyline
                    path={path}
                    options={{
                        strokeColor: "#2563EB", // Blue-600
                        strokeOpacity: 0.8,
                        strokeWeight: 4,
                        geodesic: true,
                        icons: [{
                            icon: { path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW },
                            offset: '100%',
                            repeat: '20%'
                        }]
                    }}
                />
            )}

            {/* Markers */}
            {route.map((loc, index) => (
                <Marker
                    key={index}
                    position={{ lat: loc.lat, lng: loc.lng }}
                    label={{
                        text: (index + 1).toString(),
                        color: "white",
                        fontWeight: "bold"
                    }}
                    onClick={() => setSelectedLocation(loc)}
                />
            ))}

            {selectedLocation && (
                <InfoWindow
                    position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
                    onCloseClick={() => setSelectedLocation(null)}
                >
                    <div className="p-2">
                        <p className="font-bold">{selectedLocation.address}</p>
                        <p className="text-sm text-gray-500 capitalize">{selectedLocation.type}</p>
                    </div>
                </InfoWindow>
            )}
        </GoogleMap>
    );
}

export default React.memo(MapComponent);
