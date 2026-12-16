import React from "react";
import { useState } from "react";
import { useJsAPILoader } from  `@react-google-maps/api`

export default function App() {
    const { isLoaded } = useJsAPILoader({
        googleMapsAPIKey: process.env.VITE_MAPS_API,
    })
    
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
                HEHEHEHA
                 
            </div>
        </section>

        <footer>
            
        </footer>
        </main>
    );
}