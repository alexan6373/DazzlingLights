import React from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { locations } from "./helper"

const center = { lat: 49.2611, lng: -123.1139 };
// const locations = [
//     {
//         id: 1,
//         name: "Grouse Mountain",
//         position: { lat: 49.37222, lng: -123.09900 },
//     },
//     {
//         id: 2,
//         name: "Capilano Suspension Bridge",
//         position: { lat: 49.34287, lng: -123.11513 },
//     },
//     {
//         id: 3,
//         name: "Cypress Mountain",
//         position: { lat: 49.39438, lng: -123.20059 },
//     },
//     {
//         id: 4,
//         name: "Science World",
//         position: { lat: 49.27325, lng: -123.10377 },
//     },
//     {
//         id: 5,
//         name: "Canada Place",
//         position: { lat: 49.28864, lng: -123.11112 },
//     },
// ];

export default function App() {
    return (
        <main>
            <header>

            </header>

            <div id="map" className="map">
                <APIProvider apiKey={import.meta.env.VITE_MAPS_API}>
                    <Map
                        defaultCenter={center}
                        defaultZoom={10}
                        mapId={import.meta.env.VITE_MAP_ID || "DAZZLING_LIGHTS"}
                        zoomControl={false}
                        streetViewControl={false}
                        mapTypeControl={false}
                        fullscreenControl={false}
                        cameraControl={false}
                    >
                        {/* <AdvancedMarker position={center} title="Vancouver" /> */}
                        {locations.map((location) => (
                            <AdvancedMarker
                                key={location.id}
                                position={location.position}
                            />
                        ))}
                    </Map>
                </APIProvider>
            </div>

            <footer>
                
            </footer>
        </main>
    );
}
