import { useWindowSize } from "@/hooks/useWindowSize";
import * as Styles from "./ArtisanMap.styles";
import { MapContainer, Circle, Popup, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";

interface MarkerCoordsType {
  [key: string]: [number, number];
}

// Coordinates for markers
const markerCoords: MarkerCoordsType = {
  "Jammu and Kashmir": [34.1, 76.8],
  "Himachal Pradesh": [31.5, 77.2],
  "Arunachal Pradesh": [28.1, 94.7],
  Assam: [26.2, 92.9],
  Meghalaya: [25.5, 91.3],
  Manipur: [24.7, 93.9],
  "Tamil Nadu": [11.1, 78.6],
  Kerala: [10.4, 76.3],
};

function SetZoomOnResize() {
  const map = useMap();
  const { isMobile } = useWindowSize();

  useEffect(() => {
    map.setZoom(isMobile ? 3.5 : 5);
  }, [isMobile, map]);

  return null;
}

export function Map() {
  const { isMobile } = useWindowSize();

  return (
    <Styles.MapContainer>
      <MapContainer
        center={[23.5, 80]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        boxZoom={false}
        keyboard={false}
        attributionControl={false}
      >
        <SetZoomOnResize />
        {/* Draw states when loaded */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.carto.com/">CARTO</a>'
        />
        {/* Draw colored dots */}
        {Object.keys(markerCoords).map((state) => (
          <Circle
            key={state}
            center={markerCoords[state]}
            radius={isMobile ? 50_000 : 30_000}
            pathOptions={{
              fillColor: "#7B457A",
              fillOpacity: 1,
              color: "#ffffff",
              weight: 2,
            }}
          >
            <Popup>{state}</Popup>
          </Circle>
        ))}
      </MapContainer>
    </Styles.MapContainer>
  );
}
