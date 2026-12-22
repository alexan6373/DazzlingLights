import React, { useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
} from '@vis.gl/react-google-maps';
import { Gift, TreePine, Snowflake, Navigation, X, MapPin } from 'lucide-react';
import { useLocations, type Location } from './useLocations';
import { NavBar } from '../../components/NavBar';

const ornaments = [
  { Icon: TreePine, color: 'pine' },
  { Icon: Gift, color: 'berry' },
  { Icon: Snowflake, color: 'ice' },
];

const popupOffset: [number, number] = [0, -48];

function LocationPopup({
  place,
  close,
}: {
  place: Location;
  close: () => void;
}) {
  const { Icon } = ornaments[(place.id - 1) % ornaments.length];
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
          <Icon size={30} aria-hidden />
          <button aria-label="Close location" onClick={close}>
            <X size={18} />
          </button>
        </div>
        <h2>{place.name}</h2>
        {place.description && <p>{place.description}</p>}
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Navigation size={16} aria-hidden /> Get directions
        </a>
      </article>
    </InfoWindow>
  );
}

export function Home() {
  const { locations, presets } = useLocations();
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
                const { Icon, color } =
                  ornaments[(location.id - 1) % ornaments.length];
                const active = location.id === selected?.id;
                return (
                  <AdvancedMarker
                    key={location.id}
                    title={location.name}
                    position={{ lat: location.lat, lng: location.lng }}
                    zIndex={active ? 1 : 0}
                    onClick={() => setSelected(active ? null : location)}
                  >
                    <span
                      className={`ornament ${color}${active ? ' selected' : ''}`}
                    >
                      <Icon size={22} aria-hidden />
                    </span>
                  </AdvancedMarker>
                );
              })}
            {mapReady && selected && (
              <LocationPopup key={selected.id} place={selected} close={close} />
            )}
          </Map>
        </APIProvider>
      </div>
    </>
  );
}
