import { supabase } from '../../lib/supabase';

import { useEffect, useState } from 'react';

export type Location = {
  id: number;
  name: string;
  lat: number;
  lng: number;
  image: string;
};

// Each entry creates a city button in Map.tsx and sets its starting view.
const presets = [
  { name: 'Vancouver', lat: 49.333, lng: -123.15, zoom: 11 },
  { name: 'Toronto', lat: 43.651, lng: -79.372, zoom: 13 },
  { name: 'Los Angeles', lat: 34.105, lng: -118.321, zoom: 12 },
  { name: 'New York', lat: 40.751, lng: -73.987, zoom: 13 },
  { name: 'San Francisco', lat: 37.798, lng: -122.415, zoom: 13 },
];

// Fetch marker data from Supabase. Map.tsx renders the markers and popups.
export function useLocations() {
  const [locations, setLocations] = useState<Location[]>([]);

  useEffect(() => {
    async function getLocations() {
      const { data: locations, error } = await supabase
        .from('locations')
        .select('*');

      if (error) {
        console.error(error);
        return;
      }
      setLocations(locations);
    }
    getLocations();
  }, []);

  return { locations, presets };
}
