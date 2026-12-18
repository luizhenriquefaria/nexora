
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { RouteStop } from "@/lib/storage/routes";

type Coordinates = {
  lat: number;
  lon: number;
};

type Props = {
  stops: RouteStop[];
};

type CityGroup = {
  city: string;
  state: string;
  coordinates: Coordinates;
  stops: RouteStop[];
};

const CACHE_KEY = "nexora-city-geocoding-cache";

function readCache(): Record<string, Coordinates> {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function locateCity(
  city: string,
  state: string
): Promise<Coordinates | null> {
  const key = `${city}-${state}`.toLowerCase();
  const cache = readCache();

  if (cache[key]) return cache[key];

  const params = new URLSearchParams({
    format: "jsonv2",
    limit: "1",
    city,
    state,
    country: "Brazil",
  });

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`
    );

    if (!response.ok) return null;

    const results = await response.json();

    if (!results.length) return null;

    const coordinates = {
      lat: Number(results[0].lat),
      lon: Number(results[0].lon),
    };

    const updatedCache = {
      ...readCache(),
      [key]: coordinates,
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(updatedCache));

    return coordinates;
  } catch {
    return null;
  }
}

function createMarkerIcon(label: string) {
  return L.divIcon({
    className: "nexora-map-marker-wrapper",
    html: `<div class="nexora-map-marker">${label}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
}

function MapBounds({ groups }: { groups: CityGroup[] }) {
  const map = useMap();

  useEffect(() => {
    if (groups.length === 0) return;

    const bounds = L.latLngBounds(
      groups.map((group) => [
        group.coordinates.lat,
        group.coordinates.lon,
      ])
    );

    map.fitBounds(bounds, {
      padding: [45, 45],
      maxZoom: 13,
    });
  }, [groups, map]);

  return null;
}

export default function RouteMap({ stops }: Props) {
  const [locations, setLocations] = useState<
    Record<string, Coordinates>
  >({});
  const [loading, setLoading] = useState(false);

  const cities = useMemo(() => {
    const unique = new Map<string, { city: string; state: string }>();

    stops.forEach((stop) => {
      const city = stop.address.city?.trim();
      const state = stop.address.state?.trim() || "";

      if (!city) return;

      const key = `${city}-${state}`.toLowerCase();

      if (!unique.has(key)) {
        unique.set(key, { city, state });
      }
    });

    return [...unique.entries()];
  }, [stops]);

  useEffect(() => {
    let cancelled = false;

    async function loadLocations() {
      setLoading(true);

      const found: Record<string, Coordinates> = {};

      for (const [key, location] of cities) {
        if (cancelled) return;

        const coordinates = await locateCity(
          location.city,
          location.state
        );

        if (coordinates) {
          found[key] = coordinates;
        }

        // Respeita o intervalo de consultas do serviço.
        await wait(1100);
      }

      if (!cancelled) {
        setLocations(found);
        setLoading(false);
      }
    }

 if (cities.length > 0) {
  loadLocations();
}

    return () => {
      cancelled = true;
    };
  }, [cities]);

  const groups = useMemo(() => {
    const result: CityGroup[] = [];

    cities.forEach(([key, location]) => {
      const coordinates = locations[key];

      if (!coordinates) return;

      const cityStops = stops
        .filter(
          (stop) =>
            stop.address.city?.trim().toLowerCase() ===
              location.city.toLowerCase() &&
            (stop.address.state || "").trim().toLowerCase() ===
              location.state.toLowerCase()
        )
        .sort((a, b) => a.order - b.order);

      result.push({
        city: location.city,
        state: location.state,
        coordinates,
        stops: cityStops,
      });
    });

    return result;
  }, [cities, locations, stops]);

  const missingCount = cities.length - groups.length;

  if (stops.length === 0) {
    return (
      <div className="routes-map-message">
        <strong>Nenhuma parada nesta rota</strong>
        <p>Adicione clientes para visualizar sua distribuição geográfica.</p>
      </div>
    );
  }

  return (
    <div className="routes-map-container">
      <MapContainer
        center={[-15.78, -47.93]}
        zoom={4}
        scrollWheelZoom
        className="routes-leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {groups.map((group) => {
          const label = group.stops
            .map((stop) => stop.order)
            .join(", ");

          return (
            <Marker
              key={`${group.city}-${group.state}`}
              position={[
                group.coordinates.lat,
                group.coordinates.lon,
              ]}
              icon={createMarkerIcon(label)}
            >
              <Popup>
                <strong>
                  {group.city}
                  {group.state ? ` - ${group.state}` : ""}
                </strong>

                {group.stops.map((stop) => (
                  <div key={stop.id}>
                    {stop.order}. {stop.clientName}
                  </div>
                ))}

                <small>
                  Localização aproximada da cidade.
                </small>
              </Popup>
            </Marker>
          );
        })}

        <MapBounds groups={groups} />
      </MapContainer>

      <div className="routes-map-status">
        {loading
          ? "Localizando cidades..."
          : `${groups.length} de ${cities.length} cidades localizadas`}
        {missingCount > 0 && !loading
          ? ` · ${missingCount} sem localização`
          : ""}
      </div>
    </div>
  );
}
