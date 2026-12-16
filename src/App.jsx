import React from "react";
import { useState } from "react";
import { GoogleMap, useJsApiLoader } from  `@react-google-maps/api`

export default function App() {
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_MAPS_API,
    })

    const center = {lat: 49.2611, lng: -123.1139} // Vancouver, BC
    
    if (!isLoaded) {
        return (
            <p>
                LOADING...
            </p>
        )
    }

    return (
        <main>
            <header>

            </header>

            <section>
                <div id="map" className="map">
                    <GoogleMap center={center} zoom={15} mapContainerStyle={{width: `100%`, height: `100%`}}>

                    </GoogleMap>
                </div>
            </section>

            <footer>
                
            </footer>
        </main>
    );
}