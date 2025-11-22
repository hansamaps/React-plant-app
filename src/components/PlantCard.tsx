// src/components/PlantCard.tsx
import React from 'react';
import type { Plant } from '../types';

type Props = { plant: Plant };

const lightIcon = (light: string) => {
  if (light === 'Low') return '☁️';
  if (light === 'Medium') return '🌤️';
  return '☀️';
};

const waterIcon = (water: string) => {
  if (water === 'Low') return '💧';
  if (water === 'Moderate') return '💧💧';
  return '💧💧💧';
};

const PlantCard: React.FC<Props> = ({ plant }) => {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">
          {plant.name} <small className="text-muted">({plant.scientific ?? '—'})</small>
        </h5>
        <p className="card-text">{plant.description}</p>

        <div className="mb-2">
          <span className="badge bg-secondary me-1">{plant.difficulty}</span>
          {plant.rarity && <span className="badge bg-warning text-dark me-1">{plant.rarity}</span>}
        </div>

        <div className="mb-2">
          <strong>Light: </strong> {lightIcon(plant.light)} <span className="ms-2 small">{plant.light}</span>
        </div>
        <div className="mb-3">
          <strong>Water: </strong> {waterIcon(plant.water)} <span className="ms-2 small">{plant.water}</span>
        </div>

        <button className="btn btn-outline-primary me-2" disabled>View</button>
        <button className="btn btn-success" disabled>Buy</button>
      </div>
    </div>
  );
};

export default PlantCard;
