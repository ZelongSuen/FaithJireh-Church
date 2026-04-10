"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const footprints = [
  {
    id: 1,
    name: "奥克兰公共厨房服事",
    position: [37.8044, -122.2712],
    summary: "在 West Oakland 公共厨房开展热餐预备与发放。"
  },
  {
    id: 2,
    name: "伯克利食物派送",
    position: [37.8715, -122.273],
    summary: "向 Berkeley Southside 学生与住户派送食物包。"
  },
  {
    id: 3,
    name: "长者社区关怀日",
    position: [37.8797, -122.2684],
    summary: "探访 North Berkeley 老人并提供社区支持。"
  }
];

export default function LivingMap() {
  return (
    <div className="glass-panel map-shell">
      <h2>生命足迹地图</h2>
      <p className="section-intro">
        每一个发光脉冲点，都记录着教会在城市中的服事脚印。
      </p>
      <MapContainer center={[37.854, -122.271]} zoom={12} scrollWheelZoom className="map-view">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {footprints.map((spot) => (
          <CircleMarker
            key={spot.id}
            center={spot.position}
            radius={10}
            pathOptions={{
              color: "rgba(78, 161, 255, 0.95)",
              fillColor: "rgba(100, 198, 255, 0.7)",
              fillOpacity: 0.9,
              weight: 2
            }}
            className="pulse-marker"
          >
            <Popup>
              <strong>{spot.name}</strong>
              <br />
              {spot.summary}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
