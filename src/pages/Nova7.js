import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Nova7.css';

const Nova7 = () => {
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fix Leaflet icon issue and customize marker
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
      iconUrl: require('leaflet/dist/images/marker-icon.png'),
      shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Fetch GeoJSON data
    fetch('/minerals.geojson')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch GeoJSON data');
        }
        return response.json();
      })
      .then((data) => {
        if (data.type !== 'FeatureCollection' || !Array.isArray(data.features)) {
          throw new Error('Invalid GeoJSON format');
        }
        setGeoJsonData(data);
        setFilteredData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load mineral data. Please try again later.');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!geoJsonData) return;

    if (filter === 'All') {
      setFilteredData(geoJsonData);
    } else {
      const filtered = {
        type: 'FeatureCollection',
        features: geoJsonData.features.filter(
          (feature) => feature.properties.mineral === filter
        ),
      };
      setFilteredData(filtered);
    }
  }, [filter, geoJsonData]);

  if (loading) {
    return (
      <section id="nova7" className="section">
        <h2>Nova7: Global Mineral Exploration</h2>
        <p>Loading mineral data...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section id="nova7" className="section">
        <h2>Nova7: Global Mineral Exploration</h2>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section id="nova7" className="section">
      <h2>Nova7: Global Mineral Exploration</h2>
      <p>Map cobalt, lithium, and gold deposits with AI analytics.</p>
      <div className="filter-buttons">
        <button onClick={() => setFilter('All')}>All</button>
        <button onClick={() => setFilter('Cobalt')}>Cobalt</button>
        <button onClick={() => setFilter('Lithium')}>Lithium</button>
        <button onClick={() => setFilter('Gold')}>Gold</button>
      </div>
      <MapContainer center={[0, 0]} zoom={2} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {filteredData && (
          <GeoJSON
            data={filteredData}
            pointToLayer={(feature, latlng) => {
              return L.marker(latlng, {
                icon: L.icon({
                  iconUrl: require('leaflet/dist/images/marker-icon.png'),
                  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
                  iconSize: [25, 41],
                  iconAnchor: [12, 41],
                  popupAnchor: [1, -34],
                  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
                  shadowSize: [41, 41],
                }),
              });
            }}
            onEachFeature={(feature, layer) => {
              layer.bindPopup(
                `<div class="custom-popup">${feature.properties.name}: ${feature.properties.mineral}</div>`
              );
            }}
          />
        )}
      </MapContainer>
      <a href="/drc-report-2022-2024.pdf" target="_blank" rel="noreferrer" className="cta-button">
        DRC Mineral Report
      </a>
    </section>
  );
};

export default Nova7;