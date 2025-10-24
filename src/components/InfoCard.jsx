import React from 'react';

const InfoCard = ({ feature }) => (
  <div className="info-card">
    <h3>Clicked Location</h3>
    <p>Latitude: {feature.lat.toFixed(5)}</p>
    <p>Longitude: {feature.lng.toFixed(5)}</p>
  </div>
);

export default InfoCard;
