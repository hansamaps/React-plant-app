// src/components/PlantList.tsx
import React from 'react';
import type { Plant } from '../types';

type Props = {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

const PlantList: React.FC<Props> = ({ plants, selectedId, onSelect }) => {
  return (
    <div>
      <ul className="list-group">
        {plants.map((p) => {
          const active = p.id === selectedId;
          return (
            <li
              key={p.id}
              className={`list-group-item d-flex justify-content-between align-items-start ${active ? 'active' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelect(p.id)}
            >
              <div className="ms-2 me-auto">
                <div className="fw-bold">{p.name} <small className="text-muted">({p.scientific ?? '—'})</small></div>
                <div>
                  <span className="badge bg-secondary me-1">{p.difficulty}</span>
                  {p.rarity && <span className="badge bg-warning text-dark">{p.rarity}</span>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PlantList;
