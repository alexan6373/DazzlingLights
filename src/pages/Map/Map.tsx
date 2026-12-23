import React, { useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
} from '@vis.gl/react-google-maps';
import { TreePine, Navigation, X, MapPin } from 'lucide-react';
import { useLocations, type Location } from './useLocations';
import { NavBar } from '../../components/NavBar';

// Lift the popup 48 pixels so it sits above the marker.
const popupOffset: [number, number] = [0, -48];

// Popup UI for the selected location, including the directions link.
function LocationPopup({
  place,
  close,
}: {
  place: Location;
  close: () => void;
}) {
  return (
    <InfoWindow
      position={{ lat: place.lat, lng: place.lng }}
      pixelOffset={popupOffset}
      headerDisabled
      ariaLabel={place.name}
      onClose={close}
      shouldFocus
    >
      <article className="holiday-card">
        <div className="holiday-banner">
          <button aria-label="Close location" onClick={close}>
            <X size={18} />
          </button>
        </div>
        <h2>{place.name}</h2>
        <img src={place.image} style={{ width: `80%` }} />
        <div className="popup-actions">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={16} aria-hidden /> Get directions
          </a>
          <a
            href={`https://www.capbridge.com/events/canyon-lights/`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={16} aria-hidden /> Website
          </a>
        </div>
      </article>
    </InfoWindow>
  );
}

export function Home() {
  const { locations, presets } = useLocations();
  // Keep the highlighted city separate from the camera so users can pan freely.
  const [city, setCity] = useState(presets[0]);
  const [camera, setCamera] = useState({
    center: { lat: city.lat, lng: city.lng },
    zoom: city.zoom,
  });
  const [mapReady, setMapReady] = useState(false);
  const [selected, setSelected] = useState<Location | null>(null);
  const close = () => setSelected(null);

  return (
    <>
      <NavBar />
      {/* City selector UI. The active button shows a pin and uses aria-pressed. */}
      <div className="presets" role="group" aria-label="Choose a city">
        {presets.map((preset) => (
          <button
            key={preset.name}
            className="preset-button"
            aria-pressed={city.name === preset.name}
            onClick={() => {
              close();
              setCity(preset);
              setCamera({
                center: { lat: preset.lat, lng: preset.lng },
                zoom: preset.zoom,
              });
            }}
          >
            {city.name === preset.name && <MapPin size={16} aria-hidden />}
            {preset.name}
          </button>
        ))}
      </div>
      {/* Google Maps controls and camera behavior are configured on Map below. */}
      <div id="map" className="map">
        <APIProvider apiKey={import.meta.env.VITE_MAPS_API} version="quarterly">
          <Map
            {...camera}
            onIdle={({ map }) => setMapReady(!!map.getDiv()?.isConnected)}
            onCameraChanged={({ detail }) =>
              setCamera({ center: detail.center, zoom: detail.zoom })
            }
            onClick={close}
            mapId={import.meta.env.VITE_MAP_ID || 'DEMO_MAP_ID'}
            mapTypeControl={false}
            streetViewControl={false}
            cameraControl={false}
            zoomControl
            clickableIcons={false}
          >
            {/* AdvancedMarker attaches to the map immediately on mount. */}
            {mapReady &&
              locations.map((location) => {
                const active = location.id === selected?.id;
                return (
                  <AdvancedMarker
                    key={location.id}
                    title={location.name}
                    position={{ lat: location.lat, lng: location.lng }}
                    zIndex={active ? 1 : 0}
                    onClick={() => setSelected(active ? null : location)}
                  >
                    {/* Marker UI. The selected class highlights the open location. */}
                    <span className={`ornament${active ? ' selected' : ''}`}>
                      <TreePine size={22} aria-hidden />
                    </span>
                  </AdvancedMarker>
                );
              })}
            {/* Only the selected marker gets a popup. */}
            {mapReady && selected && (
              <LocationPopup key={selected.id} place={selected} close={close} />
            )}
          </Map>
        </APIProvider>
      </div>
    </>
  );
}
