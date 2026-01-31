'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Tourist } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Phone, MapPin, Clock } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

const createCustomIcon = (status: string) => {
  const colors = {
    safe: '#22c55e',
    warning: '#eab308',
    panic: '#ef4444',
  };

  const svgIcon = `
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="${colors[status as keyof typeof colors]}" stroke="white" stroke-width="3"/>
      ${status === 'panic' ? '<circle cx="16" cy="16" r="10" fill="white" opacity="0.3"/>' : ''}
    </svg>
  `;

  return L.divIcon({
    html: svgIcon,
    className: 'custom-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

interface LiveMapProps {
  tourists: Tourist[];
  onTouristSelect: (tourist: Tourist) => void;
}

export default function LiveMap({ tourists, onTouristSelect }: LiveMapProps) {
  const [mounted, setMounted] = useState(false);
  const [mapCenter] = useState<[number, number]>([11.0168, 76.9558]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-gray-500">Loading map...</div>
      </div>
    );
  }

  return (
    <MapContainer
      center={mapCenter}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater center={mapCenter} />
      {tourists.map((tourist) => (
        <Marker
          key={tourist.id}
          position={[tourist.location.lat, tourist.location.lng]}
          icon={createCustomIcon(tourist.status)}
          eventHandlers={{
            click: () => onTouristSelect(tourist),
          }}
        >
          <Popup>
            <div className="p-2 min-w-[200px]">
              <h3 className="font-semibold text-lg mb-2">{tourist.name}</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge
                    variant={
                      tourist.status === 'safe'
                        ? 'success'
                        : tourist.status === 'warning'
                        ? 'warning'
                        : 'destructive'
                    }
                  >
                    {tourist.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="h-3 w-3 mr-1 text-gray-500" />
                  <span className="text-gray-600">{tourist.country}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Phone className="h-3 w-3 mr-1 text-gray-500" />
                  <span className="text-gray-600">{tourist.phoneNumber}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="h-3 w-3 mr-1 text-gray-500" />
                  <span className="text-gray-600">
                    {new Date(tourist.lastUpdate).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
