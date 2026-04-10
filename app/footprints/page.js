"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline,
  useMap
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const events = [
  {
    id: 1,
    title: "奥克兰公共厨房服事",
    year: "2023",
    summary: "在 West Oakland 公共厨房开展热餐预备与家庭包发放。",
    position: [37.8044, -122.2712]
  },
  {
    id: 2,
    title: "伯克利食物派送",
    year: "2024",
    summary: "从教会出发向 Berkeley Southside 学生与低收入住户派送食物。",
    position: [37.8715, -122.273]
  },
  {
    id: 3,
    title: "长者社区关怀日",
    year: "2025",
    summary: "在 North Berkeley 社区中心探访老人，提供物资与陪伴服务。",
    position: [37.8797, -122.2684]
  }
];

function FlyToSpot({ target }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(target.position, 13, { duration: 1.1 });
  }, [map, target]);
  return null;
}

export default function FootprintsPage() {
  const [active, setActive] = useState(events[0]);
  const [previous, setPrevious] = useState(null);

  const selectEvent = (event) => {
    setPrevious(active);
    setActive(event);
  };

  return (
    <main className="sanctuary-root">
      <section className="glass-panel footprints-shell">
        <div className="footprints-left">
          <h1>生命足迹</h1>
          <p className="section-intro">点击左侧事件，右侧地图将自动定位到对应服事地点。</p>
          <div className="events-list">
            {events.map((event) => (
              <button
                key={event.id}
                type="button"
                className={`event-item ${active.id === event.id ? "active" : ""}`}
                onClick={() => selectEvent(event)}
              >
                <span className="event-year">{event.year}</span>
                <strong>{event.title}</strong>
                <span>{event.summary}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="footprints-right">
          <MapContainer center={active.position} zoom={12} scrollWheelZoom className="map-view split-map">
            <FlyToSpot target={active} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            {previous && (
              <Polyline
                positions={[previous.position, active.position]}
                pathOptions={{
                  color: "rgba(56, 125, 214, 0.85)",
                  weight: 4,
                  opacity: 0.88
                }}
              />
            )}
            {events.map((spot) => {
              const isActive = active.id === spot.id;
              return (
                <CircleMarker
                  key={spot.id}
                  center={spot.position}
                  radius={isActive ? 13 : 9}
                  pathOptions={{
                    color: isActive ? "rgba(53, 138, 255, 1)" : "rgba(78, 161, 255, 0.95)",
                    fillColor: isActive ? "rgba(127, 204, 255, 0.85)" : "rgba(100, 198, 255, 0.7)",
                    fillOpacity: 0.95,
                    weight: isActive ? 3 : 2
                  }}
                  className={isActive ? "pulse-marker pulse-strong" : "pulse-marker"}
                >
                  <Popup>
                    <strong>{spot.title}</strong>
                    <br />
                    {spot.summary}
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </div>
      </section>
    </main>
  );
}
