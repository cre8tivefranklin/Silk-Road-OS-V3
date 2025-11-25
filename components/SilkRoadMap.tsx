
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { City, Route, AppMode, Era } from '../types';
import { CITIES, HISTORICAL_ROUTES } from '../constants';
import { createBrutalistIcon } from './MapIcons';

interface SilkRoadMapProps {
    selectedCities: string[];
    onCityClick: (cityId: string) => void;
    mode: AppMode;
    visibleRouteIds: string[];
    selectedEra: Era;
}

// Helper to fit bounds
const MapController: React.FC<{ selectedCities: string[] }> = ({ selectedCities }) => {
    const map = useMap();
    
    useEffect(() => {
        if (selectedCities.length === 0) return;

        const selectedCoords = CITIES.filter(c => selectedCities.includes(c.id)).map(c => [c.coords.lat, c.coords.lng] as [number, number]);
        
        if (selectedCoords.length > 0) {
            const bounds = L.latLngBounds(selectedCoords);
            map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6 });
        }
    }, [selectedCities, map]);

    return null;
};

const SilkRoadMap: React.FC<SilkRoadMapProps> = ({ selectedCities, onCityClick, mode, visibleRouteIds, selectedEra }) => {
    const [hoveredCityId, setHoveredCityId] = useState<string | null>(null);

    // Filter cities based on era
    const activeCities = CITIES.filter(city => city.eras.includes(selectedEra));

    // Filter routes to draw
    const renderHistoricalRoutes = () => {
        return HISTORICAL_ROUTES.map(route => {
            if (!visibleRouteIds.includes(route.id)) return null;

            const start = CITIES.find(c => c.id === route.startCityId);
            const end = CITIES.find(c => c.id === route.endCityId);
            
            // Check if both cities exist in current era for the route to be valid visually
            if (!start || !end || !start.eras.includes(selectedEra) || !end.eras.includes(selectedEra)) return null;

            return (
                <Polyline 
                    key={route.id}
                    positions={[
                        [start.coords.lat, start.coords.lng], 
                        [end.coords.lat, end.coords.lng]
                    ]}
                    pathOptions={{ 
                        color: '#1a1a1a', 
                        weight: 3, 
                        opacity: 0.4,
                        dashArray: '5, 10'
                    }}
                />
            );
        });
    };

    const renderUserRoute = () => {
        if (selectedCities.length < 2) return null;
        
        // Draw polyline connecting all selected cities in order
        const positions = selectedCities.map(id => {
            const city = CITIES.find(c => c.id === id);
            return city ? [city.coords.lat, city.coords.lng] : null;
        }).filter(Boolean) as [number, number][];

        return (
            <Polyline 
                positions={positions}
                pathOptions={{ 
                    color: '#ff3333', 
                    weight: 5, 
                    opacity: 1 
                }}
            />
        );
    }

    return (
        <div className="h-full w-full border-4 border-black bg-[#d4d4d4] relative overflow-hidden">
            <MapContainer 
                center={[35.0, 65.0]} 
                zoom={4} 
                className="h-full w-full z-0"
                zoomControl={false}
                scrollWheelZoom={true}
                minZoom={3}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                <MapController selectedCities={selectedCities} />

                {renderHistoricalRoutes()}
                {renderUserRoute()}

                {activeCities.map(city => {
                    const isSelected = selectedCities.includes(city.id);
                    const isHovered = hoveredCityId === city.id;

                    return (
                        <Marker 
                            key={city.id} 
                            position={[city.coords.lat, city.coords.lng]}
                            icon={createBrutalistIcon(isSelected, isHovered)}
                            eventHandlers={{
                                click: () => onCityClick(city.id),
                                mouseover: () => setHoveredCityId(city.id),
                                mouseout: () => setHoveredCityId(null)
                            }}
                        >
                            <Tooltip 
                                direction="top" 
                                offset={[0, -15]} 
                                opacity={1} 
                                permanent={false} // Tooltip appears on hover
                                className="font-mono text-xs font-bold uppercase border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-[#1a1a1a]"
                            >
                                {city.name}
                            </Tooltip>
                        </Marker>
                    );
                })}
            </MapContainer>
            
            {/* Brutalist Overlay Label - Responsive Font Size using container queries notion or simpler clamps */}
            <div className="absolute bottom-4 left-4 right-4 z-[1000] pointer-events-none">
                <h1 className="w-full text-center bg-white border-4 border-black p-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] font-black tracking-tighter overflow-hidden whitespace-nowrap" style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}>
                    SILK_ROAD_OS
                </h1>
            </div>
        </div>
    );
};

export default SilkRoadMap;
