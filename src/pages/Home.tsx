import { locations } from '../components/helper'
import { presets } from '../components/helper'
import { NavBar } from '../components/NavBar'

import React from 'react';
import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

export function Home() {
    const [center, setCenter] = useState({ lat: 49.2611, lng: -123.1139 })

    return (
        <>
            <NavBar />
            <div id='map' className='map'>
                <APIProvider apiKey={import.meta.env.VITE_MAPS_API}>
                    <Map
                        center={center}
                        onCameraChanged={(e) => setCenter(e.detail.center)}
                        defaultZoom={10}
                        mapId={import.meta.env.VITE_MAP_ID || 'DAZZLING_LIGHTS'}
                        fullscreenControl={false}
                        cameraControl={false}
                    >
                        {locations.map((location) => (
                            <AdvancedMarker
                                key={location.id}
                                position={location.position}
                            />
                        ))}
                    </Map>
                </APIProvider>
            </div>

            <div className='presets'>
                <h2>Preset locations</h2>
                <div className='preset-button-container'>
                    {presets.map((preset) => (
                        <button
                            key={preset.name}
                            className='preset-button'
                            onClick={() => setCenter({ lat: preset.lat, lng: preset.lng })}
                        >
                            {preset.name}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
