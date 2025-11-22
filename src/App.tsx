// src/App.tsx
import React, { useState } from 'react';
import type { Plant } from './types';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';

type AppProps = {
  plants: Plant[];
};

const App: React.FC<AppProps> = ({ plants }) => {
  const [selectedId, setSelectedId] = useState<number | null>(plants.length ? plants[0].id : null);
  const selectedPlant = plants.find(p => p.id === selectedId) ?? null;

  return (
    <div className="container py-4">
      <h1 className="mb-4">Mini Nursery</h1>

      <div className="mb-3">
        <input className="form-control" placeholder="Search plants (UI only)" disabled />
      </div>

      <div className="row">
        <div className="col-md-4">
          <PlantList plants={plants} selectedId={selectedId} onSelect={setSelectedId} />
        </div>

        <div className="col-md-8">
          <PlantForm />
          <div className="mt-3">
            <h5>Featured plant</h5>
            {selectedPlant ? <PlantCard plant={selectedPlant} /> : <div className="alert alert-secondary">No plant selected</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

