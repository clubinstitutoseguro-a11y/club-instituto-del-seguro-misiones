'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

interface ClubMapProps {
  lat: number;
  lng: number;
  nomenclature: string;
  addressRef: string;
}

export function ClubMap({ lat, lng, nomenclature, addressRef }: ClubMapProps) {
  const mapElRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    let mapInstance: import('leaflet').Map | null = null;

    async function init() {
      if (!mapElRef.current) return;
      const L = (await import('leaflet')).default;
      if (!active || !mapElRef.current) return;

      mapInstance = L.map(mapElRef.current, {
        center: [lat, lng],
        zoom: 16,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstance);

      const marker = L.circleMarker([lat, lng], {
        radius: 10,
        color: '#0B1F3A',
        weight: 3,
        fillColor: '#1F6E43',
        fillOpacity: 0.85,
      }).addTo(mapInstance);

      marker
        .bindPopup(
          `<div style="font-family:sans-serif;font-size:12px;line-height:1.4">
            <strong>Club Instituto del Seguro – Misiones</strong><br/>
            ${addressRef}
          </div>`
        )
        .openPopup();
    }

    init();

    return () => {
      active = false;
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [lat, lng, nomenclature, addressRef]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
      <div ref={mapElRef} className="h-[380px] w-full" aria-label="Mapa de ubicación del predio" />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
        <span>
          <strong>Ubicación del predio:</strong> {addressRef}
        </span>
        <span className="font-mono text-slate-500">
          Posadas, Misiones
        </span>
      </div>
    </div>
  );
}
