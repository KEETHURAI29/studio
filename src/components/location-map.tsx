'use client';

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';

export function LocationMap() {
  // Mock location: Downtown Los Angeles
  const position = { lat: 34.052235, lng: -118.243683 };
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-full bg-muted rounded-lg m-1">
        <p className="text-muted-foreground text-center p-4 text-sm">
          Google Maps API Key is not configured.
          <br />
          Please set the NEXT_PUBLIC_GOOGLE_MAPS_API_KEY environment variable.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-full w-full rounded-lg overflow-hidden">
        <Map
          defaultCenter={position}
          defaultZoom={14}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId="guardian-angel-map"
        >
          <Marker position={position} />
        </Map>
      </div>
    </APIProvider>
  );
}
