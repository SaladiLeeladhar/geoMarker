import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, useMapEvents } from 'react-leaflet';
import { pointData, polygonData } from '../assets/sampleData';
import InfoCard from './InfoCard';
import 'leaflet/dist/leaflet.css';

const MapEvents = ({ onClick }) => {
  useMapEvents({
    click(e) {
      onClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });
  return null;
};

const MapView = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div>
      <MapContainer center={[17.385044, 78.486671]} zoom={13} style={{ height: '500px', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {pointData.map(point => (
          <Marker key={point.id} position={point.position}>
            <Popup>{point.name}</Popup>
          </Marker>
        ))}
        {polygonData.map((polygon, idx) => (
          <Polygon key={idx} positions={polygon} color="blue" />
        ))}
        <MapEvents onClick={setSelectedFeature} />
      </MapContainer>
      {selectedFeature && <InfoCard feature={selectedFeature} />}
    </div>
  );
};

export default MapView;
