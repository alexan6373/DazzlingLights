import React from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { locations } from '../helper'

import { NavBar } from '../components/NavBar.jsx'

const center = { lat: 49.2611, lng: -123.1139 };

export function Home() {
    return (
        <>
            <header>
                <h1>Dazzling Lights</h1>
            </header>

            <main>
                <NavBar />
                <div id='map' className='map'>
                    <APIProvider apiKey={import.meta.env.VITE_MAPS_API}>
                        <Map
                            defaultCenter={center}
                            defaultZoom={10}
                            mapId={import.meta.env.VITE_MAP_ID || 'DAZZLING_LIGHTS'}
                            zoomControl={false}
                            streetViewControl={false}
                            mapTypeControl={false}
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
            </main>

            <footer>
                <p>Explore holiday light displays around Vancouver. More details coming soon.</p>
            </footer>
        </>
    );
}
