'use client';

import {
  APIProvider,
  Map,
  AdvancedMarker,
} from '@vis.gl/react-google-maps';
import type { Store } from '@/lib/types';
import { Footprints } from 'lucide-react';

interface StoreMapProps {
  stores: Store[];
}

export default function StoreMap({ stores }: StoreMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID;

  if (!apiKey || !mapId) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold">Map Not Available</h3>
          <p className="text-sm text-muted-foreground">
            Google Maps API Key is missing.
            <br />
            Please configure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY and
            NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID in your environment variables.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={{ lat: 39.8283, lng: -98.5795 }}
        defaultZoom={4}
        mapId={mapId}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {stores.map((store) => (
          <AdvancedMarker key={store.id} position={store.position}>
            <Footprints className="h-8 w-8 text-background" fill="hsl(var(--primary))" />
          </AdvancedMarker>
        ))}
      </Map>
    </APIProvider>
  );
}
